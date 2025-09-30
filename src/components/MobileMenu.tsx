import { useState } from 'react';
import { Button } from './ui/button';
import { Menu, Home, Wallet, Users, LogOut, X } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { JarvisLeadsLogo } from './JarvisLeadsLogo';

export function MobileMenu() {
  const { setCurrentScreen, auth } = useAppStore();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'projects', label: 'Проекты', icon: Home },
    { id: 'wallet', label: 'Кошелек', icon: Wallet },
    { id: 'partners', label: 'Партнеры', icon: Users },
  ];

  const handleNavigation = (screen: string) => {
    setCurrentScreen(screen as any);
    setIsOpen(false);
  };

  return (
    <>
      <Button 
        variant="ghost" 
        size="sm" 
        className="h-8 w-8 p-0"
        onClick={() => setIsOpen(true)}
      >
        <Menu className="w-4 h-4" />
      </Button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setIsOpen(false)}>
          <div 
            className="fixed right-0 top-0 h-full w-80 bg-white dark:bg-gray-900 shadow-xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <JarvisLeadsLogo size="md" />
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-8 w-8 p-0"
                onClick={() => setIsOpen(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="space-y-4">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.id}
                    variant="ghost"
                    className="w-full justify-start gap-3 h-12"
                    onClick={() => handleNavigation(item.id)}
                  >
                    <Icon className="w-5 h-5" />
                    {item.label}
                  </Button>
                );
              })}
              
              <div className="pt-6 border-t">
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 h-12 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                  onClick={() => auth.logout?.()}
                >
                  <LogOut className="w-5 h-5" />
                  Выйти
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}