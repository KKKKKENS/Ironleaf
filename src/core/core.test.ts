import { describe, expect, it } from 'vitest';

import { EXERCISES, getExercise } from './exercises';
import { weekStreak, lastEntry, lastFinishedIndex } from './history';
import { alternatives, generatePlan, harderVariant, nextSessionIndex, LEVEL_CAP } from './planner';
import { convert, nextTarget, stepFor } from './progression';
import { ALL_EQUIPMENT, type EntryLog, type Profile, type Slot, type WorkoutLog } from './types';

const base: Profile = { goal: 'general', experience: 'new', equipment: [], daysPerWeek: 3, minutes: 45 };

describe('catalog', () => {
  it('has unique ids and both languages everywhere', () => {
    const ids = EXERCISES.map((x) => x.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const x of EXERCISES) {
      expect(x.name.en && x.name.zh).toBeTruthy();
      expect(x.cues.en.length).toBe(x.cues.zh.length);
      if (x.load === 'weight') expect(x.stepKg).toBeGreaterThan(0);
    }
  });
  it('every pattern has a bodyweight option at level 1', () => {
    for (const p of ['squat', 'hinge', 'lunge', 'hpush', 'hpull', 'vpush', 'vpull', 'glute', 'core']) {
      expect(EXERCISES.some((x) => x.pattern === p && x.needs.length === 0 && x.level === 1), p).toBe(true);
    }
  });
});

describe('planner', () => {
  it('a beginner with nothing gets a full bodyweight plan, A/B/C, no repeats inside a session', () => {
    const plan = generatePlan(base);
    expect(plan.sessions.map((s) => s.key)).toEqual(['A', 'B', 'C']);
    for (const s of plan.sessions) {
      expect(s.slots.length).toBe(5);
      const ids = s.slots.map((x) => x.exerciseId);
      expect(new Set(ids).size).toBe(ids.length);
      for (const slot of s.slots) {
        const x = getExercise(slot.exerciseId);
        expect(x.needs).toEqual([]);
        expect(x.level).toBeLessThanOrEqual(LEVEL_CAP.new);
        expect(slot.sets).toBe(2);
      }
      expect(s.slots[s.slots.length - 1].exerciseId && getExercise(s.slots[s.slots.length - 1].exerciseId).pattern).toBe('core');
    }
  });

  it('prefers loadable exercises when dumbbells exist', () => {
    const plan = generatePlan({ ...base, equipment: ['dumbbells'] });
    const first = getExercise(plan.sessions[0].slots[0].exerciseId);
    expect(first.id).toBe('goblet-squat');
  });

  it('variety never downgrades a dumbbell user to bodyweight', () => {
    const plan = generatePlan({ ...base, equipment: ['dumbbells'] });
    const hingeB = plan.sessions[1].slots.map((s) => getExercise(s.exerciseId)).find((x) => x.pattern === 'hinge');
    expect(hingeB?.id).toBe('db-rdl');
  });

  it('never gives a beginner barbell work, even in a full gym', () => {
    const plan = generatePlan({ ...base, equipment: ALL_EQUIPMENT, daysPerWeek: 4, minutes: 60 });
    expect(plan.sessions.map((s) => s.key)).toEqual(['upperA', 'lowerA', 'upperB', 'lowerB']);
    for (const s of plan.sessions) for (const slot of s.slots) expect(getExercise(slot.exerciseId).needs).not.toContain('barbell');
  });

  it('30 minutes means 4 exercises and keeps core', () => {
    const plan = generatePlan({ ...base, minutes: 30 });
    for (const s of plan.sessions) {
      expect(s.slots.length).toBe(4);
      expect(getExercise(s.slots[3].exerciseId).pattern).toBe('core');
    }
  });

  it('2 days per week gives two full-body sessions', () => {
    expect(generatePlan({ ...base, daysPerWeek: 2 }).sessions.length).toBe(2);
  });

  it('goal changes reps', () => {
    const fat = generatePlan({ ...base, goal: 'fatLoss', equipment: ['dumbbells'] });
    const mus = generatePlan({ ...base, goal: 'muscle', equipment: ['dumbbells'] });
    expect(fat.sessions[0].slots[0].max).toBe(15);
    expect(mus.sessions[0].slots[0].max).toBe(12);
  });

  it('rotation moves to the next unfinished session and wraps', () => {
    const plan = generatePlan(base);
    expect(nextSessionIndex(plan, undefined)).toBe(0);
    expect(nextSessionIndex(plan, 0)).toBe(1);
    expect(nextSessionIndex(plan, 2)).toBe(0);
  });

  it('alternatives respect equipment and reason', () => {
    const alts = alternatives('push-up', [], 'tooHard');
    expect(alts.map((x) => x.id)).toEqual(['incline-push-up']);
    expect(alternatives('goblet-squat', [], 'noEquipment').every((x) => x.needs.length === 0)).toBe(true);
    expect(alternatives('plank', [], 'discomfort').map((x) => x.id)).not.toContain('plank');
  });

  it('harder variant stays within the same pattern and load', () => {
    expect(harderVariant('incline-push-up', [])?.id).toBe('push-up');
    expect(harderVariant('feet-up-push-up', [])).toBeUndefined();
  });
});

const slot = (id: string, min = 8, max = 12): Slot => ({ exerciseId: id, sets: 3, min, max, restSec: 60 });
const entry = (id: string, sets: EntryLog['sets'], effort?: EntryLog['effort']): EntryLog => ({ exerciseId: id, slot: slot(id), sets, effort });

describe('progression', () => {
  it('first time: no weight, bottom of range', () => {
    expect(nextTarget(slot('goblet-squat'), undefined, 'kg', [])).toEqual({ reps: 8, reason: 'firstTime' });
  });

  it('adds the smallest step after hitting the top when not hard', () => {
    const last = entry('goblet-squat', [12, 12, 12].map((r) => ({ weight: 10, unit: 'kg' as const, reps: r, done: true })), 'ok');
    expect(nextTarget(slot('goblet-squat'), last, 'kg', [])).toEqual({ weight: 12, reps: 8, reason: 'addWeight' });
  });

  it('never adds weight when it felt hard', () => {
    const last = entry('goblet-squat', [12, 12, 12].map((r) => ({ weight: 10, unit: 'kg' as const, reps: r, done: true })), 'hard');
    expect(nextTarget(slot('goblet-squat'), last, 'kg', []).reason).toBe('hold');
  });

  it('steps back when it was hard and below the range', () => {
    const last = entry('leg-press', [8, 6, 5].map((r) => ({ weight: 60, unit: 'kg' as const, reps: r, done: true })), 'hard');
    expect(nextTarget(slot('leg-press'), last, 'kg', ['machines'])).toEqual({ weight: 55, reps: 8, reason: 'reduce' });
  });

  it('adds one rep inside the range, based on the worst set', () => {
    const last = entry('goblet-squat', [10, 9, 9].map((r) => ({ weight: 10, unit: 'kg' as const, reps: r, done: true })), 'ok');
    expect(nextTarget(slot('goblet-squat'), last, 'kg', [])).toEqual({ weight: 10, reps: 10, reason: 'addReps' });
  });

  it('works in pounds and converts old kg logs', () => {
    expect(stepFor(2, 'lb')).toBe(5);
    expect(stepFor(5, 'lb')).toBe(10);
    const last = entry('goblet-squat', [12, 12].map((r) => ({ weight: 10, unit: 'kg' as const, reps: r, done: true })), 'easy');
    expect(nextTarget(slot('goblet-squat'), last, 'lb', [])).toEqual({ weight: 27, reps: 8, reason: 'addWeight' });
    expect(convert(convert(20, 'kg', 'lb'), 'lb', 'kg')).toBeCloseTo(20);
  });

  it('bodyweight maxed out suggests the harder variant', () => {
    const last = entry('incline-push-up', [15, 15].map((r) => ({ reps: r, done: true })), 'ok');
    const t = nextTarget(slot('incline-push-up', 8, 15), last, 'kg', []);
    expect(t).toEqual({ reps: 8, reason: 'harder', harderId: 'push-up' });
  });

  it('time adds 5 s up to the max', () => {
    const last = entry('plank', [{ seconds: 30, done: true }, { seconds: 25, done: true }], 'ok');
    expect(nextTarget(slot('plank', 20, 45), last, 'kg', [])).toEqual({ seconds: 30, reason: 'addTime' });
  });

  it('ignores sets that were not ticked', () => {
    const last = entry('goblet-squat', [{ weight: 10, unit: 'kg', reps: 12, done: true }, { weight: 10, unit: 'kg', reps: 3, done: false }], 'ok');
    expect(nextTarget(slot('goblet-squat'), last, 'kg', []).reason).toBe('addWeight');
  });
});

describe('history', () => {
  const w = (i: number, date: string, done = true): WorkoutLog => ({
    id: String(i), sessionKey: 'A', sessionIndex: i, startedAt: date, finishedAt: done ? date : undefined,
    entries: [entry('plank', [{ seconds: 20 + i, done: true }])],
  });

  it('last entry and last index come from finished workouts only', () => {
    const list = [w(0, '2026-12-01T10:00:00'), w(1, '2026-12-03T10:00:00'), w(2, '2026-12-05T10:00:00', false)];
    expect(lastFinishedIndex(list)).toBe(1);
    expect(lastEntry(list, 'plank')?.sets[0].seconds).toBe(21);
  });

  it('weekly streak counts consecutive weeks and forgives an empty current week', () => {
    const list = [w(0, '2026-11-24T10:00:00'), w(1, '2026-12-02T10:00:00')];
    expect(weekStreak(list, new Date('2026-12-09T10:00:00'))).toBe(2);
    expect(weekStreak(list, new Date('2026-12-16T10:00:00'))).toBe(0);
  });
});
