import { cn } from '../../utils/helpers';

export function Spinner({ 
  className = '', 
  size = 'md', 
  variant = 'primary',
  ...props 
}) {
  const sizes = {
    xs: 'w-3 h-3 border-1.5',
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-2',
    lg: 'w-8 h-8 border-3',
    xl: 'w-12 h-12 border-4',
  };

  const variants = {
    primary: 'border-primary border-t-transparent',
    secondary: 'border-gray-400 border-t-transparent',
    white: 'border-white border-t-transparent',
  };

  return (
    <svg
      className={cn('animate-spin', sizes[size], variants[variant], className)}
      viewBox="0 0 24 24"
      fill="none"
      role="status"
      aria-label="Loading"
      {...props}
    >
      <circle 
        className="opacity-25" 
        cx="12" 
        cy="12" 
        r="10" 
        stroke="currentColor" 
        strokeWidth="4" 
      />
      <path 
        className="opacity-75" 
        fill="currentColor" 
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" 
      />
    </svg>
  );
}

export function PageLoader({ className = '', message = 'Loading...' }) {
  return (
    <div className={cn('flex flex-col items-center justify-center min-h-[60vh] gap-4', className)}>
      <Spinner size="xl" />
      <p className="text-gray-600 dark:text-gray-400">{message}</p>
    </div>
  );
}

export function InlineLoader({ className = '', size = 'sm' }) {
  return <Spinner size={size} className={cn('inline-block', className)} />;
}
