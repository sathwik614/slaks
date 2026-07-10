import { Timestamp } from 'firebase/firestore';

/** Formats a Firestore Timestamp as a short, human-readable time (e.g. "3:45 PM"). */
export function formatTime(timestamp: Timestamp | null): string {
  if (!timestamp) return '';
  return timestamp.toDate().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

/** Formats a Firestore Timestamp as a short relative-ish date label for chat list previews. */
export function formatListDate(timestamp: Timestamp | null): string {
  if (!timestamp) return '';
  const date = timestamp.toDate();
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();

  if (isToday) {
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  }
  return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
}
