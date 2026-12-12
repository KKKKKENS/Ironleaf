import { findExercise } from '@/core/exercises';
import type { Target } from '@/core/progression';
import type { Exercise, Lang, Slot, Units } from '@/core/types';
import type { StringKey } from '@/i18n';

type T = (key: StringKey, params?: Record<string, string | number>) => string;

export function sessionName(t: T, key: string): string {
  return t(`session.${key}` as StringKey);
}

export function formatWeight(w: number): string {
  return Number.isInteger(w) ? String(w) : w.toFixed(1);
}

export function targetLine(t: T, slot: Slot, target: Target, x: Exercise, unit: Units): string {
  if (x.load === 'time') return t('target.time', { sets: slot.sets, sec: target.seconds ?? slot.min });
  const reps = target.reps ?? slot.min;
  if (x.load === 'weight' && target.weight !== undefined) {
    return t('target.repsWeight', { sets: slot.sets, reps, weight: formatWeight(target.weight), unit });
  }
  return t('target.reps', { sets: slot.sets, reps: `${reps}` });
}

export function whyLine(t: T, target: Target, x: Exercise, lang: Lang): string {
  switch (target.reason) {
    case 'firstTime':
      return t(x.load === 'weight' ? 'why.firstTime' : x.load === 'time' ? 'why.firstTimeTime' : 'why.firstTimeBw');
    case 'addReps':
      return t(x.load === 'weight' ? 'why.addReps' : 'why.addRepsBw');
    case 'harder': {
      const h = target.harderId ? findExercise(target.harderId) : undefined;
      return t('why.harder', { name: h ? h.name[lang] : '' });
    }
    default:
      return t(`why.${target.reason}` as StringKey);
  }
}
