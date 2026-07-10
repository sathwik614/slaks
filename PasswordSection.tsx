import { useState, type FormEvent } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { changePassword } from '@/lib/profileService';
import { getAuthErrorMessage } from '@/lib/authErrors';
import { SettingsSection } from './SettingsSection';
import { SuccessBanner } from './SuccessBanner';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { ErrorBanner } from '@/components/ui/ErrorBanner';

export function PasswordSection() {
  const { user } = useAuth();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fieldError, setFieldError] = useState('');
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError('');
    setFieldError('');
    setSuccess(false);

    if (newPassword.length < 6) {
      setFieldError('Password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setFieldError('Passwords do not match.');
      return;
    }
    if (!user) return;

    setIsSaving(true);
    try {
      await changePassword(user, newPassword);
      setSuccess(true);
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setFormError(getAuthErrorMessage(err));
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <SettingsSection title="Password" description="Change the password used to log in to your account.">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {formError && <ErrorBanner message={formError} />}
        {success && <SuccessBanner message="Password updated successfully." />}

        <Input
          id="newPassword"
          type="password"
          label="New password"
          placeholder="At least 6 characters"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          autoComplete="new-password"
        />

        <Input
          id="confirmPassword"
          type="password"
          label="Confirm new password"
          placeholder="Re-enter new password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={fieldError}
          autoComplete="new-password"
        />

        <div>
          <Button type="submit" isLoading={isSaving}>
            Update password
          </Button>
        </div>
      </form>
    </SettingsSection>
  );
}
