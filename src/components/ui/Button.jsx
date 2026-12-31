import { cn } from '../../utils/formatters';

const variants = {
  primary:
    'bg-[#0E0E0E] text-white border border-[#0E0E0E] hover:bg-[#262626] active:scale-[0.985]',
  secondary:
    'bg-white text-[#0E0E0E] border border-white hover:bg-[#F3F2EE] active:scale-[0.985]',
  outline:
    'bg-transparent text-[#0E0E0E] border border-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-white active:scale-[0.985]',
  outlineLight:
    'bg-transparent text-white border border-white/80 hover:bg-white hover:text-[#0E0E0E] active:scale-[0.985]',
  subtle:
    'bg-[#F6F5F2] text-[#0E0E0E] border border-[#E5E3DE] hover:border-[#0E0E0E] active:scale-[0.985]',
  ghost:
    'bg-transparent text-[#0E0E0E] hover:bg-[#F6F5F2] border border-transparent',
};

const sizes = {
  sm: 'h-9 px-4 text-[11px] tracking-[0.14em]',
  md: 'h-11 px-6 text-[12px] tracking-[0.14em]',
  lg: 'h-[50px] px-7 text-[12px] tracking-[0.16em]',
  icon: 'h-10 w-10 p-0',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  fullWidth = false,
  loading = false,
  disabled = false,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-display font-semibold uppercase rounded-none transition-all duration-200 whitespace-nowrap select-none disabled:opacity-45 disabled:pointer-events-none',
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {loading && (
        <span className="h-3.5 w-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
}
