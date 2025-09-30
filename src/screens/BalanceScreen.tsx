import { motion } from 'motion/react';
import { ArrowLeft, Wallet, Users, Plus, ShoppingCart, TrendingUp, BarChart3 } from 'lucide-react';
import { useState } from 'react';
import { useAppStore } from '../store/appStore';
import { AnimatedLogo } from '../components/AnimatedLogo';
import { ProfileButton } from '../components/ProfileButton';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useTranslation } from '../services/localization';
import { useHaptic } from '../services/hapticService';
import { useAudio } from '../services/audioService';
import { BalanceTopUpModal } from '../components/BalanceTopUpModal';
import { IdentificationPurchaseModal } from '../components/IdentificationPurchaseModal';

export function BalanceScreen() {
  const { navigateToScreen, settings } = useAppStore();
  const t = useTranslation(settings.language);
  const { buttonPress } = useHaptic();
  const { playSound } = useAudio();

  const [isTopUpModalOpen, setIsTopUpModalOpen] = useState(false);
  const [isPurchaseModalOpen, setIsPurchaseModalOpen] = useState(false);

  // Mock balance data
  const balanceData = {
    tokens: 750000,
    identifications: 125000
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Header */}
      <motion.header 
        className="flex items-center justify-between px-4 py-2 pt-safe-top relative z-10"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Back button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            playSound('button_press');
            buttonPress();
            navigateToScreen('home');
          }}
          className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent/50 rounded-xl transition-all duration-200 mt-2"
        >
          <ArrowLeft size={18} />
        </Button>
        
        {/* Logo */}
        <div className="flex justify-center items-center h-12">
          <AnimatedLogo />
        </div>
        
        {/* Profile */}
        <div className="flex items-center mt-2">
          <ProfileButton />
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="px-4 pb-4 flex flex-col relative z-10 h-[calc(100vh-80px)]">
        <motion.div 
          className="flex-1 space-y-6 pt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Balance Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Tokens Balance */}
            <Card className="bg-card/30 backdrop-blur-sm border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2 text-base">
                  <Wallet size={18} className="text-[#ff6b35]" />
                  <span>Токены</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-1">
                  <p className="text-3xl font-bold text-foreground">
                    {balanceData.tokens.toLocaleString('ru-RU')}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Доступно для покупки идентификаций
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Identifications Balance */}
            <Card className="bg-card/30 backdrop-blur-sm border-border/50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2 text-base">
                  <Users size={18} className="text-blue-600 dark:text-blue-400" />
                  <span>Идентификации</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-1">
                  <p className="text-3xl font-bold text-foreground">
                    {balanceData.identifications.toLocaleString('ru-RU')}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Готовые к использованию
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button
              onClick={() => {
                playSound('button_press');
                buttonPress();
                setIsTopUpModalOpen(true);
              }}
              className="h-16 bg-[#ff6b35] hover:bg-[#ff6b35]/90 text-white flex items-center justify-center space-x-3"
            >
              <Plus size={20} />
              <div className="text-left">
                <div className="font-semibold">Пополнить кошелек</div>
                <div className="text-xs opacity-90">Добавить токены</div>
              </div>
            </Button>

            <Button
              onClick={() => {
                playSound('button_press');
                buttonPress();
                setIsPurchaseModalOpen(true);
              }}
              variant="outline"
              className="h-16 border-blue-200 dark:border-blue-800 hover:bg-blue-50 dark:hover:bg-blue-950/20 flex items-center justify-center space-x-3"
            >
              <ShoppingCart size={20} className="text-blue-600 dark:text-blue-400" />
              <div className="text-left">
                <div className="font-semibold">Купить идентификации</div>
                <div className="text-xs text-muted-foreground">За объем скидка</div>
              </div>
            </Button>
          </div>

          {/* Pricing Information */}
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2 text-base">
                <TrendingUp size={18} className="text-blue-600 dark:text-blue-400" />
                <span>Тарифы на идентификации</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">1-999 штук</span>
                  <Badge variant="secondary" className="bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400">
                    30 токен/шт
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">1,000-4,999 штук</span>
                  <Badge variant="secondary" className="bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400">
                    25 токен/шт
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">5,000-9,999 штук</span>
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400">
                    20 токен/шт
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">10,000+ штук</span>
                  <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                    15 токен/шт
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">50,000+ штук</span>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400">
                    10 токен/шт
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Statistics */}
          <Card className="bg-card/20 backdrop-blur-sm border-border/30">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-lg">
                <BarChart3 size={20} className="text-muted-foreground" />
                <span>Статистика за месяц</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-foreground">12,500</p>
                  <p className="text-sm text-muted-foreground">Идентификаций получено</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">87.3%</p>
                  <p className="text-sm text-muted-foreground">Точность данных</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-2xl font-bold text-foreground">18.4</p>
                  <p className="text-sm text-muted-foreground">Средняя цена за шт</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">230,000</p>
                  <p className="text-sm text-muted-foreground">Токенов потрачено</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="pb-safe-bottom" />
        </motion.div>
      </div>

      {/* Modals */}
      <BalanceTopUpModal
        isOpen={isTopUpModalOpen}
        onClose={() => setIsTopUpModalOpen(false)}
        currentBalance={balanceData.tokens}
      />

      <IdentificationPurchaseModal
        isOpen={isPurchaseModalOpen}
        onClose={() => setIsPurchaseModalOpen(false)}
        currentTokens={balanceData.tokens}
      />
    </div>
  );
}