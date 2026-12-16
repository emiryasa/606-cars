'use client';
import { useSyncExternalStore } from 'react';

// Favoriler bu tarayıcıda saklanır; 'storage' olayı açık sekmeleri eşitler
const KEY = '606-fav';
const subs = new Set();
let memory = '[]'; // localStorage kapalıysa
const read = () => { try { return localStorage.getItem(KEY) || memory; } catch { return memory; } };
const subscribe = fn => {
  subs.add(fn);
  addEventListener('storage', fn);
  return () => { subs.delete(fn); removeEventListener('storage', fn); };
};
const parse = raw => { try { const v = JSON.parse(raw); return Array.isArray(v) ? v : []; } catch { return []; } };

export const toggleFav = id => {
  const now = parse(read());
  memory = JSON.stringify(now.includes(id) ? now.filter(x => x !== id) : [...now, id]);
  try { localStorage.setItem(KEY, memory); } catch {}
  subs.forEach(fn => fn());
};
export const useFavs = () => parse(useSyncExternalStore(subscribe, read, () => '[]'));

