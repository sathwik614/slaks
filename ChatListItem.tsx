import type { Chat } from '@/types';
import { formatListDate } from '@/lib/formatTime';
import { TrashIcon } from '@/components/ui/icons';

interface ChatListItemProps {
  chat: Chat;
  isActive: boolean;
  onSelect: () => void;
  onDelete: () => void;
}

export function ChatListItem({ chat, isActive, onSelect, onDelete }: ChatListItemProps) {
  return (
    <div
      onClick={onSelect}
      className={`group relative flex cursor-pointer flex-col gap-0.5 rounded-xl px-3.5 py-3 transition-all duration-200 ${
        isActive ? 'bg-accent/15' : 'hover:bg-white/[0.05]'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <p className={`truncate text-sm font-medium ${isActive ? 'text-white' : 'text-white/80'}`}>
          {chat.title}
        </p>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="shrink-0 rounded-lg p-1.5 text-white/30 opacity-0 transition-all hover:bg-white/10 hover:text-red-400 group-hover:opacity-100"
          aria-label={`Delete ${chat.title}`}
        >
          <TrashIcon width={14} height={14} />
        </button>
      </div>
      <div className="flex items-center justify-between gap-2">
        <p className="truncate text-xs text-white/40">
          {chat.lastMessage || 'No messages yet'}
        </p>
        <span className="shrink-0 text-[11px] text-white/30">{formatListDate(chat.updatedAt)}</span>
      </div>
    </div>
  );
}
