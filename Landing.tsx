import { Link } from 'react-router-dom';
import { LandingNav } from '@/components/layout/LandingNav';
import { HeroPreview } from '@/components/layout/HeroPreview';
import { FeatureCard } from '@/components/layout/FeatureCard';
import { BoltIcon, ShieldIcon, LayersIcon } from '@/components/ui/icons';

const FEATURES = [
  {
    icon: <BoltIcon />,
    title: 'Built for speed',
    description: 'Every interaction is designed to feel instant, so nothing gets in the way of your conversation.',
  },
  {
    icon: <ShieldIcon />,
    title: 'Secure by default',
    description: 'Your account and messages are protected with Firebase-backed authentication and storage.',
  },
  {
    icon: <LayersIcon />,
    title: 'One clean workspace',
    description: 'Chat and settings live in a single, focused dashboard — no clutter, no distractions.',
  },
];

export function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <LandingNav />

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-24 pt-20">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-accent/10 blur-[140px]" />

        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-14 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl text-center lg:text-left animate-fadeIn">
            <span className="mb-5 inline-block rounded-full border border-accent/20 bg-accent/10 px-3.5 py-1 text-xs font-medium text-accent-light">
              Now in early access
            </span>
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
              Conversations that keep up with you.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/50">
              SlakS is a focused workspace for fast, clear conversations — without the noise of
              a dozen other tools competing for your attention.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
              <Link to="/signup" className="btn-primary w-full sm:w-auto px-7 py-3.5 text-[15px]">
                Get started free
              </Link>
              <Link to="/login" className="btn-secondary w-full sm:w-auto px-7 py-3.5 text-[15px]">
                Log in
              </Link>
            </div>
          </div>

          <div className="w-full max-w-md animate-fadeIn" style={{ animationDelay: '0.15s' }}>
            <HeroPreview />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-6 pb-28">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white">Everything you need, nothing you don't</h2>
          <p className="mt-3 text-white/50">A single, well-built workspace beats ten half-finished ones.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 pb-28">
        <div className="glass-strong relative overflow-hidden rounded-3xl px-8 py-14 text-center">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[100px]" />
          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight text-white">Ready to get started?</h2>
            <p className="mt-3 text-white/50">Create your account and start chatting in under a minute.</p>
            <Link to="/signup" className="btn-primary mt-7 inline-flex px-7 py-3.5 text-[15px]">
              Create your account
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] px-6 py-8 text-center text-sm text-white/30">
        © {new Date().getFullYear()} SlakS. All rights reserved.
      </footer>
    </div>
  );
}
