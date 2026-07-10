import { Spinner } from './Spinner';

export function PageLoader() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <Spinner size={28} className="text-accent" />
    </div>
  );
}
