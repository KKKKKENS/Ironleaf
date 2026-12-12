import { EXERCISES, exercisesFor, getExercise } from './exercises';
import type { Equipment, Exercise, Experience, Goal, Pattern, Plan, Profile, Session, Slot } from './types';

/** Highest exercise level each experience band may be given. */
export const LEVEL_CAP: Record<Experience, number> = { new: 1, returning: 2, some: 3 };

export function hasEquipment(x: Exercise, owned: Equipment[]): boolean {
  return x.needs.every((n) => owned.includes(n));
}

/** Exercises of a pattern the user can do, preferred first. */
export function candidates(pattern: Pattern, owned: Equipment[], cap: number): Exercise[] {
  const doable = exercisesFor(pattern).filter((x) => hasEquipment(x, owned));
  const fit = doable.filter((x) => x.level <= cap);
  // Nothing at their level (rare): fall back to the easiest thing they can do.
  return fit.length ? fit : [...doable].sort((a, b) => a.level - b.level).slice(0, 1);
}

/**
 * Within the allowed exercises, prefer ones we can load and progress precisely (weights), then
 * the hardest bodyweight variant within the cap. `variant` rotates through the options of the
 * best class only, so session B gets variety without being downgraded from dumbbells to a
 * weaker bodyweight move.
 */
export function pick(pattern: Pattern, owned: Equipment[], cap: number, variant = 0, avoid: string[] = []): Exercise | undefined {
  const list = candidates(pattern, owned, cap).filter((x) => !avoid.includes(x.id));
  const weighted = list.filter((x) => x.load === 'weight');
  const pool = weighted.length ? weighted : list.filter((x) => x.load !== 'weight').sort((a, b) => b.level - a.level);
  if (!pool.length) return undefined;
  return pool[variant % pool.length];
}

interface Dose { sets: number; min: number; max: number; restSec: number }

/** Sets, reps and rest by goal and experience. Time-based exercises use seconds. */
export function dose(goal: Goal, experience: Experience, x: Exercise): Dose {
  const sets = experience === 'new' ? 2 : 3;
  if (x.load === 'time') return { sets, min: 20, max: 45, restSec: 45 };
  if (x.pattern === 'core') return { sets, min: 8, max: 12, restSec: 45 };
  const restSec = goal === 'muscle' ? 90 : goal === 'fatLoss' ? 60 : 75;
  if (x.load === 'bodyweight') return { sets, min: 8, max: 15, restSec };
  if (goal === 'muscle') return { sets, min: 8, max: 12, restSec };
  if (goal === 'fatLoss') return { sets, min: 10, max: 15, restSec };
  return { sets, min: 8, max: 12, restSec };
}

/** Session blueprints: a list of patterns per session. Core last. */
export function blueprints(days: number): { key: string; patterns: Pattern[] }[] {
  if (days >= 4) {
    return [
      { key: 'upperA', patterns: ['hpush', 'hpull', 'vpush', 'vpull', 'core'] },
      { key: 'lowerA', patterns: ['squat', 'hinge', 'lunge', 'glute', 'core'] },
      { key: 'upperB', patterns: ['vpush', 'vpull', 'hpush', 'hpull', 'core'] },
      { key: 'lowerB', patterns: ['hinge', 'lunge', 'squat', 'glute', 'core'] },
    ];
  }
  const full = [
    { key: 'A', patterns: ['squat', 'hpush', 'hpull', 'hinge', 'vpush', 'core'] as Pattern[] },
    { key: 'B', patterns: ['hinge', 'vpull', 'vpush', 'lunge', 'hpush', 'core'] as Pattern[] },
    { key: 'C', patterns: ['lunge', 'hpush', 'hpull', 'glute', 'vpull', 'core'] as Pattern[] },
  ];
  return days <= 2 ? full.slice(0, 2) : full;
}

/** How many exercises fit in the time: core stays, the rest is trimmed from the end. */
export function exerciseCount(minutes: Profile['minutes']): number {
  return minutes === 30 ? 4 : minutes === 45 ? 5 : 6;
}

export function trim(patterns: Pattern[], count: number): Pattern[] {
  if (patterns.length <= count) return patterns;
  const main = patterns.filter((p) => p !== 'core');
  const hasCore = patterns.includes('core');
  return hasCore ? [...main.slice(0, count - 1), 'core'] : main.slice(0, count);
}

export function makeSlot(profile: Profile, x: Exercise): Slot {
  return { exerciseId: x.id, ...dose(profile.goal, profile.experience, x) };
}

export function generatePlan(profile: Profile, now = new Date()): Plan {
  const cap = LEVEL_CAP[profile.experience];
  const count = exerciseCount(profile.minutes);
  const used = new Map<Pattern, number>(); // how many times each pattern was used, for variety
  const sessions: Session[] = blueprints(profile.daysPerWeek).map(({ key, patterns }) => {
    const slots: Slot[] = [];
    for (const p of trim(patterns, count)) {
      const n = used.get(p) ?? 0;
      const taken = slots.map((s) => s.exerciseId);
      const x = pick(p, profile.equipment, cap, n, taken);
      if (!x) continue;
      used.set(p, n + 1);
      slots.push(makeSlot(profile, x));
    }
    return { key, slots };
  });
  return { createdAt: now.toISOString(), profile, sessions };
}

/** Rotation: the next session is the one after the last finished, whatever day it is. */
export function nextSessionIndex(plan: Plan, lastFinishedIndex: number | undefined): number {
  if (lastFinishedIndex === undefined || lastFinishedIndex < 0) return 0;
  return (lastFinishedIndex + 1) % plan.sessions.length;
}

export type SwapReason = 'noEquipment' | 'tooHard' | 'discomfort';

/**
 * "I can't do this one": alternatives of the same pattern. tooHard prefers easier levels,
 * discomfort prefers a different exercise at the same or lower level. Never returns the same id.
 */
export function alternatives(exerciseId: string, owned: Equipment[], reason: SwapReason): Exercise[] {
  const cur = getExercise(exerciseId);
  let list = EXERCISES.filter((x) => x.pattern === cur.pattern && x.id !== cur.id && hasEquipment(x, owned));
  if (reason === 'tooHard') list = list.filter((x) => (cur.level === 1 ? x.level === 1 : x.level < cur.level));
  if (reason === 'discomfort') list = list.filter((x) => x.level <= cur.level);
  return list.sort((a, b) => a.level - b.level);
}

/** The next harder variant of the same pattern the user can do, for bodyweight progressions. */
export function harderVariant(exerciseId: string, owned: Equipment[]): Exercise | undefined {
  const cur = getExercise(exerciseId);
  return EXERCISES.filter((x) => x.pattern === cur.pattern && x.level === cur.level + 1 && x.load === cur.load && hasEquipment(x, owned))[0];
}
