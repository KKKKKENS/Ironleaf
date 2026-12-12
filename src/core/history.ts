import type { EntryLog, WorkoutLog } from './types';

export function finished(workouts: WorkoutLog[]): WorkoutLog[] {
  return workouts.filter((w) => w.finishedAt).sort((a, b) => (a.finishedAt! < b.finishedAt! ? -1 : 1));
}

/** The most recent finished entry for an exercise, for progression and pre-filling. */
export function lastEntry(workouts: WorkoutLog[], exerciseId: string): EntryLog | undefined {
  const list = finished(workouts);
  for (let i = list.length - 1; i >= 0; i--) {
    const e = list[i].entries.find((x) => x.exerciseId === exerciseId && x.sets.some((s) => s.done));
    if (e) return e;
  }
  return undefined;
}

export function lastFinishedIndex(workouts: WorkoutLog[]): number | undefined {
  const list = finished(workouts);
  return list.length ? list[list.length - 1].sessionIndex : undefined;
}

/** Monday-based ISO week key, e.g. 2026-W50, in local time. */
export function weekKey(d: Date): string {
  const t = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const day = (t.getDay() + 6) % 7;
  t.setDate(t.getDate() - day + 3);
  const firstThursday = new Date(t.getFullYear(), 0, 4);
  const week = 1 + Math.round(((t.getTime() - firstThursday.getTime()) / 86400000 - 3 + ((firstThursday.getDay() + 6) % 7)) / 7);
  return `${t.getFullYear()}-W${String(week).padStart(2, '0')}`;
}

/**
 * Weekly streak: consecutive weeks (ending this week or last week) with at least one workout.
 * Weekly rather than daily, so a rest day never breaks it — kinder to beginners.
 */
export function weekStreak(workouts: WorkoutLog[], now = new Date()): number {
  const weeks = new Set(finished(workouts).map((w) => weekKey(new Date(w.finishedAt!))));
  let streak = 0;
  const cursor = new Date(now);
  if (!weeks.has(weekKey(cursor))) cursor.setDate(cursor.getDate() - 7); // this week not started yet is fine
  while (weeks.has(weekKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 7);
  }
  return streak;
}

export function workoutsThisWeek(workouts: WorkoutLog[], now = new Date()): number {
  const k = weekKey(now);
  return finished(workouts).filter((w) => weekKey(new Date(w.finishedAt!)) === k).length;
}

/** Best set per exercise: heaviest weight (then most reps), or most reps / longest hold. */
export function bestSet(workouts: WorkoutLog[], exerciseId: string): { weight?: number; unit?: string; reps?: number; seconds?: number } | undefined {
  let best: { weight?: number; unit?: string; reps?: number; seconds?: number } | undefined;
  const score = (s: { weight?: number; reps?: number; seconds?: number }) => (s.weight ?? 0) * 1000 + (s.reps ?? 0) + (s.seconds ?? 0);
  for (const w of finished(workouts)) {
    for (const e of w.entries) {
      if (e.exerciseId !== exerciseId) continue;
      for (const s of e.sets) {
        if (!s.done) continue;
        if (!best || score(s) > score(best)) best = { weight: s.weight, unit: s.unit, reps: s.reps, seconds: s.seconds };
      }
    }
  }
  return best;
}
