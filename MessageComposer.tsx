import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { SendIcon } from '@/components/ui/icons';
import { Spinner } from '@/components/ui/Spinner';

interface MessageComposerProps {
  onSend: (text: string) => Promise<void>;
  disabled?: boolean;
}

export function MessageComposer({ onSend, disabled = false }: MessageComposerProps) {
  const [text, setText] = useState('');
  const [isSending, setIsSending] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || isSending) return;

    setIsSending(true);
    setText('');
    try {
      await onSend(trimmed);
    } finally {
      setIsSending(false);
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as FormEvent);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="border-t border-white/[0.06] p-4">
      <div className="flex items-end gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-2 transition-colors focus-within:border-accent/50">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          rows={1}
          disabled={disabled}
          className="max-h-32 flex-1 resize-none bg-transparent px-2 py-2 text-sm text-white placeholder-white/30 outline-none disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={disabled || !text.trim() || isSending}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-white transition-all hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Send message"
        >
          {isSending ? <Spinner size={16} /> : <SendIcon width={16} height={16} />}
        </button>
      </div>
    </form>
  );
}
