import { useEffect, useRef } from 'react';
import type { Chat } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { useChatMessages } from '@/hooks/useChatMessages';
import { sendMessage } from '@/lib/chatService';
import { MessageBubble } from './MessageBubble';
import { MessageComposer } from './MessageComposer';
import { Spinner } from '@/components/ui/Spinner';

interface ChatThreadProps {
  chat: Chat;
}

export function ChatThread({ chat }: ChatThreadProps) {
  const { user } = useAuth();
  const { messages, loading } = useChatMessages(chat.id);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  async function handleSend(text: string) {
    if (!user) return;
    await sendMessage(chat.id, user.uid, user.displayName || 'You', text);
  }

  return (
    <div className="flex h-full flex-1 flex-col">
      <div className="flex items-center gap-3 border-b border-white/[0.06] px-5 py-4">
        <div className="h-2 w-2 rounded-full bg-accent shadow-glow" />
        <h2 className="truncate text-sm font-semibold text-white">{chat.title}</h2>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin px-5 py-5">
        {loading ? (
          <div className="flex h-full items-center justify-center">
            <Spinner size={20} className="text-white/30" />
          </div>
        ) : messages.length === 0 ? (
          <div className="flex h-full items-center justify-center">
            <p className="text-sm text-white/30">Send your first message to get started.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                isOwn={message.senderId === user?.uid}
              />
            ))}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      <MessageComposer onSend={handleSend} />
    </div>
  );
}
