import { ReactNode } from 'react';
import { Button } from './ui/button';
import { LucideIcon } from 'lucide-react';

interface ActionButton {
  label: string;
  icon?: LucideIcon;
  onClick: () => void;
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  className?: string;
  disabled?: boolean;
}

interface MobileActionButtonsProps {
  actions: ActionButton[];
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

export function MobileActionButtons({ 
  actions, 
  orientation = 'horizontal',
  className = '' 
}: MobileActionButtonsProps) {
  const containerClasses = orientation === 'horizontal' 
    ? 'flex flex-wrap gap-2'
    : 'flex flex-col gap-2';

  return (
    <div className={`${containerClasses} ${className}`}>
      {actions.map((action, index) => {
        const Icon = action.icon;
        
        return (
          <Button
            key={index}
            variant={action.variant || 'default'}
            onClick={action.onClick}
            disabled={action.disabled}
            className={`
              gap-2 h-9 sm:h-10 text-xs sm:text-sm px-3 sm:px-4
              transition-all duration-200 active:scale-95
              ${orientation === 'horizontal' ? 'flex-1 min-w-0' : 'w-full'}
              ${action.className || ''}
            `}
          >
            {Icon && <Icon className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />}
            <span className="truncate">{action.label}</span>
          </Button>
        );
      })}
    </div>
  );
}