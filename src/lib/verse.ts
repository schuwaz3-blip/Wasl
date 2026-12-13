import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { callFunction, hasSupabase } from './supabase';

export type Verse = { key: string; arabic: string | null; translation: string | null; source: string };

const memory = new Map<string, Verse>();

/** Loads verse text from the Quran Foundation (through our Supabase function).
 *  Returns null while loading or if it fails, so the screen can use the bundled text. */
export function useVerse(key?: string) {
  const [verse, setVerse] = useState<Verse | null>(key ? memory.get(key) ?? null : null);
  const [state, setState] = useState<'idle' | 'loading' | 'ok' | 'failed'>(key ? 'loading' : 'idle');

  useEffect(() => {
    if (!key) return;
    let alive = true;
    const cacheKey = `verse:${key}`;
    (async () => {
      if (memory.has(key)) {
        setVerse(memory.get(key)!);
        setState('ok');
        return;
      }
      const saved = await AsyncStorage.getItem(cacheKey).catch(() => null);
      if (saved && alive) {
        const v = JSON.parse(saved) as Verse;
        memory.set(key, v);
        setVerse(v);
        setState('ok');
        return;
      }
      if (!hasSupabase) {
        if (alive) setState('failed');
        return;
      }
      try {
        const v = await callFunction<Verse>('verse', { method: 'GET', query: { key } });
        if (!v.arabic && !v.translation) throw new Error('empty');
        memory.set(key, v);
        AsyncStorage.setItem(cacheKey, JSON.stringify(v)).catch(() => {});
        if (alive) {
          setVerse(v);
          setState('ok');
        }
      } catch {
        if (alive) setState('failed');
      }
    })();
    return () => {
      alive = false;
    };
  }, [key]);

  return { verse, state };
}
