import { getLocales } from 'expo-localization';

import type { Lang } from '@/core/types';
import { en, zh, type StringKey } from './strings';

const tables: Record<Lang, Record<StringKey, string>> = { en, zh };

export type LangSetting = Lang | 'auto';

export function deviceLang(): Lang {
  const code = getLocales()[0]?.languageCode ?? 'en';
  return code === 'zh' ? 'zh' : 'en';
}

export function resolveLang(setting: LangSetting): Lang {
  return setting === 'auto' ? deviceLang() : setting;
}

export function translate(lang: Lang, key: StringKey, params?: Record<string, string | number>): string {
  let s = tables[lang][key] ?? en[key] ?? key;
  if (params) for (const [k, v] of Object.entries(params)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}

export type { StringKey };
