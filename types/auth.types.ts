// types/auth.types.ts

export type UserRole = 'admin' | 'client';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  role: UserRole;
  phone: string | null;
  company: string | null;
  createdAt: any; // Firestore Timestamp / Date / string
  updatedAt: any;
  isActive: boolean;
  fcmToken: string | null;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: 'engineering' | 'design' | 'management' | 'qa';
  bio: string;
  avatar: string | null;
  skills: string[];
  github: string | null;
  linkedin: string | null;
  isPublic: boolean;
  order: number;
  createdAt: any;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientCompany: string;
  clientAvatar: string | null;
  content: string;
  rating: number; // 1-5
  projectType: string;
  isPublished: boolean;
  order: number;
  createdAt: any;
}
