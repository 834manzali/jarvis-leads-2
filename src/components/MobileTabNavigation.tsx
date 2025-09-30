import { Target, Wallet, Users } from 'lucide-react';
import { useAppStore } from '../store/appStore';

export function MobileTabNavigation() {
  const { currentScreen, setCurrentScreen } = useAppStore();

  const tabs = [
    { id: 'projects', label: 'Проекты', icon: Target },
    { id: 'wallet', label: 'Кошелек', icon: Wallet },
    { id: 'partners', label: 'Партнеры', icon: Users },
  ];

  if (!['projects', 'wallet', 'partners'].includes(currentScreen)) {
    return null;
  }

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/98 dark:bg-gray-900/98 backdrop-blur-md border-t border-border/30 pb-safe-bottom shadow-lg z-40">
      <div className="flex items-center justify-around px-2 py-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentScreen === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentScreen(tab.id as any)}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200 active:scale-95 ${
                isActive
                  ? 'text-[#ff6b35] bg-orange-50 dark:bg-orange-950/30'
                  : 'text-muted-foreground hover:text-[#ff6b35] hover:bg-gray-50 dark:hover:bg-gray-800/50'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-[#ff6b35]' : ''}`} />
              <span className={`text-xs leading-tight ${isActive ? 'font-medium text-[#ff6b35]' : ''}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}