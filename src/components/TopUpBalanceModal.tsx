import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { CreditCard, Wallet, Gift, Check } from 'lucide-react';

interface TopUpBalanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (amount: number, paymentMethod: string) => void;
}

const presetAmounts = [
  { amount: 5000, bonus: 50, popular: false },
  { amount: 10000, bonus: 120, popular: true },
  { amount: 25000, bonus: 350, popular: false },
  { amount: 50000, bonus: 800, popular: false },
];

export function TopUpBalanceModal({ isOpen, onClose, onSubmit }: TopUpBalanceModalProps) {
  const [selectedAmount, setSelectedAmount] = useState<number>(10000);
  const [customAmount, setCustomAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getBonusLeads = (amount: number) => {
    if (amount >= 50000) return Math.floor(amount * 0.016); // 1.6%
    if (amount >= 25000) return Math.floor(amount * 0.014); // 1.4%
    if (amount >= 10000) return Math.floor(amount * 0.012); // 1.2%
    if (amount >= 5000) return Math.floor(amount * 0.01); // 1%
    return 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const amount = customAmount ? parseFloat(customAmount) : selectedAmount;
      await onSubmit(amount, paymentMethod);
      onClose();
      setCustomAmount('');
    } catch (error) {
      console.error('Error topping up balance:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const finalAmount = customAmount ? parseFloat(customAmount) || 0 : selectedAmount;
  const bonusLeads = getBonusLeads(finalAmount);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-3 sm:mx-auto max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg">
            <Wallet className="w-5 h-5 text-[#ff6b35]" />
            Пополнить баланс
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          {/* Preset Amounts */}
          <div>
            <Label className="text-sm font-medium mb-2 block">Выберите сумму</Label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
              {presetAmounts.map((preset) => (
                <Card 
                  key={preset.amount}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedAmount === preset.amount && !customAmount
                      ? 'ring-2 ring-[#ff6b35] bg-orange-50 dark:bg-orange-950/20' 
                      : 'hover:shadow-sm'
                  }`}
                  onClick={() => {
                    setSelectedAmount(preset.amount);
                    setCustomAmount('');
                  }}
                >
                  <CardContent className="p-3 sm:p-4">
                    <div className="flex items-center justify-between mb-1 sm:mb-2">
                      <span className="font-medium text-sm sm:text-base">{preset.amount.toLocaleString('ru-RU')} ₽</span>
                      {preset.popular && (
                        <Badge className="bg-[#ff6b35] text-white text-xs">
                          Популярно
                        </Badge>
                      )}
                    </div>
                    {preset.bonus > 0 && (
                      <div className="flex items-center justify-center gap-1 text-green-600 text-xs">
                        <Gift className="w-3 h-3" />
                        +{preset.bonus} лидов
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Custom Amount */}
          <div>
            <Label htmlFor="customAmount">Или введите свою сумму</Label>
            <Input
              id="customAmount"
              type="number"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              placeholder="Введите сумму"
              min="1000"
              step="100"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Минимальная сумма: 1 000 ₽
            </p>
          </div>

          {/* Bonus Info */}
          {finalAmount >= 5000 && (
            <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Gift className="w-4 h-4 text-green-600" />
                  <span className="font-medium text-green-700 dark:text-green-300">
                    Бонусные лиды
                  </span>
                </div>
                <p className="text-sm text-green-600 dark:text-green-400">
                  Вы получите <strong>+{bonusLeads} лидов</strong> в подарок!
                </p>
              </CardContent>
            </Card>
          )}

          {/* Payment Method */}
          <div>
            <Label className="text-sm font-medium mb-3 block">Способ оплаты</Label>
            <div className="space-y-2">
              <Card 
                className={`cursor-pointer transition-all ${
                  paymentMethod === 'card' 
                    ? 'ring-2 ring-[#ff6b35] bg-orange-50 dark:bg-orange-950/20' 
                    : 'hover:shadow-sm'
                }`}
                onClick={() => setPaymentMethod('card')}
              >
                <CardContent className="p-3 flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="font-medium">Банковская карта</p>
                    <p className="text-xs text-muted-foreground">Visa, MasterCard, МИР</p>
                  </div>
                  {paymentMethod === 'card' && (
                    <Check className="w-5 h-5 text-[#ff6b35]" />
                  )}
                </CardContent>
              </Card>
              
              <Card 
                className={`cursor-pointer transition-all ${
                  paymentMethod === 'wallet' 
                    ? 'ring-2 ring-[#ff6b35] bg-orange-50 dark:bg-orange-950/20' 
                    : 'hover:shadow-sm'
                }`}
                onClick={() => setPaymentMethod('wallet')}
              >
                <CardContent className="p-3 flex items-center gap-3">
                  <Wallet className="w-5 h-5 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="font-medium">Электронный кошелек</p>
                    <p className="text-xs text-muted-foreground">ЮMoney, QIWI, WebMoney</p>
                  </div>
                  {paymentMethod === 'wallet' && (
                    <Check className="w-5 h-5 text-[#ff6b35]" />
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Summary */}
          <Card className="bg-gray-50 dark:bg-gray-800/50">
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>К пополнению:</span>
                  <span className="font-medium">{finalAmount.toLocaleString('ru-RU')} ₽</span>
                </div>
                {bonusLeads > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Бонусные лиды:</span>
                    <span className="font-medium">+{bonusLeads}</span>
                  </div>
                )}
                <div className="border-t pt-2 flex justify-between font-medium">
                  <span>Всего лидов:</span>
                  <span>{Math.floor(finalAmount / 10) + bonusLeads}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Отмена
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || finalAmount < 1000}
              className="flex-1 bg-[#ff6b35] hover:bg-[#ff5722] text-white"
            >
              {isSubmitting ? 'Обработка...' : `Пополнить ${finalAmount.toLocaleString('ru-RU')} ₽`}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}