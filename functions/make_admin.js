'use strict';

// Marks a player as an admin.
//
// Emulator (the emulators must be running):
//   FIRESTORE_EMULATOR_HOST=127.0.0.1:8080 FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099 \
//     node functions/make_admin.js <uid or email>
//
// Real project (needs your own credentials; never put a key in the repo):
//   GOOGLE_APPLICATION_CREDENTIALS=<path to key> node functions/make_admin.js <uid> --production

const { initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');

const PROJECT = 'codequest-puzzle-game';

async function main() {
  const production = process.argv.includes('--production');
  const who = process.argv.slice(2).find((a) => !a.startsWith('--'));
  if (!who) {
    console.error('Usage: node functions/make_admin.js <uid or email> [--production]');
    process.exit(1);
  }
  const emulator = Boolean(process.env.FIRESTORE_EMULATOR_HOST);
  if (!emulator && !production) {
    console.error(
      'No emulator found (FIRESTORE_EMULATOR_HOST is not set). ' +
        'Add --production only if you mean to change the real project.',
    );
    process.exit(1);
  }

  initializeApp({ projectId: PROJECT });
  const uid = who.includes('@') ? (await getAuth().getUserByEmail(who)).uid : who;
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(uid)) {
    console.error('That does not look like a user id.');
    process.exit(1);
  }

  await getFirestore().doc(`admins/${uid}`).set({ createdAt: FieldValue.serverTimestamp() });
  console.log(`${uid} is now an admin (${emulator ? 'emulator' : 'PRODUCTION ' + PROJECT}).`);
}

main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error('Failed:', e.message);
    process.exit(1);
  });
