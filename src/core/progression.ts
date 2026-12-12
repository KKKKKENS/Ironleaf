import { getExercise } from './exercises';
import { harderVariant } from './planner';
import type { EntryLog, Equipment, Slot, Units } from './types';

// Double progression, explained. A beginner-friendly rule set:
// - weights: work up through the rep range, then add the smallest step and start at the bottom again;
// - bodyweight: add reps up to the top of the range, then suggest a harder variant;
// - time: add 5 seconds up to the top, then suggest a harder variant;
// - "hard" effort never adds load; missing the bottom of the range while it felt hard steps back.
// Every result carries a reason code that the UI turns into one plain sentence.

export type Reason =
  | 'firstTime' // no history: pick a weight you could lift 2–3 more times
  | 'addWeight' // hit the top of the range and it was not hard
  | 'addReps' // within the range: aim for one more rep
  | 'hold' // felt hard: same target again
  | 'reduce' // missed the bottom and it was hard: lighter
  | 'harder' // bodyweight/time maxed out: try the harder variant
  | 'addTime';

export interface Target {
  weight?: number; // in the user's current unit
  reps?: number; // target reps per set (weight/bodyweight)
  seconds?: number; // target hold (time)
  reason: Reason;
  harderId?: string;
}

const LB_PER_KG = 2.2046226218;

export function convert(value: number, from: Units, to: Units): number {
  if (from === to) return value;
  return from === 'kg' ? value * LB_PER_KG : value / LB_PER_KG;
}

/** Round to what gyms actually have: 0.5 kg / 1 lb. */
export function roundWeight(value: number, unit: Units): number {
  const q = unit === 'kg' ? 0.5 : 1;
  return Math.round(value / q) * q;
}

/** The step in the user's unit: 2 kg dumbbells → 5 lb, 2.5 kg plates → 5 lb, 5 kg stack → 10 lb. */
export function stepFor(stepKg: number, unit: Units): number {
  if (unit === 'kg') return stepKg;
  return stepKg <= 2.5 ? 5 : 10;
}

export function nextTarget(slot: Slot, last: EntryLog | undefined, unit: Units, owned: Equipment[]): Target {
  const x = getExercise(slot.exerciseId);
  const done = last?.sets.filter((s) => s.done) ?? [];
  if (!last || done.length === 0) {
    return x.load === 'time' ? { seconds: slot.min, reason: 'firstTime' } : { reps: slot.min, reason: 'firstTime' };
  }
  const hard = last.effort === 'hard';

  if (x.load === 'time') {
    const worst = Math.min(...done.map((s) => s.seconds ?? 0));
    if (worst >= slot.max && !hard) {
      const h = harderVariant(x.id, owned);
      return h ? { seconds: slot.min, reason: 'harder', harderId: h.id } : { seconds: slot.max, reason: 'hold' };
    }
    if (hard) return { seconds: Math.max(slot.min, worst), reason: 'hold' };
    return { seconds: Math.min(slot.max, worst + 5), reason: 'addTime' };
  }

  const worstReps = Math.min(...done.map((s) => s.reps ?? 0));

  if (x.load === 'bodyweight') {
    if (worstReps >= slot.max && !hard) {
      const h = harderVariant(x.id, owned);
      return h ? { reps: slot.min, reason: 'harder', harderId: h.id } : { reps: slot.max, reason: 'hold' };
    }
    if (hard) return { reps: Math.max(slot.min, worstReps), reason: 'hold' };
    return { reps: Math.min(slot.max, Math.max(slot.min, worstReps + 1)), reason: 'addReps' };
  }

  // weight
  const lastSet = done[done.length - 1];
  const lastUnit = lastSet.unit ?? unit;
  const weights = done.map((s) => s.weight).filter((w): w is number => typeof w === 'number');
  if (weights.length === 0) return { reps: slot.min, reason: 'firstTime' };
  const working = roundWeight(convert(Math.min(...weights), lastUnit, unit), unit);
  const step = stepFor(x.stepKg ?? 2.5, unit);

  if (worstReps >= slot.max && !hard) {
    return { weight: roundWeight(working + step, unit), reps: slot.min, reason: 'addWeight' };
  }
  if (hard && worstReps < slot.min) {
    return { weight: Math.max(0, roundWeight(working - step, unit)), reps: slot.min, reason: 'reduce' };
  }
  if (hard) return { weight: working, reps: Math.max(slot.min, worstReps), reason: 'hold' };
  return { weight: working, reps: Math.min(slot.max, Math.max(slot.min, worstReps + 1)), reason: 'addReps' };
}
