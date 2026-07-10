import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useChats } from '@/hooks/useChats';
import { createChat, deleteChat } from '@/lib/chatService';
import { ChatList } from '@/components/chat/ChatList';
import { ChatThread } from '@/components/chat/ChatThread';
import { EmptyChatState } from '@/components/chat/EmptyChatState';

export function Chat() {
  const { user } = useAuth();
  const { chats, loading } = useChats();
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const activeChat = chats.find((chat) => chat.id === activeChatId) || null;

  async function handleCreateChat() {
    if (!user || isCreating) return;
    setIsCreating(true);
    try {
      const title = `Conversation ${chats.length + 1}`;
      const newChatId = await createChat(user.uid, title);
      setActiveChatId(newChatId);
    } finally {
      setIsCreating(false);
    }
  }

  async function handleDeleteChat(chatId: string) {
    await deleteChat(chatId);
    if (activeChatId === chatId) setActiveChatId(null);
  }

  return (
    <div className="flex h-full w-full flex-col sm:flex-row">
      <ChatList
        chats={chats}
        loading={loading}
        activeChatId={activeChatId}
        onSelectChat={setActiveChatId}
        onDeleteChat={handleDeleteChat}
        onCreateChat={handleCreateChat}
        isCreating={isCreating}
      />

      {activeChat ? (
        <ChatThread chat={activeChat} />
      ) : (
        <EmptyChatState onCreateChat={handleCreateChat} />
      )}
    </div>
  );
}
