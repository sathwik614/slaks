import { useState, type FormEvent } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { updateDisplayName } from '@/lib/profileService';
import { getAuthErrorMessage } from '@/lib/authErrors';
import { SettingsSection } from './SettingsSection';
import { SuccessBanner } from './SuccessBanner';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { ErrorBanner } from '@/components/ui/ErrorBanner';

export function ProfileSection() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.displayName || '');
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const hasChanges = name.trim() !== (user?.displayName || '') && name.trim().length > 0;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!user || !hasChanges) return;

    setError('');
    setSuccess(false);
    setIsSaving(true);
    try {
      await updateDisplayName(user, name);
      setSuccess(true);
    } catch (err) {
      setError(getAuthErrorMessage(err));
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <SettingsSection title="Profile" description="Update your personal information.">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {error && <ErrorBanner message={error} />}
        {success && <SuccessBanner message="Profile updated successfully." />}

        <Input
          id="displayName"
          label="Full name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setSuccess(false);
          }}
        />

        <Input id="email" label="Email" value={user?.email || ''} disabled />

        <div>
          <Button type="submit" isLoading={isSaving} disabled={!hasChanges}>
            Save changes
          </Button>
        </div>
      </form>
    </SettingsSection>
  );
}
