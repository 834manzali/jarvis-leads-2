import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { 
  Wallet, 
  Plus, 
  CreditCard,
  TrendingUp,
  ArrowUpRight,
  ArrowDownLeft,
  Check,
  X,
  Clock,
  Gift,
  Menu
} from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { MobileTabNavigation } from '../components/MobileTabNavigation';
import { JarvisLeadsLogo } from '../components/JarvisLeadsLogo';
import { TopUpBalanceModal } from '../components/TopUpBalanceModal';
import { MobileMenu } from '../components/MobileMenu';

interface Transaction {
  id: string;
  type: 'topup' | 'spend' | 'bonus';
  amount: number;
  bonusLeads?: number;
  description: string;
  status: 'success' | 'pending' | 'failed';
  date: Date;
}

// Mock data
const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'topup',
    amount: 15000,
    bonusLeads: 75,
    description: 'Пополнение баланса',
    status: 'success',
    date: new Date('2025-01-15T14:30:00')
  },
  {
    id: '2',
    type: 'spend',
    amount: -2340,
    description: 'Лиды проекта "Кловер"',
    status: 'success',
    date: new Date('2025-01-15T12:15:00')
  },
  {
    id: '3',
    type: 'bonus',
    amount: 0,
    bonusLeads: 25,
    description: 'Бонус за пополнение',
    status: 'success',
    date: new Date('2025-01-14T16:45:00')
  },
  {
    id: '4',
    type: 'topup',
    amount: 8000,
    bonusLeads: 30,
    description: 'Пополнение баланса',
    status: 'pending',
    date: new Date('2025-01-14T10:20:00')
  },
  {
    id: '5',
    type: 'spend',
    amount: -1890,
    description: 'Лиды проекта "IT Стартапы"',
    status: 'success',
    date: new Date('2025-01-13T09:30:00')
  }
];

export function WalletScreen() {
  const { setCurrentScreen } = useAppStore();
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [currentBalance, setCurrentBalance] = useState(47650);
  const [currentLeads, setCurrentLeads] = useState(284);
  const [isTopUpModalOpen, setIsTopUpModalOpen] = useState(false);

  const getTransactionIcon = (type: Transaction['type'], status: Transaction['status']) => {
    if (status === 'pending') return <Clock className="w-4 h-4" />;
    if (status === 'failed') return <X className="w-4 h-4" />;
    
    switch (type) {
      case 'topup':
        return <ArrowDownLeft className="w-4 h-4 text-green-600" />;
      case 'spend':
        return <ArrowUpRight className="w-4 h-4 text-red-600" />;
      case 'bonus':
        return <Gift className="w-4 h-4 text-gray-400" />;
      default:
        return <Check className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: Transaction['status']) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'failed':
        return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getStatusText = (status: Transaction['status']) => {
    switch (status) {
      case 'success':
        return 'Успешно';
      case 'pending':
        return 'В обработке';
      case 'failed':
        return 'Ошибка';
      default:
        return status;
    }
  };

  const formatDateTime = (date: Date) => {
    return date.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleTopUp = async (amount: number, paymentMethod: string) => {
    // Mock top-up functionality
    const bonusLeads = Math.floor(amount * 0.01); // 1% bonus
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      type: 'topup',
      amount: amount,
      bonusLeads: bonusLeads,
      description: 'Пополнение баланса',
      status: 'success',
      date: new Date()
    };
    
    setTransactions(prev => [newTransaction, ...prev]);
    setCurrentBalance(prev => prev + amount);
    setCurrentLeads(prev => prev + Math.floor(amount / 10) + bonusLeads);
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
                className="text-[#ff6b35] font-medium border-b-2 border-[#ff6b35] pb-1 transition-colors"
              >
                Кошелек
              </button>
              <button 
                onClick={() => setCurrentScreen('partners')}
                className="text-muted-foreground hover:text-[#ff6b35] transition-colors"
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
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-1 sm:mb-2">Кошелек</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Управляйте балансом и отслеживайте транзакции</p>
        </div>

        {/* Balance Summary Card */}
        <Card className="bg-gradient-to-r from-[#ff6b35] to-[#ff8c42] text-white mb-6 sm:mb-8 border-0 shadow-lg">
          <CardContent className="p-4 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0 mb-4 sm:mb-6">
              <div className="flex items-center gap-3">
                <Wallet className="w-6 h-6 sm:w-8 sm:h-8 flex-shrink-0" />
                <div>
                  <p className="text-orange-100 text-sm">Текущий баланс</p>
                  <p className="text-2xl sm:text-3xl font-bold">{currentBalance.toLocaleString('ru-RU')} ₽</p>
                </div>
              </div>
              
              <div className="text-left sm:text-right">
                <p className="text-orange-100 text-sm">Лиды в запасе</p>
                <p className="text-xl sm:text-2xl font-bold">{currentLeads}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 sm:p-4 flex-1">
                <div className="flex items-center gap-2 text-orange-100 mb-2">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-xs sm:text-sm">Мин. 5000₽ +50 лидов бонус</span>
                </div>
                <p className="text-xs text-orange-200">
                  При пополнении от 5000₽ вы получаете дополнительные лиды
                </p>
              </div>

              <Button 
                className="bg-white text-[#ff6b35] hover:bg-orange-50 font-medium gap-2 whitespace-nowrap"
                onClick={() => setIsTopUpModalOpen(true)}
              >
                <Plus className="w-4 h-4" />
                Пополнить баланс
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Transaction History */}
        <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-border/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              История операций
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {transactions.length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CreditCard className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-muted-foreground">Транзакции не найдены</p>
                </div>
              ) : (
                <>
                  {/* Desktop Header */}
                  <div className="hidden md:grid md:grid-cols-5 gap-4 px-4 py-2 bg-gray-50 dark:bg-gray-800/50 rounded-lg text-sm font-medium text-muted-foreground">
                    <div>Дата и время</div>
                    <div>Описание</div>
                    <div>Сумма ₽</div>
                    <div>Бонусные лиды</div>
                    <div>Статус</div>
                  </div>

                  {/* Transaction Items */}
                  {transactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="bg-white dark:bg-gray-800/50 rounded-lg border border-border/20 hover:border-border/40 transition-colors"
                    >
                      {/* Desktop View */}
                      <div className="hidden md:grid md:grid-cols-5 gap-4 px-4 py-4 items-center">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                            {getTransactionIcon(transaction.type, transaction.status)}
                          </div>
                          <span className="text-sm text-muted-foreground">
                            {formatDateTime(transaction.date)}
                          </span>
                        </div>
                        
                        <div>
                          <p className="font-medium text-foreground">{transaction.description}</p>
                        </div>
                        
                        <div>
                          <p className={`font-medium ${
                            transaction.amount > 0 
                              ? 'text-green-600' 
                              : transaction.amount < 0 
                                ? 'text-red-600' 
                                : 'text-muted-foreground'
                          }`}>
                            {transaction.amount !== 0 
                              ? `${transaction.amount > 0 ? '+' : ''}${transaction.amount.toLocaleString('ru-RU')} ₽`
                              : '—'
                            }
                          </p>
                        </div>
                        
                        <div>
                          {transaction.bonusLeads ? (
                            <p className="text-purple-600 font-medium">
                              +{transaction.bonusLeads}
                            </p>
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </div>
                        
                        <div>
                          <Badge className={`text-xs ${getStatusColor(transaction.status)}`}>
                            {getStatusText(transaction.status)}
                          </Badge>
                        </div>
                      </div>

                      {/* Mobile View */}
                      <div className="md:hidden p-3 space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2 min-w-0 flex-1">
                            <div className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center flex-shrink-0">
                              {getTransactionIcon(transaction.type, transaction.status)}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-medium text-foreground text-sm truncate">{transaction.description}</p>
                              <p className="text-xs text-muted-foreground">
                                {formatDateTime(transaction.date)}
                              </p>
                            </div>
                          </div>
                          <Badge className={`text-xs whitespace-nowrap ${getStatusColor(transaction.status)}`}>
                            {getStatusText(transaction.status)}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-4">
                            {transaction.amount !== 0 && (
                              <div>
                                <p className={`font-medium ${
                                  transaction.amount > 0 
                                    ? 'text-green-600' 
                                    : 'text-red-600'
                                }`}>
                                  {transaction.amount > 0 ? '+' : ''}{transaction.amount.toLocaleString('ru-RU')} ₽
                                </p>
                              </div>
                            )}
                            
                            {transaction.bonusLeads && (
                              <div>
                                <p className="text-[#ff6b35] font-medium text-xs">
                                  +{transaction.bonusLeads} лидов
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
      
      <MobileTabNavigation />
      
      <TopUpBalanceModal
        isOpen={isTopUpModalOpen}
        onClose={() => setIsTopUpModalOpen(false)}
        onSubmit={handleTopUp}
      />
    </div>
  );
}