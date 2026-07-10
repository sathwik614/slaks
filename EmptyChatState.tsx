import { ChatIcon } from '@/components/ui/icons';

interface EmptyChatStateProps {
  onCreateChat: () => void;
}

export function EmptyChatState({ onCreateChat }: EmptyChatStateProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent-light">
        <ChatIcon width={26} height={26} />
      </div>
      <h3 className="text-base font-semibold text-white">No conversation selected</h3>
      <p className="max-w-xs text-sm text-white/40">
        Choose a conversation from the list, or start a new one to begin chatting.
      </p>
      <button onClick={onCreateChat} className="btn-primary mt-2">
        New conversation
      </button>
    </div>
  );
}
