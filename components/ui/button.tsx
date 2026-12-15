import { cn } from '@/lib/utils';

export function Button({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<'button'> & { variant?: 'default' | 'ghost' }) {
  const base =
    'rounded border border-white/10 px-5 py-2.5 text-base font-mono transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/30 disabled:opacity-50 disabled:pointer-events-none';
  const variants: Record<string, string> = {
    default: 'bg-white text-base shadow hover:bg-white/5 hover:shadow-lg',
    ghost: 'bg-transparent text-64 hover:text-92 hover:bg-white/5',
  };
  return (
    <button className={cn(base, variants[variant], className)} {...props} />
  );
}
