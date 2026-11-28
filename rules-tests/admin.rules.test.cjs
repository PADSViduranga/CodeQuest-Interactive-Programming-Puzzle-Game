'use strict';

const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} = require('@firebase/rules-unit-testing');
const { doc, getDoc, setDoc, deleteDoc } = require('firebase/firestore');

let env;

before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'codequest-admin-test',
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
    await setDoc(doc(ctx.firestore(), 'admins/alice'), { createdAt: new Date() });
  });
});

const as = (uid) => env.authenticatedContext(uid).firestore();

test('an admin can see their own admin entry', async () => {
  const snap = await assertSucceeds(getDoc(doc(as('alice'), 'admins/alice')));
  assert.equal(snap.exists(), true);
});

test('a normal player sees no admin entry for themselves', async () => {
  const snap = await assertSucceeds(getDoc(doc(as('bob'), 'admins/bob')));
  assert.equal(snap.exists(), false);
});

test('a player cannot read someone else\'s admin entry', async () => {
  await assertFails(getDoc(doc(as('bob'), 'admins/alice')));
});

test('a player cannot make themselves an admin', async () => {
  await assertFails(setDoc(doc(as('bob'), 'admins/bob'), { createdAt: new Date() }));
});

test('an admin cannot delete their entry from the app', async () => {
  await assertFails(deleteDoc(doc(as('alice'), 'admins/alice')));
});

test('a signed-out visitor cannot read admin entries', async () => {
  await assertFails(getDoc(doc(env.unauthenticatedContext().firestore(), 'admins/alice')));
});
