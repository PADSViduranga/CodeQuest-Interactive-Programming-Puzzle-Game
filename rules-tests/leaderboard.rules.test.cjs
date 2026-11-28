'use strict';

const { test, before, after, beforeEach } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} = require('@firebase/rules-unit-testing');
const {
  doc, getDoc, setDoc, updateDoc, deleteDoc,
  collection, getDocs, query, orderBy, limit,
} = require('firebase/firestore');

let env;

before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'codequest-leaderboard-test',
    firestore: {
      rules: fs.readFileSync(path.join(__dirname, '..', 'firestore.rules'), 'utf8'),
    },
  });
});

after(async () => {
  await env.cleanup();
});

beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'leaderboard/alice'), { displayName: 'Alice', totalXp: 300, level: 1 });
    await setDoc(doc(db, 'leaderboard/bob'), { displayName: 'Bob', totalXp: 900, level: 1 });
    await setDoc(doc(db, 'users/bob'), { displayName: 'Bob', totalXp: 900, level: 1 });
  });
});

const as = (uid) => env.authenticatedContext(uid).firestore();

test('a signed-in player can read another player\'s entry', async () => {
  await assertSucceeds(getDoc(doc(as('alice'), 'leaderboard/bob')));
});

test('a signed-out visitor cannot read the leaderboard', async () => {
  await assertFails(getDoc(doc(env.unauthenticatedContext().firestore(), 'leaderboard/bob')));
});

test('a player can list the top entries by XP', async () => {
  await assertSucceeds(
    getDocs(query(collection(as('alice'), 'leaderboard'), orderBy('totalXp', 'desc'), limit(20))),
  );
});

test('a player cannot write, edit or delete their own entry', async () => {
  const db = as('alice');
  await assertFails(setDoc(doc(db, 'leaderboard/alice'), { displayName: 'Alice', totalXp: 999999, level: 30 }));
  await assertFails(updateDoc(doc(db, 'leaderboard/alice'), { totalXp: 999999 }));
  await assertFails(deleteDoc(doc(db, 'leaderboard/alice')));
});

test('profiles stay private even though the leaderboard is public', async () => {
  await assertFails(getDoc(doc(as('alice'), 'users/bob')));
});
