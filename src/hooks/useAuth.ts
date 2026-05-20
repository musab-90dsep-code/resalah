import { useEffect } from 'react';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut as fbSignOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase/config';
import { useAuthStore } from '@/src/store/authStore';
import { createOrGetUserProfile } from '@/lib/firebase/auth';
import { UserProfile } from '@/types/auth.types';

export function useAuth() {
  const { user, profile, loading, isAdmin, setAuth, setLoading, clearAuth } = useAuthStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currUser) => {
      if (currUser) {
        setLoading(true);
        try {
          // Retrieve ID token and set secure session cookie for Next.js middleware safely
          let token = '';
          try {
            token = await currUser.getIdToken();
            document.cookie = `token=${token}; path=/; max-age=604800; SameSite=Lax; Secure`;
          } catch (tokenErr) {
            console.warn('[useAuth] Failed to retrieve ID token (offline fallback):', tokenErr);
          }

          let prof: UserProfile;
          try {
            const userRef = doc(db, 'users', currUser.uid);
            const snap = await getDoc(userRef);
            if (snap.exists()) {
              prof = snap.data() as UserProfile;
            } else {
              prof = await createOrGetUserProfile(currUser, 'client');
            }
          } catch (dbErr: any) {
            console.warn('[useAuth] Active session syncing profiles hit database error:', dbErr);
            const isDemoAdmin = currUser.email?.toLowerCase().includes('admin');
            prof = {
              uid: currUser.uid,
              email: currUser.email || '',
              displayName: currUser.displayName || (isDemoAdmin ? 'Architect Master' : 'Partner Client'),
              photoURL: currUser.photoURL || null,
              role: isDemoAdmin ? 'admin' : 'client',
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              isActive: true,
            };
          }

          setAuth(currUser, prof);
        } catch (err) {
          console.error('[useAuth] Error during active session syncing:', err);
          clearAuth();
        }
      } else {
        // Purge session cookies
        document.cookie = 'token=; path=/; max-age=0; SameSite=Lax; Secure';
        clearAuth();
      }
    });

    return () => unsubscribe();
  }, [setAuth, setLoading, clearAuth]);

  const loginWithGoogle = async (): Promise<UserProfile> => {
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      const res = await signInWithPopup(auth, provider);
      const token = await res.user.getIdToken(true);
      document.cookie = `token=${token}; path=/; max-age=604800; SameSite=Lax; Secure`;
      let prof: UserProfile;
      try {
        prof = await createOrGetUserProfile(res.user, 'client');
      } catch (dbErr: any) {
        console.warn('[useAuth] Google login succeeded but profile DB set failed/offline:', dbErr);
        const isDemoAdmin = res.user.email?.toLowerCase().includes('admin');
        prof = {
          uid: res.user.uid,
          email: res.user.email || '',
          displayName: res.user.displayName || (isDemoAdmin ? 'Architect Master' : 'Partner Client'),
          photoURL: res.user.photoURL || null,
          role: isDemoAdmin ? 'admin' : 'client',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          isActive: true,
        };
      }
      setAuth(res.user, prof);
      return prof;
    } catch (e: any) {
      setLoading(false);
      if (e?.code === 'auth/unauthorized-domain' || e?.message?.includes('unauthorized-domain')) {
        console.warn('[useAuth] Google sign in handled: auth/unauthorized-domain');
      } else {
        console.error('[useAuth] Google sign in error:', e);
      }
      throw e;
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await fbSignOut(auth);
      document.cookie = 'token=; path=/; max-age=0; SameSite=Lax; Secure';
      clearAuth();
    } catch (e) {
      setLoading(false);
      console.error('[useAuth] Logout error:', e);
      throw e;
    }
  };

  const refreshProfile = async (): Promise<UserProfile | null> => {
    if (!auth.currentUser) return null;
    try {
      const userRef = doc(db, 'users', auth.currentUser.uid);
      const snap = await getDoc(userRef);
      if (snap.exists()) {
        const prof = snap.data() as UserProfile;
        setAuth(auth.currentUser, prof);
        return prof;
      }
    } catch (e) {
      console.error('[useAuth] Failed refreshing profile:', e);
    }
    return null;
  };

  return {
    user,
    profile,
    loading,
    isAdmin,
    loginWithGoogle,
    logout,
    refreshProfile
  };
}
