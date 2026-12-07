import { cn } from '../../utils/helpers';
import { getInitials } from '../../utils/helpers';

export function Avatar({ 
  src, 
  alt, 
  name, 
  className = '', 
  size = 'md',
  ...props 
}) {
  const sizes = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
    '2xl': 'w-24 h-24 text-2xl',
    '3xl': 'w-32 h-32 text-3xl',
  };

  const fallbackBgColors = [
    'bg-red-500', 'bg-orange-500', 'bg-amber-500', 'bg-green-500',
    'bg-emerald-500', 'bg-teal-500', 'bg-cyan-500', 'bg-sky-500',
    'bg-blue-500', 'bg-indigo-500', 'bg-violet-500', 'bg-purple-500',
    'bg-fuchsia-500', 'bg-pink-500', 'bg-rose-500',
  ];

  const getFallbackColor = (str) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return fallbackBgColors[Math.abs(hash) % fallbackBgColors.length];
  };

  const initials = name ? getInitials(name) : '?';
  const fallbackColor = name ? getFallbackColor(name) : 'bg-gray-500';

  if (src) {
    return (
      <img
        src={src}
        alt={alt || name || 'Avatar'}
        className={cn('rounded-full object-cover', sizes[size], className)}
        {...props}
      />
    );
  }

  return (
    <div
      className={cn(
        'rounded-full flex items-center justify-center font-medium text-white',
        sizes[size],
        fallbackColor,
        className
      )}
      aria-label={name || 'User avatar'}
      {...props}
    >
      {initials}
    </div>
  );
}

export function AvatarGroup({ children, className = '', max = 5, ...props }) {
  const kids = Array.isArray(children) ? children : [children];
  const visible = kids.slice(0, max);
  const remaining = kids.length - max;

  return (
    <div className={cn('flex -space-x-2', className)} {...props}>
      {visible.map((child, index) => (
        <span key={index} className="relative z-10">
          {child}
        </span>
      ))}
      {remaining > 0 && (
        <span className={cn(
          'relative z-0 flex items-center justify-center rounded-full border-2 border-white dark:border-gray-900',
          sizes[size] || 'w-10 h-10 text-sm'
        )}>
          +{remaining}
        </span>
      )}
    </div>
  );
}
