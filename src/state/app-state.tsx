import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import { lastEntry, lastFinishedIndex } from '@/core/history';
import { generatePlan, nextSessionIndex } from '@/core/planner';
import { nextTarget } from '@/core/progression';
import type { Effort, Lang, Plan, Profile, SetLog, Units, WorkoutLog } from '@/core/types';
import { resolveLang, translate, type LangSetting, type StringKey } from '@/i18n';
import { clearRaw, loadRaw, saveRaw } from './storage';

export interface Settings {
  units: Units;
  lang: LangSetting;
  premium: boolean;
}

export interface AppData {
  version: 1;
  plan: Plan | null;
  workouts: WorkoutLog[];
  active: WorkoutLog | null;
  settings: Settings;
}

const initial: AppData = {
  version: 1,
  plan: null,
  workouts: [],
  active: null,
  settings: { units: 'kg', lang: 'auto', premium: false },
};

interface Ctx {
  ready: boolean;
  data: AppData;
  lang: Lang;
  t: (key: StringKey, params?: Record<string, string | number>) => string;
  createPlan(profile: Profile): void;
  updateSettings(patch: Partial<Settings>): void;
  startWorkout(): WorkoutLog | null;
  updateSet(entryIndex: number, setIndex: number, patch: Partial<SetLog>): void;
  setEffort(entryIndex: number, effort: Effort): void;
  swapExercise(entryIndex: number, exerciseId: string): void;
  finishWorkout(): WorkoutLog | null;
  discardWorkout(): void;
  resetAll(): Promise<void>;
}

const AppContext = createContext<Ctx | null>(null);

function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

/** Build a fresh workout from the next session, pre-filled from history and progression. */
export function buildWorkout(data: AppData): WorkoutLog | null {
  const plan = data.plan;
  if (!plan) return null;
  const index = nextSessionIndex(plan, lastFinishedIndex(data.workouts));
  const session = plan.sessions[index];
  const unit = data.settings.units;
  return {
    id: uid(),
    sessionKey: session.key,
    sessionIndex: index,
    startedAt: new Date().toISOString(),
    entries: session.slots.map((slot) => {
      const last = lastEntry(data.workouts, slot.exerciseId);
      const target = nextTarget(slot, last, unit, plan.profile.equipment);
      const sets: SetLog[] = Array.from({ length: slot.sets }, () => ({
        weight: target.weight,
        unit: target.weight !== undefined ? unit : undefined,
        reps: target.reps,
        seconds: target.seconds,
        done: false,
      }));
      return { exerciseId: slot.exerciseId, slot, sets };
    }),
  };
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(initial);
  const [ready, setReady] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    loadRaw()
      .then((raw) => {
        if (raw) {
          const parsed = JSON.parse(raw) as AppData;
          setData({ ...initial, ...parsed, settings: { ...initial.settings, ...parsed.settings } });
        }
      })
      .catch(() => {})
      .finally(() => {
        loaded.current = true;
        setReady(true);
      });
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    saveRaw(JSON.stringify(data)).catch(() => {});
  }, [data]);

  const lang = resolveLang(data.settings.lang);
  const t = useCallback((key: StringKey, params?: Record<string, string | number>) => translate(lang, key, params), [lang]);

  const patchActive = useCallback((fn: (w: WorkoutLog) => WorkoutLog) => {
    setData((d) => (d.active ? { ...d, active: fn(d.active) } : d));
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      ready,
      data,
      lang,
      t,
      createPlan(profile) {
        setData((d) => ({ ...d, plan: generatePlan(profile), active: null }));
      },
      updateSettings(patch) {
        setData((d) => ({ ...d, settings: { ...d.settings, ...patch } }));
      },
      startWorkout() {
        if (data.active) return data.active;
        const w = buildWorkout(data);
        if (w) setData((d) => ({ ...d, active: w }));
        return w;
      },
      updateSet(ei, si, patch) {
        patchActive((w) => ({
          ...w,
          entries: w.entries.map((e, i) => (i !== ei ? e : { ...e, sets: e.sets.map((s, j) => (j !== si ? s : { ...s, ...patch })) })),
        }));
      },
      setEffort(ei, effort) {
        patchActive((w) => ({ ...w, entries: w.entries.map((e, i) => (i === ei ? { ...e, effort } : e)) }));
      },
      swapExercise(ei, exerciseId) {
        setData((d) => {
          if (!d.active || !d.plan) return d;
          const unit = d.settings.units;
          const entries = d.active.entries.map((e, i) => {
            if (i !== ei) return e;
            const slot = { ...e.slot, exerciseId };
            const target = nextTarget(slot, lastEntry(d.workouts, exerciseId), unit, d.plan!.profile.equipment);
            return {
              exerciseId,
              slot,
              sets: e.sets.map(() => ({ weight: target.weight, unit: target.weight !== undefined ? unit : undefined, reps: target.reps, seconds: target.seconds, done: false })),
            };
          });
          // Remember the swap in the plan too, so the next time this session comes round it uses the new exercise.
          const sessions = d.plan.sessions.map((s, si) =>
            si !== d.active!.sessionIndex ? s : { ...s, slots: s.slots.map((sl, k) => (k === ei ? { ...sl, exerciseId } : sl)) },
          );
          return { ...d, active: { ...d.active, entries }, plan: { ...d.plan, sessions } };
        });
      },
      finishWorkout() {
        const w = data.active;
        if (!w) return null;
        const done = { ...w, finishedAt: new Date().toISOString() };
        setData((d) => ({ ...d, active: null, workouts: [...d.workouts, done] }));
        return done;
      },
      discardWorkout() {
        setData((d) => ({ ...d, active: null }));
      },
      async resetAll() {
        await clearRaw();
        setData({ ...initial, settings: { ...initial.settings, premium: data.settings.premium } });
      },
    }),
    [ready, data, lang, t, patchActive],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): Ctx {
  const c = useContext(AppContext);
  if (!c) throw new Error('useApp outside AppStateProvider');
  return c;
}
