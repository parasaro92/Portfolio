import { cn } from '../../utils/helpers';

export function Badge({ 
  className = '', 
  variant = 'default', 
  size = 'md', 
  children, 
  ...props 
}) {
  const variants = {
    default: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
    primary: 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-light',
    secondary: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
    success: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
    warning: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
    destructive: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
    outline: 'border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1 text-base',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export function TechBadge({ children, className = '', ...props }) {
  return (
    <Badge 
      variant="outline" 
      size="sm" 
      className={cn('font-mono text-xs bg-gray-100 dark:bg-gray-800 rounded-lg', className)}
      {...props}
    >
      {children}
    </Badge>
  );
}
