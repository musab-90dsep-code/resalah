// lib/query/keys.ts

export const QUERY_KEYS = {
  projects: {
    all: ['projects'] as const,
    byClient: (clientId: string) => ['projects', 'client', clientId] as const,
    detail: (id: string) => ['projects', id] as const,
  },
  invoices: {
    all: ['invoices'] as const,
    byClient: (clientId: string) => ['invoices', 'client', clientId] as const,
    detail: (id: string) => ['invoices', id] as const,
  },
  messages: {
    conversations: ['conversations'] as const,
    byUser: (userId: string) => ['conversations', 'user', userId] as const,
    thread: (conversationId: string) => ['messages', 'thread', conversationId] as const,
  },
  files: {
    all: ['files'] as const,
    byProject: (projectId: string) => ['files', 'project', projectId] as const,
  },
  clients: {
    all: ['clients'] as const,
    detail: (id: string) => ['clients', id] as const,
  },
  team: {
    all: ['team_members'] as const,
    detail: (id: string) => ['team_members', id] as const,
  },
  testimonials: {
    all: ['testimonials'] as const,
    published: ['testimonials', 'published'] as const,
  },
  analytics: {
    overview: ['analytics', 'overview'] as const,
    monthly: (yearMonth: string) => ['analytics', 'monthly', yearMonth] as const,
  },
} as const;
