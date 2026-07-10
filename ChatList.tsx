import type { Chat } from '@/types';
import { ChatListItem } from './ChatListItem';
import { PlusIcon } from '@/components/ui/icons';
import { Spinner } from '@/components/ui/Spinner';

interface ChatListProps {
  chats: Chat[];
  loading: boolean;
  activeChatId: string | null;
  onSelectChat: (chatId: string) => void;
  onDeleteChat: (chatId: string) => void;
  onCreateChat: () => void;
  isCreating: boolean;
}

export function ChatList({
  chats,
  loading,
  activeChatId,
  onSelectChat,
  onDeleteChat,
  onCreateChat,
  isCreating,
}: ChatListProps) {
  return (
    <div className="flex h-full w-full flex-col border-r border-white/[0.06] sm:w-80">
      <div className="flex items-center justify-between px-4 py-4">
        <h2 className="text-sm font-semibold text-white/70">Conversations</h2>
        <button
          onClick={onCreateChat}
          disabled={isCreating}
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent-light transition-colors hover:bg-accent/25 disabled:opacity-50"
          aria-label="New chat"
        >
          {isCreating ? <Spinner size={14} /> : <PlusIcon width={16} height={16} />}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin px-2 pb-4">
        {loading ? (
          <div className="flex justify-center py-10">
            <Spinner size={20} className="text-white/30" />
          </div>
        ) : chats.length === 0 ? (
          <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
            <p className="text-sm text-white/40">No conversations yet</p>
            <button onClick={onCreateChat} className="text-sm font-medium text-accent-light hover:text-accent">
              Start your first chat
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-1">
            {chats.map((chat) => (
              <ChatListItem
                key={chat.id}
                chat={chat}
                isActive={chat.id === activeChatId}
                onSelect={() => onSelectChat(chat.id)}
                onDelete={() => onDeleteChat(chat.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
