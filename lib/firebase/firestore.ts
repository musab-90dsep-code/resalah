// lib/firebase/firestore.ts
import { auth, db } from './config';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

/**
 * Catches Firebase Firestore permission-denied or other failures 
 * and throws a formatted JSON string as specified by the system integration instructions.
 */
export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid || null,
      email: auth.currentUser?.email || null,
      emailVerified: auth.currentUser?.emailVerified || null,
      isAnonymous: auth.currentUser?.isAnonymous || null,
      tenantId: auth.currentUser?.tenantId || null,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  
  console.error('[FIRESTORE ERROR DETECTED]: ', JSON.stringify(errInfo, null, 2));
  throw new Error(JSON.stringify(errInfo));
}

// Ensure first connection is validated on initialization
let hasCheckedConn = false;
export async function validateConnection() {
  if (hasCheckedConn) return;
  hasCheckedConn = true;
  
  // Lazily validate to avoid test issues
  import('firebase/firestore').then(async ({ doc: fbDoc, getDocFromServer }) => {
    try {
      await getDocFromServer(fbDoc(db, 'test', 'connection'));
    } catch (error) {
      if (error instanceof Error && error.message.includes('client is offline')) {
        console.error("Please check your Firebase configuration. Client is registered as offline.");
      }
    }
  }).catch(() => {});
}

// Validate connection once lazily
if (typeof window !== 'undefined') {
  validateConnection();
}
