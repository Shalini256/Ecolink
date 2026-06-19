import admin from 'firebase-admin';

// Simplified Firebase Admin initialization for demo
if (!admin.apps.length) {
  admin.initializeApp({
    projectId: 'ecolink-25afd'
  });
}

const db = admin.firestore();
const auth = admin.auth();

export { admin, db, auth };