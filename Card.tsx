import { type HTMLAttributes, type ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  strong?: boolean;
}

export function Card({ children, strong = false, className = '', ...rest }: CardProps) {
  return (
    <div
      className={`${strong ? 'glass-strong' : 'glass'} rounded-2xl shadow-card ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
