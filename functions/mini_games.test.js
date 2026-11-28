const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { MINI_GAME_IDS, isMiniGameId } = require('./mini_games');

test('there are 30 unique, well-formed game ids', () => {
  assert.strictEqual(MINI_GAME_IDS.length, 30);
  assert.strictEqual(new Set(MINI_GAME_IDS).size, 30);
  for (const id of MINI_GAME_IDS) assert.match(id, /^[a-z0-9_]{1,40}$/);
});

test('the allowlist matches the games in the app catalog', () => {
  const file = path.join(__dirname, '..', 'lib', 'data', 'game_catalog.dart');
  const source = fs.readFileSync(file, 'utf8');
  const appIds = [...source.matchAll(/id:\s*'([a-z0-9_]+)'/g)].map((m) => m[1]);
  const missingOnServer = appIds.filter((id) => !MINI_GAME_IDS.includes(id));
  const missingInApp = MINI_GAME_IDS.filter((id) => !appIds.includes(id));
  assert.deepStrictEqual(missingOnServer, [], 'in the app but not on the server');
  assert.deepStrictEqual(missingInApp, [], 'on the server but not in the app');
});

test('every real game id is accepted', () => {
  for (const id of MINI_GAME_IDS) assert.strictEqual(isMiniGameId(id), true, id);
});

test('invented or malformed ids are refused', () => {
  const bad = ['game_1', 'game_40', '', 'PREDICT_OUTPUT', 'predict_output ', '../users', undefined, null, 123, {}, ['predict_output']];
  for (const id of bad) assert.strictEqual(isMiniGameId(id), false, String(id));
});
