import { clsx } from 'clsx';

const variants = {
  buy: 'bg-buy/20 text-buy border-buy/30',
  sell: 'bg-sell/20 text-sell border-sell/30',
  hold: 'bg-hold/20 text-hold border-hold/30',
  accent: 'bg-accent/20 text-accent border-accent/30',
};

export function Badge({ children, variant = 'accent', className }) {
  return (
    <span className={clsx('inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold border', variants[variant], className)}>
      {children}
    </span>
  );
}
