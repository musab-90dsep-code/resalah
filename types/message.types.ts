// types/message.types.ts

export type MessageType = 'text' | 'file' | 'image';

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName?: string; // Optional cached name
  senderAvatar?: string | null;
  receiverId: string;
  projectId: string | null;
  content: string;
  type: MessageType;
  fileUrl: string | null;
  fileName: string | null;
  isRead: boolean;
  createdAt: any;
}

export interface Conversation {
  id: string;
  participants: string[]; // User IDs
  participantNames?: { [userId: string]: string }; // Map of user IDs to displayNames
  participantAvatars?: { [userId: string]: string | null }; // Map of user IDs to avatars
  projectId: string | null;
  projectTitle?: string | null;
  lastMessage: string;
  lastMessageAt: any;
  unreadCount: { [userId: string]: number };
  createdAt: any;
}

export type NotificationType =
  | 'project_update'
  | 'invoice_created'
  | 'payment_received'
  | 'message'
  | 'file_uploaded'
  | 'system';

export interface SystemNotification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
  link: string | null;
  isRead: boolean;
  createdAt: any;
}
