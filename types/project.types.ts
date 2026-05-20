// types/project.types.ts

import { ProjectStatus, ProjectPriority, Currency, FileCategory } from '@/lib/utils/constants';

export interface ProjectUpdate {
  id: string;
  message: string;
  postedBy: string; // User ID
  postedByName?: string; // Cache displayName for immediate render
  postedAt: any; // Timestamp / Date / string
}

export interface Project {
  id: string;
  title: string;
  description: string;
  clientId: string; // User ID
  clientName?: string; // Optional cached name for dashboard lists
  assignedTeam: string[]; // TeamMember IDs
  status: ProjectStatus;
  priority: ProjectPriority;
  progress: number; // 0-100
  startDate: any;
  deadline: any;
  completedAt: any | null;
  budget: number;
  currency: Currency;
  techStack: string[];
  updates: ProjectUpdate[];
  createdAt: any;
  updatedAt: any;
}

export interface ProjectFile {
  id: string;
  projectId: string;
  uploadedBy: string; // User ID
  uploadedByName?: string; // Display name
  name: string;
  url: string; // Storage URL
  storagePath: string; // Path inside Firebase Storage
  size: number; // Bytes
  mimeType: string;
  category: FileCategory;
  createdAt: any;
}
