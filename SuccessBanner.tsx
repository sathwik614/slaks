import { CheckIcon } from '@/components/ui/icons';

interface SuccessBannerProps {
  message: string;
}

export function SuccessBanner({ message }: SuccessBannerProps) {
  return (
    <div className="flex animate-fadeIn items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
      <CheckIcon width={16} height={16} />
      {message}
    </div>
  );
}
