import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '@/components/ui/Logo';

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footerText: string;
  footerLinkText: string;
  footerLinkTo: string;
}

export function AuthLayout({
  title,
  subtitle,
  children,
  footerText,
  footerLinkText,
  footerLinkTo,
}: AuthLayoutProps) {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background px-4 py-12">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative w-full max-w-md animate-fadeInScale">
        <Link to="/" className="mb-8 flex justify-center">
          <Logo size={40} />
        </Link>

        <div className="glass rounded-2xl p-8 shadow-card">
          <div className="mb-7 text-center">
            <h1 className="text-2xl font-bold text-white">{title}</h1>
            <p className="mt-2 text-sm text-white/50">{subtitle}</p>
          </div>

          {children}
        </div>

        <p className="mt-6 text-center text-sm text-white/40">
          {footerText}{' '}
          <Link to={footerLinkTo} className="font-medium text-accent-light hover:text-accent transition-colors">
            {footerLinkText}
          </Link>
        </p>
      </div>
    </div>
  );
}
