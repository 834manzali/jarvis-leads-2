import { motion } from 'motion/react';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAppStore } from '../store/appStore';
import { AnimatedLogo } from '../components/AnimatedLogo';
import { ProfileButton } from '../components/ProfileButton';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { useTranslation } from '../services/localization';
import { useHaptic } from '../services/hapticService';
import { useAudio } from '../services/audioService';
import { LeadGenOnboarding } from '../components/LeadGenOnboarding';

export function LeadGenScreen() {
  const { navigateToScreen, settings, auth, isFirstLaunch } = useAppStore();
  const t = useTranslation(settings.language);
  const { buttonPress } = useHaptic();
  const { playSound } = useAudio();

  const [formData, setFormData] = useState({
    competitorUrl: '',
    email: 'user@example.com', // Pre-filled
    phone: '',
    businessSphere: '',
    leadCount: '100'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isCalculating, setIsCalculating] = useState(false);
  const [isOrdering, setIsOrdering] = useState(false);
  const [showWelcomePage, setShowWelcomePage] = useState(false);

  // Check if we should show LeadGen welcome page
  useEffect(() => {
    const hasSeenLeadGenWelcome = localStorage.getItem('jarvis-leadgen-welcome-seen');
    
    // Show LeadGen welcome only if:
    // 1. User hasn't seen LeadGen welcome before AND
    // 2. User is not currently in first launch (to avoid double onboarding)
    if (!hasSeenLeadGenWelcome && !isFirstLaunch) {
      setShowWelcomePage(true);
    }
  }, [isFirstLaunch]);

  const handleWelcomeComplete = () => {
    // Mark that user has seen the LeadGen welcome page
    localStorage.setItem('jarvis-leadgen-welcome-seen', 'true');
    setShowWelcomePage(false);
    buttonPress();
    playSound('success');
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.competitorUrl.trim()) {
      newErrors.competitorUrl = 'Обязательное поле';
    } else if (!formData.competitorUrl.includes('.')) {
      newErrors.competitorUrl = 'Введите корректную ссылку';
    }
    
    if (!formData.businessSphere) {
      newErrors.businessSphere = 'Выберите сферу бизнеса';
    }
    
    if (!formData.leadCount) {
      newErrors.leadCount = 'Выберите количество лидов';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCalculate = async () => {
    if (!validateForm()) return;
    setIsCalculating(true);
    
    // Simulate calculation
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsCalculating(false);
    
    // Show price result (mock)
    alert(`Стоимость: ${parseInt(formData.leadCount) * 25}₽`);
  };

  const handleOrder = async () => {
    if (!validateForm()) return;
    setIsOrdering(true);
    
    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsOrdering(false);
    
    // Navigate to balance screen or show success
    navigateToScreen('balance');
  };

  // Show LeadGen welcome onboarding if user hasn't seen it before
  if (showWelcomePage) {
    return (
      <LeadGenOnboarding 
        mode="full" 
        onComplete={handleWelcomeComplete}
      />
    );
  }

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
          {/* Form */}
          <div className="space-y-4">
            {/* Competitor URL */}
            <div className="space-y-2">
              <Label htmlFor="competitor-url">Ссылка на конкурента</Label>
              <Input
                id="competitor-url"
                type="url"
                placeholder="https://example.com"
                value={formData.competitorUrl}
                onChange={(e) => setFormData({ ...formData, competitorUrl: e.target.value })}
                className={`bg-input-background border-border ${errors.competitorUrl ? 'border-destructive' : ''}`}
              />
              {errors.competitorUrl && (
                <p className="text-destructive text-sm">{errors.competitorUrl}</p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                readOnly
                className="bg-muted/50 border-border cursor-not-allowed"
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone">Телефон (необязательно)</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+7 (999) 123-45-67"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="bg-input-background border-border"
              />
            </div>

            {/* Business Sphere */}
            <div className="space-y-2">
              <Label htmlFor="business-sphere">Сфера бизнеса</Label>
              <Select value={formData.businessSphere} onValueChange={(value) => setFormData({ ...formData, businessSphere: value })}>
                <SelectTrigger className={`bg-input-background border-border ${errors.businessSphere ? 'border-destructive' : ''}`}>
                  <SelectValue placeholder="Выберите сферу">
                    <SelectItem value="ecommerce">E-commerce</SelectItem>
                    <SelectItem value="saas">SaaS</SelectItem>
                    <SelectItem value="finance">Финансы</SelectItem>
                    <SelectItem value="education">Образование</SelectItem>
                    <SelectItem value="healthcare">Здравоохранение</SelectItem>
                    <SelectItem value="realestate">Недвижимость</SelectItem>
                    <SelectItem value="other">Другое</SelectItem>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ecommerce">E-commerce</SelectItem>
                  <SelectItem value="saas">SaaS</SelectItem>
                  <SelectItem value="finance">Финансы</SelectItem>
                  <SelectItem value="education">Образование</SelectItem>
                  <SelectItem value="healthcare">Здравоохранение</SelectItem>
                  <SelectItem value="realestate">Недвижимость</SelectItem>
                  <SelectItem value="other">Другое</SelectItem>
                </SelectContent>
              </Select>
              {errors.businessSphere && (
                <p className="text-destructive text-sm">{errors.businessSphere}</p>
              )}
            </div>

            {/* Lead Count */}
            <div className="space-y-3">
              <Label>Количество лидов</Label>
              <RadioGroup 
                value={formData.leadCount} 
                onValueChange={(value) => setFormData({ ...formData, leadCount: value })}
                className="flex flex-wrap gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="100" id="leads-100" />
                  <Label htmlFor="leads-100" className="cursor-pointer">100 лидов</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="500" id="leads-500" />
                  <Label htmlFor="leads-500" className="cursor-pointer">500 лидов</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="1000" id="leads-1000" />
                  <Label htmlFor="leads-1000" className="cursor-pointer">1000 лидов</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="custom" id="leads-custom" />
                  <Label htmlFor="leads-custom" className="cursor-pointer">Другое</Label>
                </div>
              </RadioGroup>
              {errors.leadCount && (
                <p className="text-destructive text-sm">{errors.leadCount}</p>
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="space-y-3 pt-4 pb-safe-bottom">
            <Button
              onClick={handleCalculate}
              disabled={isCalculating}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {isCalculating ? 'Рассчитываем...' : 'Рассчитать стоимость'}
            </Button>
            
            <Button
              onClick={handleOrder}
              disabled={isOrdering}
              variant="secondary"
              className="w-full"
            >
              {isOrdering ? 'Оформляем заказ...' : 'Заказать лиды'}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}