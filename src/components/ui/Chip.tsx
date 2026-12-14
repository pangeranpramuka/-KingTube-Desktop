import { ButtonHTMLAttributes } from 'react';

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export function Chip({
  children,
  active = false,
  className = '',
  ...props
}: ChipProps) {
  // Pill-shaped chips (rounded-full) for categories.
  const baseStyles = 'inline-flex items-center justify-center h-8 px-3 text-sm font-medium rounded-full transition-colors duration-200 ease-out whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary';
  
  const activeStyles = active 
    ? 'bg-gradient-to-r from-primary to-red-600 text-white font-semibold shadow-[0_2px_10px_rgba(229,0,0,0.35)] hover:brightness-110'
    : 'bg-surface-container-high/80 text-chrome-neutral-200 border border-outline-soft/40 hover:bg-surface-container-highest hover:text-white';

  return (
    <button
      className={`${baseStyles} ${activeStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
