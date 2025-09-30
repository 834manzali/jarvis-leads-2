import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Gift } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Checkbox } from './ui/checkbox';
import { useHaptic } from '../services/hapticService';
import { useAudio } from '../services/audioService';

interface BalanceTopUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentBalance: number;
}

export function BalanceTopUpModal({ isOpen, onClose, currentBalance }: BalanceTopUpModalProps) {
  const { buttonPress } = useHaptic();
  const { playSound } = useAudio();

  const [amount, setAmount] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const minAmount = 5000;

  const handleTopUp = async () => {
    const amountValue = parseInt(amount);
    if (!amountValue || amountValue < minAmount || !agreedToTerms) return;

    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    setIsSuccess(true);
    
    // Success animation with pulse effect
    playSound('success');
    buttonPress();
    
    // Close modal after success animation
    setTimeout(() => {
      setIsSuccess(false);
      setAmount('');
      setAgreedToTerms(false);
      onClose();
    }, 2000);
  };

  const handleClose = () => {
    if (isProcessing || isSuccess) return;
    setAmount('');
    setAgreedToTerms(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-lg font-semibold">Пополнить кошелек</DialogTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClose}
            disabled={isProcessing || isSuccess}
            className="h-6 w-6 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {isSuccess ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex flex-col items-center justify-center py-8 space-y-4"
            >
              <motion.div
                className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              >
                <Check size={32} className="text-green-600 dark:text-green-400" />
              </motion.div>
              <div className="text-center">
                <p className="font-medium text-foreground">Пополнение успешно!</p>
                <p className="text-sm text-muted-foreground">+50 контактов добавлено бесплатно</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <div className="text-sm text-muted-foreground">
                Минимальная сумма пополнения: {minAmount.toLocaleString('ru-RU')}₽
              </div>

              {/* Bonus Info */}
              <div className="flex items-center gap-2 p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg border border-orange-200 dark:border-orange-800">
                <Gift className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                <span className="text-sm text-orange-700 dark:text-orange-300">
                  +50 контактов за первое пополнение
                </span>
              </div>

              {/* Amount Input */}
              <div className="space-y-2">
                <Label htmlFor="amount" className="text-sm font-medium">
                  Сумма пополнения
                </Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder=""
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="bg-background border-border"
                  disabled={isProcessing}
                  min={minAmount}
                />
              </div>

              {/* Terms Agreement */}
              <div className="flex items-start space-x-2 py-2">
                <Checkbox
                  id="terms"
                  checked={agreedToTerms}
                  onCheckedChange={(checked) => setAgreedToTerms(!!checked)}
                  disabled={isProcessing}
                />
                <Label
                  htmlFor="terms"
                  className="text-sm text-muted-foreground leading-tight cursor-pointer"
                >
                  Согласен с условиями{' '}
                  <button className="text-orange-600 dark:text-orange-400 hover:underline">
                    оферты
                  </button>
                </Label>
              </div>

              {/* Support text */}
              <div className="text-xs text-muted-foreground">
                Если вам требуется счет для оплаты от юридического лица, 
                напишите нашему менеджеру в Telegram:{' '}
                <span className="text-orange-600 dark:text-orange-400">
                  t.me/aiup_support
                </span>
              </div>

              {/* Action Button */}
              <Button
                onClick={handleTopUp}
                disabled={isProcessing || !amount || parseInt(amount) < minAmount || !agreedToTerms}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white"
              >
                {isProcessing ? 'Пополняем...' : 'Пополнить'}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}