import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { cars, pick, PARTS } from './cars.js';

test('filtre ve sıralama', () => {
  assert.equal(pick({}).length, cars.length);
  assert.ok(pick({ type: 'Elektrikli' }).every(c => c.fuel === 'Elektrik'));
  assert.equal(pick({ q: 'porsche mavi' }).length, 1);
  assert.ok(pick({ max: 3e6 }).every(c => c.price <= 3e6));
  assert.deepEqual(pick({ type: 'Favoriler', favs: ['bmw'] }).map(c => c.id), ['bmw']);
  const up = pick({ sort: 'up' }).map(c => c.price);
  assert.deepEqual(up, [...up].sort((a, b) => a - b));
});

test('araç verisi: parça adları ve fotoğraf dosyaları var', () => {
  for (const c of cars) {
    for (const p of [...c.paint, ...c.swap]) assert.ok(PARTS[p], `${c.id}: ${p}`);
    for (const f of [c.id, ...c.photos.map((_, i) => `${c.id}-${i + 1}`)]) assert.ok(existsSync(`public/img/${f}.jpg`), f);
  }
});
