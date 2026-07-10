import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Logo } from '@/components/ui/Logo';
import { SidebarLink } from './SidebarLink';
import {
  HomeIcon,
  ChatIcon,
  SettingsIcon,
  LogoutIcon,
  MenuIcon,
  CloseIcon,
} from '@/components/ui/icons';

const NAV_ITEMS = [
  { to: '/dashboard', icon: <HomeIcon />, label: 'Home', end: true },
  { to: '/dashboard/chat', icon: <ChatIcon />, label: 'Chat', end: false },
  { to: '/dashboard/settings', icon: <SettingsIcon />, label: 'Settings', end: false },
];

export function Sidebar() {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  async function handleLogOut() {
    await logOut();
    navigate('/login');
  }

  const initials = (user?.displayName || user?.email || '?').charAt(0).toUpperCase();

  return (
    <>
      {/* Mobile top bar */}
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3 lg:hidden">
        <Logo size={30} />
        <button
          onClick={() => setIsMobileOpen(true)}
          className="btn-ghost !px-2.5 !py-2.5"
          aria-label="Open menu"
        >
          <MenuIcon />
        </button>
      </div>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden animate-fadeIn"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/[0.06] bg-background-secondary transition-transform duration-300 lg:static lg:z-auto lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <Logo size={32} />
          <button
            onClick={() => setIsMobileOpen(false)}
            className="btn-ghost !px-2 !py-2 lg:hidden"
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-1 px-3">
          {NAV_ITEMS.map((item) => (
            <SidebarLink
              key={item.to}
              to={item.to}
              icon={item.icon}
              label={item.label}
              onClick={() => setIsMobileOpen(false)}
            />
          ))}
        </nav>

        <div className="border-t border-white/[0.06] p-3">
          <div className="flex items-center gap-3 rounded-xl px-2 py-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/20 text-sm font-semibold text-accent-light">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">
                {user?.displayName || 'Your account'}
              </p>
              <p className="truncate text-xs text-white/40">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogOut}
            className="mt-1 flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-white/50 transition-colors hover:bg-white/[0.05] hover:text-white"
          >
            <LogoutIcon />
            Log out
          </button>
        </div>
      </aside>
    </>
  );
}
