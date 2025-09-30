import { ReactNode } from 'react';
import { Card, CardContent } from './ui/card';
import { LucideIcon } from 'lucide-react';

interface MobileStatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  iconColor?: string;
  valueColor?: string;
  className?: string;
  gradient?: boolean;
  children?: ReactNode;
}

export function MobileStatsCard({ 
  title, 
  value, 
  icon: Icon, 
  iconColor = 'text-blue-600',
  valueColor = 'text-foreground',
  className = '',
  gradient = false,
  children
}: MobileStatsCardProps) {
  return (
    <Card className={`bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-border/20 ${className}`}>
      <CardContent className="p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <div className="min-w-0 flex-1">
            <p className="text-xs sm:text-sm text-muted-foreground truncate">{title}</p>
            <p className={`text-xl sm:text-2xl font-bold ${valueColor}`}>
              {typeof value === 'number' ? value.toLocaleString('ru-RU') : value}
            </p>
            {children}
          </div>
          <Icon className={`w-6 h-6 sm:w-8 sm:h-8 flex-shrink-0 ${iconColor}`} />
        </div>
      </CardContent>
    </Card>
  );
}