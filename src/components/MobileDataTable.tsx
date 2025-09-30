import { ReactNode } from 'react';
import { Card, CardContent } from './ui/card';

interface MobileDataTableProps {
  data: any[];
  columns: {
    key: string;
    label: string;
    render?: (value: any, item: any) => ReactNode;
    className?: string;
  }[];
  emptyState?: ReactNode;
  keyExtractor: (item: any) => string;
}

export function MobileDataTable({ 
  data, 
  columns, 
  emptyState, 
  keyExtractor 
}: MobileDataTableProps) {
  if (data.length === 0 && emptyState) {
    return <>{emptyState}</>;
  }

  return (
    <div className="space-y-3">
      {/* Desktop Header - Hidden on mobile */}
      <Card className="hidden lg:block bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-border/20">
        <CardContent className="p-4">
          <div className={`grid grid-cols-${columns.length} gap-4 text-sm font-medium text-muted-foreground`}>
            {columns.map((column) => (
              <div key={column.key} className={column.className}>
                {column.label}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Data Items */}
      {data.map((item) => (
        <Card 
          key={keyExtractor(item)}
          className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-border/20 hover:border-border/40 transition-colors"
        >
          <CardContent className="p-3 sm:p-4">
            {/* Desktop View */}
            <div className={`hidden lg:grid lg:grid-cols-${columns.length} gap-4 items-center`}>
              {columns.map((column) => (
                <div key={column.key} className={column.className}>
                  {column.render 
                    ? column.render(item[column.key], item)
                    : item[column.key]
                  }
                </div>
              ))}
            </div>

            {/* Mobile View */}
            <div className="lg:hidden space-y-3">
              {columns.map((column, index) => {
                const value = column.render 
                  ? column.render(item[column.key], item)
                  : item[column.key];
                
                if (!value || value === '—') return null;

                return (
                  <div key={column.key} className={`flex ${index === 0 ? 'items-start' : 'items-center'} justify-between gap-3`}>
                    <span className="text-sm text-muted-foreground font-medium min-w-0 flex-shrink-0">
                      {column.label}:
                    </span>
                    <div className="text-sm text-foreground text-right">
                      {value}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}