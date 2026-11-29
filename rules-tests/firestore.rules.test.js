const { test, before, after, beforeEach } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} = require('@firebase/rules-unit-testing');

let env;

before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'codequest-puzzle-game',
    firestore: {
      rules: fs.readFileSync(path.join(__dirname, '..', 'firestore.rules'), 'utf8'),
    },
  });
});

after(async () => {
  await env.cleanup();
});

// A profile as the server leaves it after some play.
const alicesProfile = {
  displayName: 'Alice',
  isGuest: false,
  avatarId: 'mito_1',
  totalXp: 120,
  level: 1,
  currentStreak: 2,
  longestStreak: 3,
  lastStreakDay: '2026-11-27',
  recentDays: ['2026-11-27'],
  badges: ['first_win'],
  achievements: [],
  stats: { puzzlesSolved: 1 },
  lastDailyBonusDay: '2026-11-26',
};

// A brand-new profile as the app creates it.
const freshProfile = {
  displayName: 'Bob',
  isGuest: false,
  avatarId: 'mito_1',
  totalXp: 0,
  level: 1,
  currentStreak: 0,
  longestStreak: 0,
};

beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    await ctx.firestore().doc('users/alice').set(alicesProfile);
    await ctx.firestore().doc('stages/s1').set({ title: 'Stage 1' });
  });
});

const alice = () => env.authenticatedContext('alice').firestore();
const bob = () => env.authenticatedContext('bob').firestore();
const anon = () => env.unauthenticatedContext().firestore();

// ---- creating a profile ----

test('a player can create their own fresh profile', async () => {
  await assertSucceeds(bob().doc('users/bob').set(freshProfile));
});

test("a player cannot create someone else's profile", async () => {
  await assertFails(alice().doc('users/bob').set(freshProfile));
});

const badStart = { totalXp: 5000, level: 9, currentStreak: 5, longestStreak: 9999 };
for (const [field, value] of Object.entries(badStart)) {
  test(`a new profile cannot start with ${field} = ${value}`, async () => {
    await assertFails(bob().doc('users/bob').set({ ...freshProfile, [field]: value }));
  });
}

const serverOnly = {
  badges: ['level_5'],
  achievements: ['puzzle_50'],
  stats: { puzzlesSolved: 500 },
  lastStreakDay: '2026-11-28',
  recentDays: ['2026-11-28'],
  lastDailyBonusDay: '2026-11-28',
};
for (const [field, value] of Object.entries(serverOnly)) {
  test(`a new profile cannot include ${field}`, async () => {
    await assertFails(bob().doc('users/bob').set({ ...freshProfile, [field]: value }));
  });
}

// ---- changing a profile ----

test('the app can change safe profile fields', async () => {
  await assertSucceeds(
    alice().doc('users/alice').update({ displayName: 'Alicia', avatarId: 'mito_3' }),
  );
});

const cannotChange = {
  totalXp: 99999,
  level: 9,
  currentStreak: 50,
  longestStreak: 50,
  lastStreakDay: '2026-11-28',
  recentDays: ['2026-11-28'],
  badges: ['level_5'],
  achievements: ['puzzle_50'],
  stats: { puzzlesSolved: 500 },
  lastDailyBonusDay: '2026-11-20',
};
for (const [field, value] of Object.entries(cannotChange)) {
  test(`the app cannot change ${field}`, async () => {
    await assertFails(alice().doc('users/alice').update({ [field]: value }));
  });
}

test("a player cannot update someone else's profile", async () => {
  await assertFails(bob().doc('users/alice').update({ displayName: 'Hacked' }));
});

// ---- reading ----

test('a player can read their own profile', async () => {
  await assertSucceeds(alice().doc('users/alice').get());
});

test("a player cannot read someone else's profile", async () => {
  await assertFails(bob().doc('users/alice').get());
});

test('a signed-out visitor cannot read a profile', async () => {
  await assertFails(anon().doc('users/alice').get());
});

// ---- the server's own records ----

test('the app cannot write mini-game play records', async () => {
  await assertFails(
    alice().doc('users/alice/miniGames/predict_output_2026-11-28').set({ xpAwarded: 50 }),
  );
});

// ---- the world ----

test('signed-in players can read stages', async () => {
  await assertSucceeds(alice().doc('stages/s1').get());
});

test('signed-out visitors cannot read stages', async () => {
  await assertFails(anon().doc('stages/s1').get());
});

test('nobody can change a stage from the app', async () => {
  await assertFails(alice().doc('stages/s1').set({ title: 'Changed' }));
});
