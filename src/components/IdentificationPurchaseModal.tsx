import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Coins } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { useHaptic } from '../services/hapticService';
import { useAudio } from '../services/audioService';

interface IdentificationPurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTokens: number;
}

// Pricing structure with volume discounts
const pricingTiers = [
  { min: 1, max: 999, pricePerUnit: 30, color: 'text-red-500' },
  { min: 1000, max: 4999, pricePerUnit: 25, color: 'text-orange-500' },
  { min: 5000, max: 9999, pricePerUnit: 20, color: 'text-yellow-500' },
  { min: 10000, max: 49999, pricePerUnit: 15, color: 'text-green-500' },
  { min: 50000, max: Infinity, pricePerUnit: 10, color: 'text-blue-500' }
];

const predefinedAmounts = [30000, 50000, 100000, 250000, 500000];

export function IdentificationPurchaseModal({ 
  isOpen, 
  onClose, 
  currentTokens 
}: IdentificationPurchaseModalProps) {
  const { buttonPress } = useHaptic();
  const { playSound } = useAudio();

  const [quantity, setQuantity] = useState([30000]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const currentQuantity = quantity[0];

  // Find current pricing tier
  const currentTier = pricingTiers.find(
    tier => currentQuantity >= tier.min && currentQuantity <= tier.max
  ) || pricingTiers[0];

  const totalCost = currentQuantity * currentTier.pricePerUnit;
  const savings = currentQuantity * (pricingTiers[0].pricePerUnit - currentTier.pricePerUnit);
  const canAfford = currentTokens >= totalCost;

  const handlePurchase = async () => {
    if (!canAfford) return;

    setIsProcessing(true);
    
    // Simulate purchase processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    setIsSuccess(true);
    
    // Success animation with pulse effect
    playSound('success');
    buttonPress();
    
    // Close modal after success animation
    setTimeout(() => {
      setIsSuccess(false);
      setQuantity([30000]);
      onClose();
    }, 2000);
  };

  const handleClose = () => {
    if (isProcessing || isSuccess) return;
    setQuantity([30000]);
    onClose();
  };

  const handlePredefinedAmount = (amount: number) => {
    setQuantity([amount]);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-lg font-semibold">Купить идентификации</DialogTitle>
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
                <p className="font-medium text-foreground">Покупка успешна!</p>
                <p className="text-sm text-muted-foreground">
                  {currentQuantity.toLocaleString('ru-RU')} идентификаций добавлено
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {/* Header with coins illustration */}
              <div className="flex items-center justify-center py-4">
                <div className="relative">
                  <div className="flex items-center space-x-2">
                    <motion.div
                      animate={{ rotateY: [0, 360] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center"
                    >
                      <Coins className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </motion.div>
                    <motion.div
                      animate={{ rotateY: [180, 540] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 0.3 }}
                      className="w-10 h-10 bg-blue-200 dark:bg-blue-800/30 rounded-full flex items-center justify-center"
                    >
                      <Coins className="w-5 h-5 text-blue-500 dark:text-blue-300" />
                    </motion.div>
                    <motion.div
                      animate={{ rotateY: [90, 450] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 0.6 }}
                      className="w-8 h-8 bg-blue-300 dark:bg-blue-700/30 rounded-full flex items-center justify-center"
                    >
                      <Coins className="w-4 h-4 text-blue-400 dark:text-blue-200" />
                    </motion.div>
                  </div>
                </div>
              </div>

              <div className="text-sm text-muted-foreground text-center">
                Чем больше вы купите идентификаций, тем больше скидка
              </div>

              {/* Predefined amounts */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Кол-во идентификаций
                </label>
                <Select onValueChange={(value) => handlePredefinedAmount(parseInt(value))}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder={currentQuantity.toLocaleString('ru-RU')} />
                  </SelectTrigger>
                  <SelectContent>
                    {predefinedAmounts.map((amount) => (
                      <SelectItem key={amount} value={amount.toString()}>
                        {amount.toLocaleString('ru-RU')}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Quantity Slider */}
              <div className="space-y-4">
                <div className="px-2">
                  <Slider
                    value={quantity}
                    onValueChange={setQuantity}
                    min={1000}
                    max={500000}
                    step={1000}
                    className="w-full"
                  />
                </div>
                
                {/* Price indicator */}
                <div className="text-center">
                  <div className="text-sm text-muted-foreground">
                    Цена за 1 идентификацию
                  </div>
                  <div className={`text-lg font-semibold ${currentTier.color}`}>
                    1 токен = {currentTier.pricePerUnit} токен.
                  </div>
                </div>
              </div>

              {/* Pricing summary */}
              <div className="bg-muted/30 rounded-lg p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Итого</span>
                  <span className="font-semibold text-foreground">
                    {totalCost.toLocaleString('ru-RU')} токен.
                  </span>
                </div>
                
                {savings > 0 && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-green-600 dark:text-green-400">Выгода</span>
                    <span className="font-semibold text-green-600 dark:text-green-400">
                      {savings.toLocaleString('ru-RU')} токен.
                    </span>
                  </div>
                )}
              </div>

              {/* Balance check */}
              <div className="text-sm text-muted-foreground text-center">
                Баланс: {currentTokens.toLocaleString('ru-RU')} токен.
                {!canAfford && (
                  <div className="text-red-500 mt-1">
                    Недостаточно токенов для покупки
                  </div>
                )}
              </div>

              {/* Action Button */}
              <Button
                onClick={handlePurchase}
                disabled={isProcessing || !canAfford}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              >
                {isProcessing ? 'Приобретаем...' : 'Приобрести'}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}