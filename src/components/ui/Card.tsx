import React from 'react';

type CardVariant = 'default' | 'hover' | 'gradient' | 'glass' | 'featured';

interface CardProps {
  variant?: CardVariant;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  as?: React.ElementType;
}

const variantClass: Record<CardVariant, string> = {
  default:  'card',
  hover:    'card-hover',
  gradient: 'card-gradient',
  glass:    'card-glass',
  featured: 'card-featured',
};

export const Card = ({
  variant = 'default',
  className = '',
  children,
  onClick,
  as: Tag = 'div',
}: CardProps) => {
  return (
    <Tag
      className={[variantClass[variant], className].filter(Boolean).join(' ')}
      onClick={onClick}
    >
      {children}
    </Tag>
  );
};

/* ── Sub-components ────────────────────────────────────────── */

interface CardHeaderProps {
  className?: string;
  children: React.ReactNode;
}
export const CardHeader = ({ className = '', children }: CardHeaderProps) => (
  <div className={['mb-4', className].filter(Boolean).join(' ')}>{children}</div>
);

export const CardTitle = ({ className = '', children }: CardHeaderProps) => (
  <h3 className={['text-lg font-semibold font-display text-[var(--text-primary)]', className].filter(Boolean).join(' ')}>
    {children}
  </h3>
);

export const CardDescription = ({ className = '', children }: CardHeaderProps) => (
  <p className={['text-sm mt-1 text-[var(--text-muted)]', className].filter(Boolean).join(' ')}>
    {children}
  </p>
);

export const CardContent = ({ className = '', children }: CardHeaderProps) => (
  <div className={className}>{children}</div>
);

export const CardFooter = ({ className = '', children }: CardHeaderProps) => (
  <div className={['mt-5 pt-4 border-t border-[var(--border-color)] flex items-center gap-3', className].filter(Boolean).join(' ')}>
    {children}
  </div>
);
