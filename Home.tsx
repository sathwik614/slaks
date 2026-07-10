import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Card } from '@/components/ui/Card';
import { ChatIcon, SettingsIcon } from '@/components/ui/icons';

export function Home() {
  const { user } = useAuth();
  const firstName = user?.displayName?.split(' ')[0] || 'there';

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-10 sm:px-8">
      <div className="animate-fadeIn">
        <h1 className="text-2xl font-bold text-white">Welcome back, {firstName} 👋</h1>
        <p className="mt-2 text-white/50">Here's a quick jump into your workspace.</p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link to="/dashboard/chat" className="animate-fadeIn" style={{ animationDelay: '0.05s' }}>
          <Card className="group h-full p-6 transition-all duration-300 hover:border-accent/30 hover:bg-white/[0.05]">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent-light transition-colors group-hover:bg-accent/25">
              <ChatIcon />
            </div>
            <h2 className="text-base font-semibold text-white">Chat</h2>
            <p className="mt-1.5 text-sm text-white/50">
              Jump into your conversations and pick up where you left off.
            </p>
          </Card>
        </Link>

        <Link to="/dashboard/settings" className="animate-fadeIn" style={{ animationDelay: '0.1s' }}>
          <Card className="group h-full p-6 transition-all duration-300 hover:border-accent/30 hover:bg-white/[0.05]">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent-light transition-colors group-hover:bg-accent/25">
              <SettingsIcon />
            </div>
            <h2 className="text-base font-semibold text-white">Settings</h2>
            <p className="mt-1.5 text-sm text-white/50">
              Manage your profile details and account preferences.
            </p>
          </Card>
        </Link>
      </div>
    </div>
  );
}
