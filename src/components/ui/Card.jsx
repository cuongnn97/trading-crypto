import { clsx } from 'clsx';

export function Card({ children, className }) {
  return (
    <div className={clsx('bg-surface border border-border rounded-lg p-4', className)}>
      {children}
    </div>
  );
}
