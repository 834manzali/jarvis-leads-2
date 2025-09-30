import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { 
  Users, 
  Copy, 
  Percent, 
  Clock, 
  Infinity,
  DollarSign,
  TrendingUp,
  Building,
  CheckCircle,
  Gift,
  FileText,
  Menu
} from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { MobileTabNavigation } from '../components/MobileTabNavigation';
import { JarvisLeadsLogo } from '../components/JarvisLeadsLogo';
import { ReferralLinkCard } from '../components/ReferralLinkCard';
import { MobileMenu } from '../components/MobileMenu';

export function PartnersScreen() {
  const { setCurrentScreen } = useAppStore();
  const [referralLink] = useState('https://jarvis-leads.com/ref/user123456');
  const [copySuccess, setCopySuccess] = useState(false);

  // Mock partner stats
  const stats = {
    totalLeads: 847,
    earnings: 127350,
    invitedCompanies: 23,
    commissionRate: 15,
    avgConversion: 24.5
  };

  const benefits = [
    {
      icon: <Percent className="w-6 h-6" />,
      title: 'Комиссия 15%',
      description: 'Получайте 15% с каждого пополнения ваших рефералов'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Отчёты в реальном времени',
      description: 'Отслеживайте доходы и статистику в режиме реального времени'
    },
    {
      icon: <Infinity className="w-6 h-6" />,
      title: 'Нет ограничений',
      description: 'Приглашайте неограниченное количество компаний'
    },
    {
      icon: <Gift className="w-6 h-6" />,
      title: 'Бонусы за активность',
      description: 'Дополнительные вознаграждения за активных рефералов'
    }
  ];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Ошибка копирования:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      {/* Header */}
      <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-border/20 sticky top-0 z-50 pt-safe-top">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Logo */}
            <JarvisLeadsLogo size="sm" className="flex-shrink-0" />

            {/* Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => setCurrentScreen('projects')}
                className="text-muted-foreground hover:text-[#ff6b35] transition-colors"
              >
                Проекты
              </button>
              <button 
                onClick={() => setCurrentScreen('wallet')}
                className="text-muted-foreground hover:text-[#ff6b35] transition-colors"
              >
                Кошелек
              </button>
              <button 
                onClick={() => setCurrentScreen('partners')}
                className="text-[#ff6b35] font-medium border-b-2 border-[#ff6b35] pb-1 transition-colors"
              >
                Партнеры
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <MobileMenu />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 pb-24 md:pb-8">
        {/* Page Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-1 sm:mb-2">Партнерская программа</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Зарабатывайте, приглашая новых клиентов</p>
        </div>

        {/* Partner Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200 dark:border-green-800">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-green-600 dark:text-green-400">Общие лиды</p>
                  <p className="text-xl sm:text-2xl font-bold text-green-700 dark:text-green-300">
                    {stats.totalLeads.toLocaleString('ru-RU')}
                  </p>
                </div>
                <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 dark:text-green-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 border-orange-200 dark:border-orange-800">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-[#ff6b35] dark:text-orange-400">Заработано</p>
                  <p className="text-xl sm:text-2xl font-bold text-[#ff5722] dark:text-orange-300">
                    {stats.earnings.toLocaleString('ru-RU')} ₽
                  </p>
                </div>
                <DollarSign className="w-6 h-6 sm:w-8 sm:h-8 text-[#ff6b35] dark:text-orange-400" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20 border-orange-200 dark:border-orange-800">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs sm:text-sm text-orange-600 dark:text-orange-400">Приглашено компаний</p>
                  <p className="text-xl sm:text-2xl font-bold text-orange-700 dark:text-orange-300">
                    {stats.invitedCompanies}
                  </p>
                </div>
                <Building className="w-6 h-6 sm:w-8 sm:h-8 text-orange-600 dark:text-orange-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Referral Link Card */}
        <ReferralLinkCard referralLink={referralLink} />

        {/* Benefits List */}
        <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-border/20 mb-6 sm:mb-8">
          <CardHeader>
            <CardTitle className="text-lg sm:text-xl">Преимущества программы</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <div className="text-[#ff6b35] dark:text-orange-400 text-sm sm:text-base">
                      {benefit.icon}
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-foreground mb-1 text-sm sm:text-base">{benefit.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Commission Info */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6">
          <Card className="bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/20 border-orange-200 dark:border-orange-800">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Percent className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-orange-700 dark:text-orange-300 text-sm sm:text-base">
                    Комиссионная схема
                  </h3>
                </div>
              </div>
              
              <div className="space-y-2 sm:space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm text-orange-600 dark:text-orange-400">Базовая ставка:</span>
                  <span className="font-semibold text-orange-700 dark:text-orange-300 text-sm sm:text-base">{stats.commissionRate}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm text-orange-600 dark:text-orange-400">Средняя конверсия:</span>
                  <span className="font-semibold text-orange-700 dark:text-orange-300 text-sm sm:text-base">{stats.avgConversion}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm text-orange-600 dark:text-orange-400">Минимальная выплата:</span>
                  <span className="font-semibold text-orange-700 dark:text-orange-300 text-sm sm:text-base">5 000 ₽</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-border/20">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600 dark:text-gray-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm sm:text-base">Документы</h3>
                </div>
              </div>
              
              <div className="space-y-2 sm:space-y-3">
                <Button variant="outline" className="w-full justify-start gap-2 h-9 sm:h-10 text-xs sm:text-sm">
                  <FileText className="w-3 h-3 sm:w-4 sm:h-4" />
                  Условия программы
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2 h-9 sm:h-10 text-xs sm:text-sm">
                  <FileText className="w-3 h-3 sm:w-4 sm:h-4" />
                  Договор партнера
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2 h-9 sm:h-10 text-xs sm:text-sm">
                  <FileText className="w-3 h-3 sm:w-4 sm:h-4" />
                  Отчет по выплатам
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <MobileTabNavigation />
    </div>
  );
}