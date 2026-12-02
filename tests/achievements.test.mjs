import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
after(() => server.close());
const { getAchievements } = await server.ssrLoadModule('/src/lib/server/achievements.ts');

const config = {
  CONQUISTA_1_MODO: 'meta', CONQUISTA_1_META: '2000',
  CONQUISTA_2_MODO: 'data', CONQUISTA_2_DATA: '2027-03-15',
  CONQUISTA_3_MODO: 'meta', CONQUISTA_3_META: '9000', CONQUISTA_3_LIBERACAO_MANUAL: 'true',
  CONQUISTA_4_MODO: 'meta', CONQUISTA_4_META: '4000',
  CONQUISTA_5_MODO: 'data', CONQUISTA_5_DATA: '2027-12-15',
};

test('metas independentes e liberacao manual', () => {
  const now = Date.parse('2027-03-15T02:59:59Z');
  assert.deepEqual(getAchievements(1999, now, config).map((item) => item.unlocked), [false, false, true, false, false]);
  assert.deepEqual(getAchievements(2000, now, config).map((item) => item.unlocked), [true, false, true, false, false]);
  assert.deepEqual(getAchievements(4000, now, config).map((item) => item.unlocked), [true, false, true, true, false]);
});

test('data libera a meia-noite GMT-3, mesmo sem contador', () => {
  assert.equal(getAchievements(null, Date.parse('2027-03-15T02:59:59Z'), config)[1].unlocked, false);
  const achievements = getAchievements(null, Date.parse('2027-03-15T03:00:00Z'), config);
  assert.equal(achievements[1].unlocked, true);
  assert.equal(achievements[0].unlocked, false);
  assert.equal(achievements[2].unlocked, true);
});

test('data invalida permanece bloqueada', () => {
  const invalid = { ...config, CONQUISTA_2_DATA: '2027-02-30' };
  assert.equal(getAchievements(2000, Date.parse('2028-01-01T00:00:00Z'), invalid)[1].unlocked, false);
});