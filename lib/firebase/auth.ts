// lib/firebase/auth.ts
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { User as FirebaseUser } from 'firebase/auth';
import { db } from './config';
import { UserProfile, UserRole } from '@/types';
import logger from '../utils/logger';

export async function createOrGetUserProfile(user: FirebaseUser, defaultRole: UserRole = 'client'): Promise<UserProfile> {
  const userRef = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      return snap.data() as UserProfile;
    }

    const newProfile: UserProfile = {
      uid: user.uid,
      email: user.email || '',
      displayName: user.displayName || 'Authorized Client',
      photoURL: user.photoURL || null,
      role: defaultRole,
      phone: null,
      company: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isActive: true,
      fcmToken: null,
    };

    await setDoc(userRef, newProfile);
    logger.info('auth', `Created user profile for ${user.uid}`);
    return newProfile;
  } catch (error) {
    logger.error('auth', `Error creating or fetching user profile: ${error}`);
    throw error;
  }
}
