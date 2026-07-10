import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';

/** Creates a new chat owned by the given user and returns its id. */
export async function createChat(ownerId: string, title: string): Promise<string> {
  const docRef = await addDoc(collection(db, 'chats'), {
    title,
    ownerId,
    lastMessage: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
}

/** Sends a message into a chat and updates the parent chat's preview metadata. */
export async function sendMessage(
  chatId: string,
  senderId: string,
  senderName: string,
  text: string
): Promise<void> {
  const trimmed = text.trim();
  if (!trimmed) return;

  await addDoc(collection(db, 'chats', chatId, 'messages'), {
    chatId,
    senderId,
    senderName,
    text: trimmed,
    createdAt: serverTimestamp(),
  });

  await updateDoc(doc(db, 'chats', chatId), {
    lastMessage: trimmed,
    updatedAt: serverTimestamp(),
  });
}

/** Permanently deletes a chat document. (Message subcollection cleanup is handled server-side.) */
export async function deleteChat(chatId: string): Promise<void> {
  await deleteDoc(doc(db, 'chats', chatId));
}
