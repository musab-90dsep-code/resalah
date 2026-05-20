import { create } from 'zustand';
import { User as FirebaseUser } from 'firebase/auth';
import { UserProfile } from '@/types/auth.types';

interface AuthState {
  user: FirebaseUser | null;
  profile: UserProfile | null;
  loading: boolean;
  isAdmin: boolean;
  setAuth: (user: FirebaseUser | null, profile: UserProfile | null) => void;
  setLoading: (loading: boolean) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  profile: null,
  loading: true,
  isAdmin: false,
  setAuth: (user, profile) => set({
    user,
    profile,
    isAdmin: profile?.role === 'admin',
    loading: false
  }),
  setLoading: (loading) => set({ loading }),
  clearAuth: () => set({ user: null, profile: null, isAdmin: false, loading: false }),
}));
