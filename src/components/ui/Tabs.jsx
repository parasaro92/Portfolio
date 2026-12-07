import { useState, useCallback, useContext, createContext } from 'react';
import { cn } from '../../utils/helpers';

const TabsContext = createContext(null);

function useTabsContext() {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('Tabs components must be used within Tabs');
  }
  return context;
}

export function Tabs({ 
  defaultValue, 
  value, 
  onChange, 
  children, 
  className = '', 
  variant = 'line',
  ...props 
}) {
  const [activeValue, setActiveValue] = useState(defaultValue || '');
  const controlled = value !== undefined;
  const currentValue = controlled ? value : activeValue;

  const handleChange = useCallback((newValue) => {
    if (!controlled) setActiveValue(newValue);
    onChange?.(newValue);
  }, [controlled, onChange]);

  const contextValue = { activeValue: currentValue, onChange: handleChange, variant };

  return (
    <TabsContext.Provider value={contextValue}>
      <div className={cn('w-full', className)} {...props}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}

export function TabsList({ className = '', children, ...props }) {
  const { variant } = useTabsContext();
  
  const variants = {
    line: 'border-b border-gray-200 dark:border-gray-800',
    enclosed: 'bg-gray-100 dark:bg-gray-800 p-1 rounded-lg',
    soft: 'bg-transparent',
  };

  return (
    <div 
      role="tablist" 
      className={cn('flex gap-1', variants[variant], className)} 
      {...props}
    >
      {children}
    </div>
  );
}

export function TabTrigger({ 
  value, 
  children, 
  disabled = false, 
  className = '', 
  ...props 
}) {
  const { activeValue, onChange, variant } = useTabsContext();
  const isActive = activeValue === value;

  const variants = {
    line: isActive 
      ? 'border-primary text-primary' 
      : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300',
    enclosed: isActive
      ? 'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-sm'
      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white',
    soft: isActive
      ? 'bg-primary/10 text-primary dark:bg-primary/20'
      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800',
  };

  return (
    <button
      role="tab"
      aria-selected={isActive}
      aria-controls={`tabpanel-${value}`}
      id={`tab-${value}`}
      onClick={() => !disabled && onChange(value)}
      disabled={disabled}
      className={cn(
        'px-4 py-2 text-sm font-medium rounded-t-lg transition-colors duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function TabContent({ value, children, className = '', ...props }) {
  const { activeValue } = useTabsContext();
  const isActive = activeValue === value;

  if (!isActive) return null;

  return (
    <div
      role="tabpanel"
      id={`tabpanel-${value}`}
      aria-labelledby={`tab-${value}`}
      className={cn('animate-fade-in', className)}
      {...props}
    >
      {children}
    </div>
  );
}
