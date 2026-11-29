'use strict';

// Creates (or resets) the default admin account in the LOCAL EMULATORS.
// Run it after `node seed.js`:   cd functions && node seed_admin.js
// It always targets the emulators, never the real project.
// Credentials come from functions/admin.local.json (git-ignored):
//   { "email": "...", "password": "..." }

let ADMIN_EMAIL = 'admin@codequest.dev';
let ADMIN_PASSWORD = 'Admin@12345';
try {
  const local = require('./admin.local.json');
  ADMIN_EMAIL = local.email;
  ADMIN_PASSWORD = local.password;
} catch (_) {}

process.env.FIRESTORE_EMULATOR_HOST ||= '127.0.0.1:8080';
process.env.FIREBASE_AUTH_EMULATOR_HOST ||= '127.0.0.1:9099';

const { initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');

async function main() {
  initializeApp({ projectId: 'codequest-puzzle-game' });
  const auth = getAuth();
  let user;
  try {
    user = await auth.getUserByEmail(ADMIN_EMAIL);
    user = await auth.updateUser(user.uid, {
      password: ADMIN_PASSWORD,
      emailVerified: true,
    });
  } catch (e) {
    if (e.code !== 'auth/user-not-found') throw e;
    user = await auth.createUser({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      displayName: 'Admin',
      emailVerified: true,
    });
  }
  await getFirestore()
    .doc(`admins/${user.uid}`)
    .set({ createdAt: FieldValue.serverTimestamp() });
  console.log(`Default admin ready (emulator): ${ADMIN_EMAIL}`);
}

main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error('Failed:', e.message);
    process.exit(1);
  });
