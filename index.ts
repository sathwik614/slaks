import { Timestamp } from 'firebase/firestore';

/** User profile document stored in Firestore under `users/{uid}` */
export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string | null;
  createdAt: Timestamp | null;
}

/** A single chat message stored in Firestore under `chats/{chatId}/messages/{messageId}` */
export interface ChatMessage {
  id: string;
  chatId: string;
  senderId: string;
  senderName: string;
  text: string;
  createdAt: Timestamp | null;
}

/** A chat conversation stored in Firestore under `chats/{chatId}` */
export interface Chat {
  id: string;
  title: string;
  ownerId: string;
  lastMessage: string;
  updatedAt: Timestamp | null;
  createdAt: Timestamp | null;
}
