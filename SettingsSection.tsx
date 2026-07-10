import { type ReactNode } from 'react';
import { Card } from '@/components/ui/Card';

interface SettingsSectionProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function SettingsSection({ title, description, children }: SettingsSectionProps) {
  return (
    <Card className="p-6">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-white">{title}</h2>
        <p className="mt-1 text-sm text-white/40">{description}</p>
      </div>
      {children}
    </Card>
  );
}
