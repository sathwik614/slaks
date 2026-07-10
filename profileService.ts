import { updateProfile, updatePassword, type User } from 'firebase/auth';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

/** Updates the user's display name in both Firebase Auth and their Firestore profile document. */
export async function updateDisplayName(user: User, displayName: string): Promise<void> {
  const trimmed = displayName.trim();
  await updateProfile(user, { displayName: trimmed });
  await updateDoc(doc(db, 'users', user.uid), { displayName: trimmed });
}

/** Updates the current user's password. Requires a recent login; caller handles re-auth errors. */
export async function changePassword(user: User, newPassword: string): Promise<void> {
  await updatePassword(user, newPassword);
}
