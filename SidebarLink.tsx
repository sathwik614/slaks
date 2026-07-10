import { type ReactNode } from 'react';
import { NavLink } from 'react-router-dom';

interface SidebarLinkProps {
  to: string;
  icon: ReactNode;
  label: string;
  onClick?: () => void;
}

export function SidebarLink({ to, icon, label, onClick }: SidebarLinkProps) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
          isActive
            ? 'bg-accent/15 text-white'
            : 'text-white/50 hover:bg-white/[0.05] hover:text-white'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-accent" />
          )}
          <span className={isActive ? 'text-accent-light' : 'text-white/40 group-hover:text-white/70'}>
            {icon}
          </span>
          {label}
        </>
      )}
    </NavLink>
  );
}
