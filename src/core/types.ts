// Domain types. Everything in src/core is pure TypeScript with no React Native imports,
// so it can be unit-tested with plain vitest.

export type Lang = 'en' | 'zh';
export type Units = 'kg' | 'lb';

export type Goal = 'fatLoss' | 'muscle' | 'general';
export type Experience = 'new' | 'returning' | 'some';

/** What the user owns or can reach. Bodyweight is always available. */
export type Equipment =
  | 'dumbbells'
  | 'kettlebell'
  | 'bands'
  | 'pullupBar'
  | 'bench'
  | 'barbell'
  | 'cable'
  | 'machines';

export const ALL_EQUIPMENT: Equipment[] = [
  'dumbbells',
  'kettlebell',
  'bands',
  'pullupBar',
  'bench',
  'barbell',
  'cable',
  'machines',
];

/** Movement patterns the planner fills a session with. */
export type Pattern =
  | 'squat'
  | 'hinge'
  | 'lunge'
  | 'hpush'
  | 'hpull'
  | 'vpush'
  | 'vpull'
  | 'glute'
  | 'core';

/** How an exercise is measured and progressed. */
export type Load = 'weight' | 'bodyweight' | 'time';

export interface Exercise {
  id: string;
  name: Record<Lang, string>;
  pattern: Pattern;
  /** All of these are needed. Empty = bodyweight only. */
  needs: Equipment[];
  /** 1 = easiest. Used to cap choices for beginners and to find easier / harder variants. */
  level: 1 | 2 | 3;
  load: Load;
  /** Smallest sensible jump in kg for weighted exercises. */
  stepKg?: number;
  /** Image folder in yuhonas/free-exercise-db, when one matches. */
  imageId?: string;
  /** Two or three short form cues, our own wording. */
  cues: Record<Lang, string[]>;
}

export interface Profile {
  goal: Goal;
  experience: Experience;
  equipment: Equipment[];
  daysPerWeek: number; // 2-6
  minutes: 30 | 45 | 60;
}

export interface Slot {
  exerciseId: string;
  sets: number;
  /** Rep range for weight / bodyweight, seconds range for time. */
  min: number;
  max: number;
  restSec: number;
}

export interface Session {
  key: string; // 'A', 'B', 'upperA'...
  slots: Slot[];
}

export interface Plan {
  createdAt: string;
  profile: Profile;
  sessions: Session[];
}

export interface SetLog {
  weight?: number; // in `unit`
  unit?: Units;
  reps?: number;
  seconds?: number;
  done: boolean;
}

export type Effort = 'easy' | 'ok' | 'hard';

export interface EntryLog {
  exerciseId: string;
  slot: Slot;
  sets: SetLog[];
  effort?: Effort;
}

export interface WorkoutLog {
  id: string;
  sessionKey: string;
  sessionIndex: number;
  startedAt: string;
  finishedAt?: string;
  entries: EntryLog[];
}
