import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '../store/appStore';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Slider } from '../components/ui/slider';

import { 
  ShoppingBag,
  Wallet,
  UserPlus,
  HeadphonesIcon,
  Settings,
  LogOut,
  Download,
  Clock,
  CheckCircle,
  XCircle,
  Copy,
  CreditCard,
  Phone,
  Mail,
  MessageCircle,
  ExternalLink,
  Plus,
  RefreshCw,
  Sparkles,
  TrendingUp,
  Users,
  Target,
  Zap,
  Building,
  Globe,
  Database,
  FileText,
  Calculator,
  ArrowRight,
  ArrowLeft,
  X,
  Star,
  Shield,
  Headphones
} from 'lucide-react';

export function DashboardScreen() {
  const { logout } = useAppStore();
  const [userBalance] = useState(27300);

  // Функция для тестирования Telegram API
  const testTelegramAPI = async () => {
    try {
      console.log('🧪 Тестируем Telegram API из Dashboard...');
      
      const response = await fetch('/api/test-telegram-simple', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ test: true })
      });

      if (response.ok) {
        const result = await response.json();
        console.log('✅ Тест успешен:', result);
        alert('✅ Telegram API работает! Проверьте бота.');
      } else {
        const errorText = await response.text();
        console.error('❌ Ошибка теста:', errorText);
        alert('❌ Ошибка теста. Проверьте консоль.');
      }
    } catch (error) {
      console.error('❌ Критическая ошибка теста:', error);
      alert('❌ Критическая ошибка. Проверьте консоль.');
    }
  };
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Company info
    companyName: '',
    website: '',
    description: '',
    
    // Step 2: Business category
    businessCategory: '',
    
    // Step 3: Lead collection format (selected card)
    collectionFormat: '',
    
    // Step 4: Lead quantity
    leadQuantity: [100],
    
    // Step 5: Call center services
    useCallCenter: false,
    
    // Step 6: Contact details
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    contactTelegram: ''
  });

  const totalSteps = 7;

  // Business categories data
  const businessCategories = [
    'IT и технологии',
    'Ритейл и торговля',
    'Финансы и банки',
    'Медицина и фармацевтика',
    'Образование',
    'Недвижимость',
    'Автомобили',
    'Туризм и развлечения',
    'Красота и здоровье',
    'Спорт и фитнес',
    'Промышленность',
    'Строительство',
    'Консалтинг',
    'Юридические услуги',
    'Маркетинг и реклама',
    'Другое'
  ];

  // Lead collection formats
  const collectionFormats = [
    {
      id: 'website',
      title: 'Сбор с вашего сайта',
      description: 'Идентификация посетителей вашего сайта для получения контактных данных потенциальных клиентов',
      icon: Globe,
      efficiency: 'до 70%',
      color: 'blue'
    },
    {
      id: 'competitors',
      title: 'Сбор с сайтов конкурентов',
      description: 'Анализ и сбор контактов с сайтов конкурентов в вашей нише для расширения клиентской базы',
      icon: Target,
      efficiency: 'до 20%',
      color: 'green'
    },
    {
      id: 'phone',
      title: 'Сбор по телефонным номерам',
      description: 'Обогащение имеющейся базы телефонных номеров дополнительными контактными данными',
      icon: Phone,
      efficiency: 'до 20%',
      color: 'orange'
    },
    {
      id: 'niche',
      title: 'Готовые ниши',
      description: 'Доступ к предустановленным базам контактов по различным отраслям и категориям бизнеса',
      icon: Database,
      efficiency: 'до 90%',
      color: 'purple'
    }
  ];

  // Calculate price based on quantity with discounts
  const calculatePrice = (quantity: number) => {
    const basePrice = 249;
    const discounts = [
      { min: 0, discount: 0 },
      { min: 500, discount: 0.10 },
      { min: 1000, discount: 0.20 },
      { min: 2000, discount: 0.30 },
      { min: 3000, discount: 0.35 },
      { min: 4000, discount: 0.40 }
    ];
    
    const discount = discounts.reverse().find(d => quantity >= d.min)?.discount || 0;
    const finalPrice = Math.round(basePrice * (1 - discount));
    
    const freeLeads = Math.min(quantity, 50);
    const paidLeads = Math.max(0, quantity - 50);
    
    return {
      totalPrice: paidLeads * finalPrice,
      pricePerLead: finalPrice,
      freeLeads,
      paidLeads,
      discount: Math.round(discount * 100)
    };
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return 'Информация о компании';
      case 2: return 'Категория бизнеса';
      case 3: return 'Способ сбора лидов';
      case 4: return 'Количество лидов';
      case 5: return 'Услуги колл-центра';
      case 6: return 'Контактные данные';
      case 7: return 'Связь с менеджером';
      default: return '';
    }
  };

  const pricing = calculatePrice(formData.leadQuantity[0]);

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <div>
                <Label htmlFor="companyName">Название компании *</Label>
                <Input
                  id="companyName"
                  value={formData.companyName}
                  onChange={(e) => updateFormData('companyName', e.target.value)}
                  placeholder='ООО "Ваша компания"'
                  className="bg-gray-800/50 border-gray-600 text-white mt-2"
                />
              </div>
              
              <div>
                <Label htmlFor="website">Веб-сайт</Label>
                <Input
                  id="website"
                  value={formData.website}
                  onChange={(e) => updateFormData('website', e.target.value)}
                  placeholder="https://yourcompany.ru"
                  className="bg-gray-800/50 border-gray-600 text-white mt-2"
                />
              </div>
              
              <div>
                <Label htmlFor="description">Описание деятельности</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => updateFormData('description', e.target.value)}
                  placeholder="Краткое описание вашей деятельности..."
                  className="bg-gray-800/50 border-gray-600 text-white mt-2 min-h-[100px]"
                />
              </div>
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div>
              <Label>Выберите категорию вашего бизнеса *</Label>
              <Select value={formData.businessCategory} onValueChange={(value) => updateFormData('businessCategory', value)}>
                <SelectTrigger className="bg-gray-800/50 border-gray-600 text-white mt-2">
                  <SelectValue placeholder="Выберите категорию" />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-600">
                  {businessCategories.map((category) => (
                    <SelectItem key={category} value={category} className="text-white">
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div>
              <Label className="text-lg mb-4 block">Выберите способ сбора лидов *</Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {collectionFormats.map((format) => (
                  <motion.div
                    key={format.id}
                    className={`relative cursor-pointer rounded-2xl border-2 transition-all duration-300 ${
                      formData.collectionFormat === format.id
                        ? 'border-orange-500 bg-orange-500/10'
                        : 'border-gray-600 bg-gray-800/30 hover:border-gray-500'
                    }`}
                    onClick={() => updateFormData('collectionFormat', format.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Card className="bg-transparent border-0">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            format.color === 'blue' ? 'bg-blue-500/20' :
                            format.color === 'green' ? 'bg-green-500/20' :
                            format.color === 'orange' ? 'bg-orange-500/20' :
                            'bg-purple-500/20'
                          }`}>
                            <format.icon className={`w-6 h-6 ${
                              format.color === 'blue' ? 'text-blue-400' :
                              format.color === 'green' ? 'text-green-400' :
                              format.color === 'orange' ? 'text-orange-400' :
                              'text-purple-400'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-white mb-2">{format.title}</h3>
                            <p className="text-sm text-gray-400 mb-3">{format.description}</p>
                            <Badge className={`${
                              format.color === 'blue' ? 'bg-blue-500/20 text-blue-300' :
                              format.color === 'green' ? 'bg-green-500/20 text-green-300' :
                              format.color === 'orange' ? 'bg-orange-500/20 text-orange-300' :
                              'bg-purple-500/20 text-purple-300'
                            }`}>
                              Эффективность {format.efficiency}
                            </Badge>
                          </div>
                        </div>
                        {formData.collectionFormat === format.id && (
                          <motion.div 
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-4 right-4"
                          >
                            <CheckCircle className="w-6 h-6 text-orange-400" />
                          </motion.div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        );

      case 4:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div>
              <Label className="text-lg mb-4 block">Количество лидов *</Label>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-white">Количество: {formData.leadQuantity[0]}</span>
                    <Badge className="bg-green-500/20 text-green-300">
                      Первые 50 лидов бесплатно!
                    </Badge>
                  </div>
                  <Slider
                    value={formData.leadQuantity}
                    onValueChange={(value) => updateFormData('leadQuantity', value)}
                    max={2000}
                    min={50}
                    step={50}
                    className="slider"
                  />
                  <div className="flex justify-between text-sm text-gray-400 mt-2">
                    <span>50</span>
                    <span>2000+</span>
                  </div>
                </div>

                {/* Calculator */}
                <Card className="bg-gradient-to-br from-orange-900/20 to-orange-800/20 border border-orange-500/20">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Calculator className="w-5 h-5 text-orange-400" />
                      <h3 className="font-semibold text-white">Калькулятор стоимости</h3>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="text-center p-3 bg-gray-800/50 rounded-xl">
                        <p className="text-sm text-gray-400">Бесплатно</p>
                        <p className="text-xl font-bold text-green-400">{pricing.freeLeads}</p>
                      </div>
                      <div className="text-center p-3 bg-gray-800/50 rounded-xl">
                        <p className="text-sm text-gray-400">К оплате</p>
                        <p className="text-xl font-bold text-white">{pricing.paidLeads}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Цена за лид:</span>
                        <span className="text-white">{pricing.pricePerLead} ₽</span>
                      </div>
                      {pricing.discount > 0 && (
                        <div className="flex justify-between">
                          <span className="text-gray-400">Скидка:</span>
                          <span className="text-green-400">{pricing.discount}%</span>
                        </div>
                      )}
                      <div className="border-t border-gray-600 pt-2 flex justify-between">
                        <span className="font-semibold text-white">Итого:</span>
                        <span className="font-bold text-orange-400 text-xl">{pricing.totalPrice.toLocaleString('ru-RU')} ₽</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>
        );

      case 5:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {formData.leadQuantity[0] >= 100 ? (
              <div>
                <Label className="text-lg mb-4 block">Услуги колл-центра</Label>
                <div className="space-y-4">
                  <Card className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 border border-blue-500/20">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <Headphones className="w-8 h-8 text-blue-400" />
                        <div>
                          <h3 className="font-semibold text-white">Профессиональный обзвон лидов</h3>
                          <p className="text-sm text-gray-400">Квалифицированные операторы свяжутся с вашими лидами</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="text-center p-3 bg-gray-800/50 rounded-xl">
                          <p className="text-sm text-gray-400">Цена за звонок</p>
                          <p className="text-xl font-bold text-blue-400">249 ₽</p>
                        </div>
                        <div className="text-center p-3 bg-gray-800/50 rounded-xl">
                          <p className="text-sm text-gray-400">Успешность</p>
                          <p className="text-xl font-bold text-green-400">87%</p>
                        </div>
                        <div className="text-center p-3 bg-gray-800/50 rounded-xl">
                          <p className="text-sm text-gray-400">Попыток дозвона</p>
                          <p className="text-xl font-bold text-orange-400">3</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-white">Использовать колл-центр</span>
                        <Button
                          variant={formData.useCallCenter ? "default" : "outline"}
                          onClick={() => updateFormData('useCallCenter', !formData.useCallCenter)}
                          className={formData.useCallCenter ? 
                            "bg-blue-600 hover:bg-blue-700" : 
                            "border-gray-600 text-white hover:bg-gray-700"
                          }
                        >
                          {formData.useCallCenter ? 'Включено' : 'Выключено'}
                        </Button>
                      </div>

                      {formData.useCallCenter && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-4 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl"
                        >
                          <p className="text-sm text-blue-300">
                            Дополнительная стоимость: {(formData.leadQuantity[0] * 249).toLocaleString('ru-RU')} ₽
                          </p>
                        </motion.div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            ) : (
              <div>
                <Card className="bg-gray-800/30 border border-gray-600">
                  <CardContent className="p-6 text-center">
                    <Headphones className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="font-semibold text-white mb-2">Услуги колл-центра недоступны</h3>
                    <p className="text-gray-400">
                      Для использования услуг колл-центра необходимо заказать минимум 100 лидов
                    </p>
                  </CardContent>
                </Card>
              </div>
            )}
          </motion.div>
        );

      case 6:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div>
              <Label className="text-lg mb-4 block">Контактные данные *</Label>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="contactName">Контактное лицо *</Label>
                  <Input
                    id="contactName"
                    value={formData.contactName}
                    onChange={(e) => updateFormData('contactName', e.target.value)}
                    placeholder="Иван Иванов"
                    className="bg-gray-800/50 border-gray-600 text-white mt-2"
                  />
                </div>
                
                <div>
                  <Label htmlFor="contactPhone">Номер телефона *</Label>
                  <Input
                    id="contactPhone"
                    value={formData.contactPhone}
                    onChange={(e) => updateFormData('contactPhone', e.target.value)}
                    placeholder="+7 (999) 123-45-67"
                    className="bg-gray-800/50 border-gray-600 text-white mt-2"
                  />
                </div>
                
                <div>
                  <Label htmlFor="contactEmail">Email *</Label>
                  <Input
                    id="contactEmail"
                    type="email"
                    value={formData.contactEmail}
                    onChange={(e) => updateFormData('contactEmail', e.target.value)}
                    placeholder="example@company.ru"
                    className="bg-gray-800/50 border-gray-600 text-white mt-2"
                  />
                </div>
                
                <div>
                  <Label htmlFor="contactTelegram">Telegram (опционально)</Label>
                  <Input
                    id="contactTelegram"
                    value={formData.contactTelegram}
                    onChange={(e) => updateFormData('contactTelegram', e.target.value)}
                    placeholder="@username"
                    className="bg-gray-800/50 border-gray-600 text-white mt-2"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 7:
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div>
              <Label className="text-lg mb-4 block">Связь с менеджером</Label>
              <Card className="bg-gradient-to-br from-orange-900/20 to-orange-800/20 border border-orange-500/20">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-xl">МЕ</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-xl">Антон Залихов</h3>
                      <p className="text-orange-400">Директор по партнерскому направлению</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-blue-400" />
                      <a href="tel:+79014389395" className="text-white hover:text-blue-400 transition-colors">
                        +7 (901) 438-93-95
                      </a>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <MessageCircle className="w-5 h-5 text-green-400" />
                      <a href="https://t.me/man_zali" target="_blank" rel="noopener noreferrer" className="text-white hover:text-green-400 transition-colors">
                        t.me/man_zali
                      </a>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-orange-400" />
                      <a href="mailto:Jarvis.ai.ecosystem@gmail.com" className="text-white hover:text-orange-400 transition-colors">
                        Jarvis.ai.ecosystem@gmail.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-5 h-5 text-green-400" />
                      <span className="text-green-400 font-medium">Оплата по индивидуальному счету</span>
                    </div>
                    <p className="text-sm text-gray-300">
                      После подтверждения заказа мы выставим индивидуальный счет для оплаты
                    </p>
                  </div>
                  
                  <Button 
                    className="w-full mt-6 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-3"
                    onClick={() => setShowOnboarding(false)}
                  >
                    Подтвердить заказ
                  </Button>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative">


      {/* Holographic Grid Background */}
      <div className="fixed inset-0 z-0">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(249, 115, 22, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(249, 115, 22, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '30px 30px'
          }}
        />
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Step-by-Step Modal System */}
      <AnimatePresence>
        {showOnboarding && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-4xl bg-gray-900/95 backdrop-blur-xl border border-gray-700 rounded-3xl shadow-2xl relative overflow-hidden"
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-gray-700 bg-gray-800/50">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-white">{getStepTitle()}</h2>
                    <p className="text-sm text-gray-400">Шаг {currentStep} из {totalSteps}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowOnboarding(false)}
                    className="text-gray-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
                
                {/* Progress Bar */}
                <div className="mt-4">
                  <Progress value={(currentStep / totalSteps) * 100} className="h-2" />
                </div>
              </div>

              {/* Content */}
              <div className="px-6 py-8 max-h-[70vh] overflow-y-auto">
                <AnimatePresence mode="wait">
                  {renderStep()}
                </AnimatePresence>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-gray-700 bg-gray-800/50">
                <div className="flex items-center justify-between">
                  <Button
                    variant="outline"
                    onClick={prevStep}
                    disabled={currentStep === 1}
                    className="border-gray-600 text-white hover:bg-gray-700"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Назад
                  </Button>
                  
                  <div className="flex items-center gap-4">
                    {/* Permanent Contact Button */}
                    <Button
                      variant="outline"
                      className="border-orange-500/50 text-orange-400 hover:bg-orange-500/10"
                      onClick={() => window.open('tel:+79014389395', '_self')}
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Связаться
                    </Button>
                    
                    <Button
                      onClick={nextStep}
                      disabled={currentStep === totalSteps}
                      className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
                    >
                      {currentStep === totalSteps ? 'Завершить' : 'Далее'}
                      {currentStep !== totalSteps && <ArrowRight className="w-4 h-4 ml-2" />}
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden Dashboard (shown when onboarding is complete) */}
      {!showOnboarding && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative z-10"
        >
          <div className="p-8 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", duration: 0.6 }}
            >
              <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-white mb-2">Заказ успешно создан!</h1>
              <p className="text-gray-400 mb-6">Мы свяжемся с вам�� в ближайшее время для уточнения деталей</p>
              
              <div className="flex gap-4 justify-center">
                <Button
                  onClick={() => setShowOnboarding(true)}
                  variant="outline"
                  className="border-gray-600 text-white hover:bg-gray-700"
                >
                  Создать новый заказ
                </Button>
                
                <Button
                  onClick={() => window.open('tel:+79014389395', '_self')}
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Связаться с менеджером
                </Button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </div>
  );
}