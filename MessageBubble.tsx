import type { ChatMessage } from '@/types';
import { formatTime } from '@/lib/formatTime';

interface MessageBubbleProps {
  message: ChatMessage;
  isOwn: boolean;
}

export function MessageBubble({ message, isOwn }: MessageBubbleProps) {
  return (
    <div className={`flex animate-fadeIn ${isOwn ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[75%] flex-col gap-1 ${isOwn ? 'items-end' : 'items-start'}`}>
        {!isOwn && <span className="px-1 text-xs font-medium text-white/40">{message.senderName}</span>}
        <div
          className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
            isOwn
              ? 'rounded-br-md bg-accent text-white'
              : 'rounded-bl-md bg-white/[0.06] text-white/85'
          }`}
        >
          {message.text}
        </div>
        <span className="px-1 text-[11px] text-white/30">{formatTime(message.createdAt)}</span>
      </div>
    </div>
  );
}
