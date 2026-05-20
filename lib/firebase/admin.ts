// lib/firebase/admin.ts
import * as admin from 'firebase-admin';

let adminApp: admin.app.App | null = null;

/**
 * Lazily configures and retrieves the Firebase Admin SDK.
 * This ensures the application never crashes during standard server-side static generation
 * when Admin credentials might not yet be injected into the preview environment.
 */
export function getFirebaseAdmin(): admin.app.App {
  if (adminApp) return adminApp;

  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY;

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error('Firebase Admin credentials are not initialized. Check FIREBASE_ADMIN_* in Settings.');
  }

  // Check if some other module already initialized it
  if (admin.apps.length === 0) {
    adminApp = admin.initializeApp({
      credential: admin.credential.cert({
        projectId: projectId,
        clientEmail: clientEmail,
        privateKey: privateKey.replace(/\\n/g, '\n'),
      }),
    });
  } else {
    adminApp = admin.apps[0]!;
  }

  return adminApp;
}
