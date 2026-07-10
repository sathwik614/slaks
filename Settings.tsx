import { ProfileSection } from '@/components/settings/ProfileSection';
import { PasswordSection } from '@/components/settings/PasswordSection';

export function Settings() {
  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-10 sm:px-8">
      <div className="mb-8 animate-fadeIn">
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="mt-2 text-white/50">Manage your account and preferences.</p>
      </div>

      <div className="flex flex-col gap-6">
        <div className="animate-fadeIn" style={{ animationDelay: '0.05s' }}>
          <ProfileSection />
        </div>
        <div className="animate-fadeIn" style={{ animationDelay: '0.1s' }}>
          <PasswordSection />
        </div>
      </div>
    </div>
  );
}
