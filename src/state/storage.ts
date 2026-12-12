import { Platform } from 'react-native';

// One JSON document per app, stored in SQLite on phones (durable app storage, not WebView
// storage that iOS may evict) and in localStorage on web previews.

const KEY = 'ironleaf.state.v1';

type KV = { getItem(k: string): Promise<string | null>; setItem(k: string, v: string): Promise<void>; removeItem(k: string): Promise<void> };

let kv: KV | undefined;

async function store(): Promise<KV> {
  if (kv) return kv;
  if (Platform.OS === 'web') {
    kv = {
      getItem: async (k) => globalThis.localStorage?.getItem(k) ?? null,
      setItem: async (k, v) => globalThis.localStorage?.setItem(k, v),
      removeItem: async (k) => globalThis.localStorage?.removeItem(k),
    };
  } else {
    const mod = await import('expo-sqlite/kv-store');
    kv = mod.default as unknown as KV;
  }
  return kv;
}

export async function loadRaw(): Promise<string | null> {
  return (await store()).getItem(KEY);
}

export async function saveRaw(json: string): Promise<void> {
  await (await store()).setItem(KEY, json);
}

export async function clearRaw(): Promise<void> {
  await (await store()).removeItem(KEY);
}
