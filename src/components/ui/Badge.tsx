import React from 'react';

type BadgeVariant = 'primary' | 'secondary' | 'sky' | 'pink' | 'gradient';

interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  dot?: boolean;
  children: React.ReactNode;
}

const variantClass: Record<BadgeVariant, string> = {
  primary:   'badge-primary',
  secondary: 'badge-secondary',
  sky:       'badge-sky',
  pink:      'badge-pink',
  gradient:  'badge-gradient',
};

export const Badge = ({ variant = 'primary', className = '', dot, children }: BadgeProps) => (
  <span className={[variantClass[variant], className].filter(Boolean).join(' ')}>
    {dot && (
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" aria-hidden="true" />
    )}
    {children}
  </span>
);
