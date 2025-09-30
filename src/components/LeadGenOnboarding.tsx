import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import avatarImage from 'figma:asset/47054aff293bbb64ac7de6878b123961a35155fc.png';
import { 
  ArrowRight,
  ArrowLeft,
  Building2,
  Target,
  Mail,
  Phone,
  Users,
  Calculator,
  HeadphonesIcon,
  UserCheck,
  Crown,
  X,
  CheckCircle,
  Sparkles,
  Zap,
  Database,
  MessageSquare,
  Globe,
  ShoppingCart,
  Briefcase,
  Heart,
  Car,
  Home,
  GraduationCap,
  Palette,
  Shield,
  TrendingUp,
  PhoneCall,
  MessageCircle,
  ChevronDown,
  Star,
  HelpCircle
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { Checkbox } from './ui/checkbox';
import { useHaptic } from '../services/hapticService';
import { useAudio } from '../services/audioService';

interface LeadGenOnboardingProps {
  onComplete: () => void;
}

interface FormData {
  companyName: string;
  companyDescription: string;
  businessCategory: string;
  leadFormats: string[];
  leadQuantity: number;
  needCallCenter: boolean;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  budget: number;
}

export function LeadGenOnboarding({ onComplete }: LeadGenOnboardingProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [currentOrderNumber, setCurrentOrderNumber] = useState<string>('');
  const [formData, setFormData] = useState<FormData>({
    companyName: '',
    companyDescription: '',
    businessCategory: '',
    leadFormats: [],
    leadQuantity: 50,
    needCallCenter: false,
    contactName: '',
    contactEmail: '',
    contactPhone: '',
    budget: 0
  });
  
  const { buttonPress } = useHaptic();
  const { playSound } = useAudio();

  const totalSteps = 7;

  const businessCategories = [
    { id: 'ecommerce', name: 'E-commerce / Интернет-магазины', icon: ShoppingCart },
    { id: 'b2b', name: 'B2B услуги', icon: Briefcase },
    { id: 'healthcare', name: 'Медицина и здоровье', icon: Heart },
    { id: 'automotive', name: 'Автомобили и транспорт', icon: Car },
    { id: 'realestate', name: 'Недвижимость', icon: Home },
    { id: 'education', name: 'Образование', icon: GraduationCap },
    { id: 'creative', name: 'Креатив и дизайн', icon: Palette },
    { id: 'finance', name: 'Финансы и страхование', icon: Shield },
    { id: 'consulting', name: 'Консалтинг', icon: TrendingUp }
  ];

  const leadFormatOptions = [
    { id: 'email', name: 'Email адреса', icon: Mail, description: 'Контакты для email-маркетинга' },
    { id: 'phone', name: 'Телефоны', icon: Phone, description: 'Номера для холодных звонков' },
    { id: 'social', name: 'Социальные сети', icon: Users, description: 'Профили в соцсетях' },
    { id: 'messenger', name: 'Мессенджеры', icon: MessageCircle, description: 'Контакты в Telegram, WhatsApp' },
    { id: 'website', name: 'Сайты компаний', icon: Globe, description: 'Корпоративные сайты' }
  ];

  const handleNext = async () => {
    buttonPress();
    playSound('button_press');
    
    if (currentStep < totalSteps - 1) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      
      // Автоматическая отправка данных при переходе на последний шаг (шаг 6)
      if (nextStep === totalSteps - 1) {
        console.log('📤 Достигли последнего шага - автоматически отправляем данные');
        setIsSubmitting(true);
        setSubmissionStatus('sending');
        
        try {
          await submitFormData();
          setSubmissionStatus('success');
          playSound('success'); // Звук успешной отправки
        } catch (error) {
          console.error('Ошибка автоматической отправки:', error);
          setSubmissionStatus('error');
          setIsSubmitting(false);
        }
      }
    } else {
      // На последнем шаге - просто завершаем
      onComplete();
    }
  };

  // Функция отправки данных формы
  const submitFormData = async () => {
    try {
      const orderData = {
        // Информация о компании
        companyName: formData.companyName,
        companyDescription: formData.companyDescription,
        businessCategory: formData.businessCategory,
        
        // Параметры заказа
        leadFormats: formData.leadFormats,
        leadQuantity: formData.leadQuantity,
        needCallCenter: formData.needCallCenter,
        
        // Контактные данные
        contactName: formData.contactName,
        contactEmail: formData.contactEmail,
        contactPhone: formData.contactPhone,
        
        // Расчеты
        totalPrice: calculateTotal(),
        callCenterPrice: formData.needCallCenter ? Math.round(formData.leadQuantity * 15) : 0,
        
        // Метаданные
        timestamp: new Date().toISOString(),
        orderNumber: `JL-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
        source: 'LeadGen Onboarding'
      };

      console.log('📧 Отправка данных заказа:', orderData);
      
      // Сохраняем номер заказа для отображения
      setCurrentOrderNumber(orderData.orderNumber);

      // Попытка отправки через несколько каналов для надежности
      console.log('🚀 Начинаем отправку через все каналы...');
      
      const telegramPromise = sendToTelegram(orderData).then(
        (result) => {
          console.log('✅ Telegram: успешно');
          return { channel: 'telegram', success: true, result };
        },
        (error) => {
          console.error('❌ Telegram: ошибка');
          return { channel: 'telegram', success: false, error };
        }
      );
      
      const webhookPromise = sendToWebhook(orderData).then(
        (result) => {
          console.log('✅ Webhook: успешно');
          return { channel: 'webhook', success: true, result };
        },
        (error) => {
          console.error('❌ Webhook: ошибка');
          return { channel: 'webhook', success: false, error };
        }
      );
      
      const emailPromise = sendToEmail(orderData).then(
        (result) => {
          console.log('✅ Email: успешно');
          return { channel: 'email', success: true, result };
        },
        (error) => {
          console.error('❌ Email: ошибка');
          return { channel: 'email', success: false, error };
        }
      );

      // Ждем все результаты
      const results = await Promise.allSettled([telegramPromise, webhookPromise, emailPromise]);
      
      // Проверяем результаты
      const successCount = results.filter(result => 
        result.status === 'fulfilled' && result.value.success
      ).length;
      
      console.log(`📊 Результаты отправки: ${successCount}/3 каналов успешно`);
      
      if (successCount === 0) {
        throw new Error('Не удалось отправить данные ни через один канал');
      }
      
      console.log('🎉 Данные успешно отправлены!');
      
    } catch (error) {
      console.error('❌ Ошибка отправки формы:', error);
      // Даже при ошибке продолжаем работу приложения
    }
  };



  // Отправка в Telegram через Bot API
  const sendToTelegram = async (orderData: any) => {
    try {
      console.log('📤 Отправляем заявку в Telegram...');
      
      // Сначала пробуем через API endpoint
      try {
        const response = await fetch('/api/telegram-webhook', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(orderData)
        });

        if (response.ok) {
          const result = await response.json();
          console.log('✅ Заявка отправлена через API endpoint:', result);
          return result;
        } else {
          console.warn('⚠️ API endpoint не ответил, пробуем прямой метод...');
          throw new Error(`API endpoint error: ${response.statusText}`);
        }
      } catch (apiError) {
        console.warn('⚠️ API endpoint недоступен, отправляем напрямую через Telegram API...');
        
        // Если API endpoint не работает, отправляем напрямую
        const TELEGRAM_BOT_TOKEN = '8206506544:AAFjOMF5xTrPEavJfyzjfC-jLZDSHewgqac';
        const TELEGRAM_CHAT_ID = '8471089541';
        
        const message = formatTelegramMessage(orderData);
        
        const directResponse = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text: message,
            parse_mode: 'HTML'
          })
        });
        
        if (!directResponse.ok) {
          const errorText = await directResponse.text();
          throw new Error(`Прямая отправка failed: ${errorText}`);
        }
        
        const directResult = await directResponse.json();
        console.log('✅ Заявка отправлена напрямую в Telegram:', directResult);
        return directResult;
      }
    } catch (error) {
      console.error('❌ Ошибка отправки в Telegram:', error);
      throw error;
    }
  };

  // Отправка через веб-хук
  const sendToWebhook = async (orderData: any) => {
    try {
      const response = await fetch('/api/lead-orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        console.log('✅ Данные отправлены через webhook');
      }
    } catch (error) {
      console.error('❌ Ошибка отправки через webhook:', error);
    }
  };

  // Отправка через email сервис
  const sendToEmail = async (orderData: any) => {
    try {
      const emailData = {
        to: 'orders@jarvisleads.com', // Ваш email для получения заказов
        subject: `Новый заказ на лидогенерацию - ${orderData.orderNumber}`,
        html: formatEmailMessage(orderData)
      };

      // Отправка через ваш email API
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailData)
      });

      if (response.ok) {
        console.log('✅ Данные отправлены на email');
      }
    } catch (error) {
      console.error('❌ Ошибка отправки email:', error);
    }
  };

  // Форматирование сообщения для Telegram
  const formatTelegramMessage = (data: any) => {
    const categoryName = businessCategories.find(c => c.id === data.businessCategory)?.name || data.businessCategory;
    const formatNames = data.leadFormats.map((f: string) => 
      leadFormatOptions.find(opt => opt.id === f)?.name || f
    ).join(', ');

    // Вычисляем базовую стоимость и итого
    const basePrice = typeof data.totalPrice === 'number' ? data.totalPrice : 0;
    const callCenterPrice = data.needCallCenter ? Math.round(data.leadQuantity * 15) : 0;
    const totalPrice = basePrice + callCenterPrice;

    return `
🚀 <b>НОВАЯ ЗАЯВКА JARVIS LEADS</b>

📋 <b>ЗАКАЗ #${data.orderNumber}</b>
⏰ ${new Date(data.timestamp).toLocaleString('ru-RU')}
🌍 Источник: ${data.source}

━━━━━━━━━━━━━━━━━━━━━━━━━

🏢 <b>ИНФОРМАЦИЯ О КОМПАНИИ</b>
• <b>Название:</b> ${data.companyName}
• <b>Сфера:</b> ${categoryName}
• <b>Описание:</b> ${data.companyDescription}

━━━━━━━━━━━━━━━━━━━━━━━━━

📊 <b>ПАРАМЕТРЫ ЛИДОГЕНЕРАЦИИ</b>
• <b>Количество лидов:</b> ${data.leadQuantity.toLocaleString()} шт.
• <b>Форматы контактов:</b> ${formatNames}
• <b>Дополнительный колл-центр:</b> ${data.needCallCenter ? '✅ Да' : '❌ Нет'}

━━━━━━━━━━━━━━━━━━━━━━━━━

👤 <b>КОНТАКТЫ КЛИЕНТА</b>
• <b>Имя:</b> ${data.contactName}
• <b>Email:</b> ${data.contactEmail}
• <b>Телефон:</b> ${data.contactPhone}

━━━━━━━━━━━━━━━━━━━━━━━━━

💰 <b>СТОИМОСТЬ ЗАКАЗА</b>
• <b>Лидогенерация:</b> ${basePrice.toLocaleString()} ₽
${data.needCallCenter ? `• <b>Колл-центр:</b> ${callCenterPrice.toLocaleString()} ₽` : ''}
• <b>����ТОГО:</b> ${totalPrice.toLocaleString()} ₽

━━━━━━━━━━━━━━━━━━━━━━━━━

🔥 <b>СРОЧНО!</b> Свяжитесь с клиентом в течение 15 минут для максимальной конверсии!

⚡ <b>Действия:</b>
1. Позвонить: ${data.contactPhone}
2. Написать: ${data.contactEmail}
3. Обсудить детали заказа
4. Отправить коммерческое предложение

📱 <i>Заявка из Jarvis Leads CRM</i>
    `.trim();
  };

  // Форматирование сообщения для email
  const formatEmailMessage = (data: any) => {
    const categoryName = businessCategories.find(c => c.id === data.businessCategory)?.name || data.businessCategory;
    const formatNames = data.leadFormats.map((f: string) => 
      leadFormatOptions.find(opt => opt.id === f)?.name || f
    ).join(', ');

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
          .header { background: linear-gradient(135deg, #8b5cf6, #ec4899); color: white; padding: 20px; border-radius: 8px; }
          .content { padding: 20px; background: #f9f9f9; border-radius: 8px; margin: 20px 0; }
          .section { margin: 20px 0; }
          .label { font-weight: bold; color: #666; }
          .value { color: #333; }
          .price { font-size: 18px; font-weight: bold; color: #8b5cf6; }
          .urgent { background: #fef2f2; border-left: 4px solid #ef4444; padding: 15px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>🚀 Новый заказ лидогенерации</h1>
          <p>Заказ: ${data.orderNumber}</p>
          <p>Время: ${new Date(data.timestamp).toLocaleString('ru-RU')}</p>
        </div>
        
        <div class="content">
          <div class="section">
            <h2>🏢 Информация о компании</h2>
            <p><span class="label">Название:</span> <span class="value">${data.companyName}</span></p>
            <p><span class="label">Категория:</span> <span class="value">${categoryName}</span></p>
            <p><span class="label">Описание:</span> <span class="value">${data.companyDescription}</span></p>
          </div>

          <div class="section">
            <h2>📋 Параметры заказа</h2>
            <p><span class="label">Количество лидов:</span> <span class="value">${data.leadQuantity}</span></p>
            <p><span class="label">Форматы контактов:</span> <span class="value">${formatNames}</span></p>
            <p><span class="label">Нужен колл-центр:</span> <span class="value">${data.needCallCenter ? 'Да' : 'Нет'}</span></p>
          </div>

          <div class="section">
            <h2>👤 Контактные данные</h2>
            <p><span class="label">Имя:</span> <span class="value">${data.contactName}</span></p>
            <p><span class="label">Email:</span> <span class="value">${data.contactEmail}</span></p>
            <p><span class="label">Телефон:</span> <span class="value">${data.contactPhone}</span></p>
          </div>

          <div class="section">
            <h2>💰 Стоимость</h2>
            <p><span class="label">Лиды:</span> <span class="value">${typeof data.totalPrice === 'string' ? data.totalPrice : data.totalPrice + '₽'}</span></p>
            ${data.callCenterPrice > 0 ? `<p><span class="label">Колл-центр:</span> <span class="value">${data.callCenterPrice}₽</span></p>` : ''}
            <p class="price">Итого: ${typeof data.totalPrice === 'string' ? data.totalPrice : (data.totalPrice + data.callCenterPrice) + '₽'}</p>
          </div>
        </div>

        <div class="urgent">
          <h3>🔥 Срочно!</h3>
          <p>Свяжитесь с клиентом в течение 15 минут для максимальной конверсии!</p>
        </div>
      </body>
      </html>
    `;
  };

  const handlePrevious = () => {
    buttonPress();
    playSound('button_press');
    
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleClose = () => {
    buttonPress();
    playSound('button_press');
    onComplete();
  };

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const calculatePrice = (amount = formData.leadQuantity) => {
    const basePrice = 249;
    const discounts = [
      { min: 0, discount: 0 },
      { min: 500, discount: 0.10 },
      { min: 1000, discount: 0.20 },
      { min: 2000, discount: 0.30 },
      { min: 3000, discount: 0.35 },
      { min: 4000, discount: 0.40 } // При 4000 цена будет 149₽ (249 * 0.6)
    ];
    
    const discount = discounts.reverse().find(d => amount >= d.min)?.discount || 0;
    return Math.round(basePrice * (1 - discount));
  };

  const calculateTotal = (amount = formData.leadQuantity) => {
    if (amount >= 5000) return "по договоренности"; // Максимальный объем
    if (amount <= 50) return 0;
    const paidAmount = amount - 50;
    return paidAmount * calculatePrice(amount);
  };

  // Компонент шага 1: Информация о компании
  const renderCompanyInfoStep = () => (
    <div className="space-y-8">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Building2 className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">
          Расскажите о вашей компании
        </h2>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Эта информация поможет нам настроить оптимальную стратегию поиска лидов
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-2xl mx-auto space-y-6"
      >
        <Card className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl">
          <CardContent className="p-8 space-y-6">
            <div className="space-y-3">
              <Label htmlFor="companyName" className="text-white text-lg">
                Название компании *
              </Label>
              <Input
                id="companyName"
                value={formData.companyName}
                onChange={(e) => updateFormData({ companyName: e.target.value })}
                placeholder="ООО «Ваша компания»"
                className="bg-gray-800/50 border-gray-600 text-white placeholder:text-gray-400 rounded-xl py-4 px-4 text-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
              />
            </div>
            
            <div className="space-y-3">
              <Label htmlFor="companyDescription" className="text-white text-lg">
                Краткое описание деятельности *
              </Label>
              <Textarea
                id="companyDescription"
                value={formData.companyDescription}
                onChange={(e) => updateFormData({ companyDescription: e.target.value })}
                placeholder="Например: Производство и продажа мебели для офисов, консультации по дизайну интерьера..."
                className="bg-gray-800/50 border-gray-600 text-white placeholder:text-gray-400 rounded-xl p-4 text-lg min-h-[120px] resize-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );

  // Компонент шага 2: Категория бизнеса
  const renderBusinessCategoryStep = () => (
    <div className="space-y-8">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Target className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Выберите категорию бизнеса
        </h2>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Это поможет нам найти наиболее релевантные лиды для вашей ниши
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-4xl mx-auto"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {businessCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card 
                className={`cursor-pointer transition-all duration-300 rounded-2xl ${
                  formData.businessCategory === category.id
                    ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500/50 shadow-lg shadow-purple-500/20'
                    : 'bg-gray-900/50 backdrop-blur-sm border-gray-700 hover:border-purple-500/30'
                }`}
                onClick={() => updateFormData({ businessCategory: category.id })}
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto ${
                    formData.businessCategory === category.id
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500'
                      : 'bg-gray-700'
                  }`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-white font-semibold">
                    {category.name}
                  </h3>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );

  // Компонент шага 3: Форматы сбора лидов
  const renderLeadFormatsStep = () => (
    <div className="space-y-8">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Database className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Какие контакты нужны?
        </h2>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Выберите форматы контактов, которые лучше всего подходят для ваших каналов продаж
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-4xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {leadFormatOptions.map((format, index) => (
            <motion.div
              key={format.id}
              initial={{ x: index % 2 === 0 ? -20 : 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card 
                className={`cursor-pointer transition-all duration-300 rounded-2xl ${
                  formData.leadFormats.includes(format.id)
                    ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-green-500/50 shadow-lg shadow-green-500/20'
                    : 'bg-gray-900/50 backdrop-blur-sm border-gray-700 hover:border-green-500/30'
                }`}
                onClick={() => {
                  const newFormats = formData.leadFormats.includes(format.id)
                    ? formData.leadFormats.filter(f => f !== format.id)
                    : [...formData.leadFormats, format.id];
                  updateFormData({ leadFormats: newFormats });
                }}
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        formData.leadFormats.includes(format.id)
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                          : 'bg-gray-700'
                      }`}>
                        <format.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-white font-semibold text-lg">
                          {format.name}
                        </h3>
                        <p className="text-gray-400 text-sm">
                          {format.description}
                        </p>
                      </div>
                    </div>
                    {formData.leadFormats.includes(format.id) && (
                      <CheckCircle className="w-6 h-6 text-green-500" />
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );

  // Компонент шага 4: Калькулятор лидов
  const renderCalculatorStep = () => (
    <div className="space-y-8">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Calculator className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Сколько лидов нужно?
        </h2>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Первые 50 лидов бесплатно! Настройте количество под ваши потребности
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-3xl mx-auto"
      >
        <Card className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl">
          <CardContent className="p-8 space-y-8">
            {/* Слайдер количества лидов */}
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-4xl md:text-6xl font-bold text-white mb-2">
                  {formData.leadQuantity.toLocaleString()}
                </div>
                <div className="text-gray-300 text-base md:text-lg">лидов</div>
              </div>
              
              <div className="px-2">
                <Slider
                  value={[formData.leadQuantity]}
                  onValueChange={(value) => updateFormData({ leadQuantity: value[0] })}
                  max={5000}
                  min={50}
                  step={50}
                  className="w-full slider"
                />
              </div>
              
              <div className="flex justify-between text-sm text-gray-400">
                <span>50</span>
                <span>5000+</span>
              </div>
            </div>

            {/* Расчет стоимости */}
            <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/20 p-6 rounded-2xl space-y-6">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <Sparkles className="w-6 h-6 text-purple-400" />
                <h3 className="text-xl font-bold text-white">Расчет стоимости</h3>
              </div>
              
              {/* Grid с 4 колонками как в лендинге */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <p className="text-sm text-gray-400 mb-2">Старые способы</p>
                  <p className="text-lg md:text-xl font-bold text-gray-500 line-through">
                    {(formData.leadQuantity * 800).toLocaleString()} ₽
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-400 mb-2">Цена за лид</p>
                  <p className="text-lg md:text-xl font-bold text-orange-400">
                    {calculatePrice()}₽
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-400 mb-2">Общая стоимость</p>
                  <p className="text-lg md:text-xl font-bold text-white">
                    {typeof calculateTotal() === 'string' ? calculateTotal() : `${calculateTotal()}₽`}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-400 mb-2">Экономия</p>
                  <p className="text-lg md:text-xl font-bold text-green-400">
                    {(() => {
                      const total = calculateTotal();
                      if (typeof total === 'string') return 'Уточнить';
                      const savings = (formData.leadQuantity * 800) - total;
                      return `${savings.toLocaleString()} ₽`;
                    })()}
                  </p>
                </div>
              </div>

              {/* Дополнительная информация */}
              <div className="space-y-3 border-t border-gray-600 pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Количество лидов:</span>
                  <span className="text-white font-semibold">{formData.leadQuantity}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Бесплатно:</span>
                  <span className="text-green-400 font-semibold">
                    {Math.min(50, formData.leadQuantity)} лидов
                  </span>
                </div>
                
                {formData.leadQuantity > 50 && (
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">К оплате:</span>
                    <span className="text-white font-semibold">
                      {formData.leadQuantity - 50} лидов × {calculatePrice()}₽
                    </span>
                  </div>
                )}
                
                {formData.leadQuantity >= 500 && (
                  <div className="bg-green-500/20 border border-green-500/30 p-3 rounded-xl">
                    <div className="flex items-center space-x-2">
                      <Zap className="w-5 h-5 text-green-400" />
                      <span className="text-green-400 font-semibold">
                        {formData.leadQuantity >= 4000 ? 'Максимальная скидка 40%!' : 
                         formData.leadQuantity >= 3000 ? 'Скидка 35% за объем!' :
                         formData.leadQuantity >= 2000 ? 'Скидка 30% за объем!' :
                         formData.leadQuantity >= 1000 ? 'Скидка 20% за объем!' :
                         'Скидка 10% за объем!'}
                      </span>
                    </div>
                  </div>
                )}
                
                {formData.leadQuantity >= 5000 && (
                  <div className="bg-purple-500/20 border border-purple-500/30 p-3 rounded-xl">
                    <div className="flex items-center space-x-2">
                      <Star className="w-5 h-5 text-purple-400" />
                      <span className="text-purple-400 font-semibold">
                        Индивидуальные условия - цена по договоренности
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );

  // Компонент шага 5: Колл-центр
  const renderCallCenterStep = () => (
    <div className="space-y-8">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <HeadphonesIcon className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Нужна помощь с контактами?
        </h2>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Для заказов от 100 лидов доступны услуги профессионального колл-центра
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-4xl mx-auto"
      >
        {formData.leadQuantity >= 100 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <Card 
              className={`cursor-pointer transition-all duration-300 rounded-2xl ${
                !formData.needCallCenter
                  ? 'bg-gradient-to-r from-gray-700/20 to-gray-600/20 border-gray-500/50'
                  : 'bg-gray-900/50 backdrop-blur-sm border-gray-700 hover:border-indigo-500/30'
              }`}
              onClick={() => updateFormData({ needCallCenter: false })}
            >
              <CardContent className="p-8 text-center space-y-6">
                <div className="w-16 h-16 bg-gray-600 rounded-2xl flex items-center justify-center mx-auto">
                  <Database className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">Только лиды</h3>
                <p className="text-gray-300">
                  Получить базу контактов для самостоятельной обработки
                </p>
                {!formData.needCallCenter && (
                  <CheckCircle className="w-8 h-8 text-green-500 mx-auto" />
                )}
              </CardContent>
            </Card>

            <Card 
              className={`cursor-pointer transition-all duration-300 rounded-2xl ${
                formData.needCallCenter
                  ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border-indigo-500/50 shadow-lg shadow-indigo-500/20'
                  : 'bg-gray-900/50 backdrop-blur-sm border-gray-700 hover:border-indigo-500/30'
              }`}
              onClick={() => updateFormData({ needCallCenter: true })}
            >
              <CardContent className="p-8 text-center space-y-6">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto">
                  <PhoneCall className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">Работа под ключ</h3>
                <p className="text-gray-300">
                  3 попытки дозвона, составление скрипта, 87% закрытия на покупку каждого лида
                </p>
                {formData.needCallCenter && (
                  <CheckCircle className="w-8 h-8 text-green-500 mx-auto" />
                )}
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl">
            <CardContent className="p-8 text-center space-y-6">
              <div className="w-16 h-16 bg-gray-700 rounded-2xl flex items-center justify-center mx-auto">
                <HeadphonesIcon className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-400">
                Услуги колл-центра недоступны
              </h3>
              <p className="text-gray-500">
                Минимальное количество лидов для подключения колл-центра: 100
              </p>
              <p className="text-gray-400">
                Сейчас выбрано: {formData.leadQuantity} лидов
              </p>
            </CardContent>
          </Card>
        )}
      </motion.div>
    </div>
  );

  // Компонент шага 6: Контактные данные
  const renderContactDataStep = () => (
    <div className="space-y-8">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <UserCheck className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Ваши контактные данные
        </h2>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Эта информация нужна для связи с вами и оформления заказа
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-2xl mx-auto space-y-6"
      >
        <Card className="bg-gray-900/50 backdrop-blur-sm border border-gray-700 rounded-2xl">
          <CardContent className="p-8 space-y-6">
            <div className="space-y-3">
              <Label htmlFor="contactName" className="text-white text-lg">
                Ваше имя *
              </Label>
              <Input
                id="contactName"
                value={formData.contactName}
                onChange={(e) => updateFormData({ contactName: e.target.value })}
                placeholder="Иван Иванов"
                className="bg-gray-800/50 border-gray-600 text-white placeholder:text-gray-400 rounded-xl py-4 px-4 text-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
              />
            </div>
            
            <div className="space-y-3">
              <Label htmlFor="contactEmail" className="text-white text-lg">
                Email *
              </Label>
              <Input
                id="contactEmail"
                type="email"
                value={formData.contactEmail}
                onChange={(e) => updateFormData({ contactEmail: e.target.value })}
                placeholder="ivan@company.com"
                className="bg-gray-800/50 border-gray-600 text-white placeholder:text-gray-400 rounded-xl py-4 px-4 text-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
              />
            </div>
            
            <div className="space-y-3">
              <Label htmlFor="contactPhone" className="text-white text-lg">
                Телефон *
              </Label>
              <Input
                id="contactPhone"
                type="tel"
                value={formData.contactPhone}
                onChange={(e) => updateFormData({ contactPhone: e.target.value })}
                placeholder="+7 (999) 123-45-67"
                className="bg-gray-800/50 border-gray-600 text-white placeholder:text-gray-400 rounded-xl py-4 px-4 text-lg focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-200"
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );

  // Компонент шага 7: Менеджер
  const renderManagerStep = () => (
    <div className="space-y-8">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center space-y-4"
      >
        <div className="w-20 h-20 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
          {isSubmitting ? (
            <motion.div
              className="w-10 h-10 border-4 border-white border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
          ) : (
            <Crown className="w-10 h-10 text-white" />
          )}
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          {isSubmitting ? (
            submissionStatus === 'sending' ? 'Отправляем ваш заказ...' :
            submissionStatus === 'success' ? 'Заказ успешно отправлен!' :
            submissionStatus === 'error' ? 'Данные сохранены локально' :
            'Отправляем ваш заказ...'
          ) : 'Свяжитесь с нашим специалистом'}
        </h2>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          {isSubmitting ? (
            submissionStatus === 'sending' ? 'Данные отправляются в Telegram, через email и webhook...' :
            submissionStatus === 'success' ? 'Ваша заявка отправлена менеджеру в Telegram. Ожидайте звонка!' :
            submissionStatus === 'error' ? 'Произошла ошибка, но данные сохранены. Мы с вами свяжемся!' :
            'Данные отправляются...'
          ) : 'С вами будет работать опытный руководитель пар��нерс��ого направления'}
        </p>
      </motion.div>

      {isSubmitting && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto"
        >
          <Card className="bg-gradient-to-r from-green-900/20 to-emerald-900/20 border border-green-500/30 rounded-2xl">
            <CardContent className="p-6 text-center space-y-4">
              <div className="flex items-center justify-center space-x-3">
                {submissionStatus === 'sending' && (
                  <>
                    <motion.div
                      className="w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    <span className="font-semibold text-blue-400">Отправляем заявку...</span>
                  </>
                )}
                {submissionStatus === 'success' && (
                  <>
                    <CheckCircle className="w-6 h-6 text-green-400" />
                    <span className="font-semibold text-green-400">Заявка отправлена!</span>
                  </>
                )}
                {submissionStatus === 'error' && (
                  <>
                    <X className="w-6 h-6 text-orange-400" />
                    <span className="font-semibold text-orange-400">Данные сохранены</span>
                  </>
                )}
              </div>
              <div className="space-y-2 text-sm text-gray-300">
                {submissionStatus === 'sending' && (
                  <>
                    <p>📤 Отправляем в Telegram...</p>
                    <p>📧 Дублируем на email...</p>
                    <p>💾 Сохраняем в системе...</p>
                    <p>⏳ Подождите немного...</p>
                  </>
                )}
                {submissionStatus === 'success' && (
                  <>
                    <p>✅ Заявка отправлена в Telegram</p>
                    <p>📧 Уведомление отправлено менеджеру</p>
                    <p>💾 Данные сохранены в системе</p>
                    <p>⏰ С вами свяжутся в течение 15 минут</p>
                  </>
                )}
                {submissionStatus === 'error' && (
                  <>
                    <p>⚠️ Ошибка отправки в Telegram</p>
                    <p>💾 Данные сохранены локально</p>
                    <p>📞 Мы найдем вас по телефону</p>
                    <p>⏰ Связь в течение 30 минут</p>
                  </>
                )}
              </div>
              <div className="bg-yellow-500/20 border border-yellow-500/30 p-3 rounded-xl">
                <p className="text-yellow-400 font-semibold text-sm">
                  Номер заказа: {currentOrderNumber || `JL-${Date.now().toString().slice(-6)}`}
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-3xl mx-auto"
      >
        <Card className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 border border-yellow-500/30 rounded-2xl">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
              {/* Аватар менеджера */}
              <motion.div
                className="relative flex-shrink-0"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl opacity-20 blur-lg -z-10"
                  animate={{
                    opacity: [0.2, 0.4, 0.2],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden relative z-10">
                  <img 
                    src={avatarImage} 
                    alt="Матвей Евгеньевич" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
              
              {/* Информация о менеджере */}
              <div className="flex-1 text-center md:text-left space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Матвей Евгеньевич
                  </h3>
                  <p className="text-yellow-400 font-semibold">
                    Директор по партнерскому направлению
                  </p>
                </div>
                
                <p className="text-gray-300 leading-relaxed">
                  Опыт работы более 8 лет. Руководит партнерским направлением и развитием бизнеса. 
                  Специализируется на стратегическом партнерстве и масштабировании проектов.
                </p>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-center md:justify-start space-x-3">
                    <Phone className="w-5 h-5 text-yellow-400" />
                    <span className="text-white">+7 (901) 438-93-95</span>
                  </div>
                  <div className="flex items-center justify-center md:justify-start space-x-3">
                    <MessageSquare className="w-5 h-5 text-yellow-400" />
                    <span className="text-white">@man_zali</span>
                  </div>

                </div>
              </div>
            </div>
            
            {/* Кнопки связи */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mt-6 md:mt-8">
              <Button 
                className="bg-green-600 hover:bg-green-700 text-white rounded-xl py-3"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  buttonPress();
                  playSound('button_press');
                  window.open('https://wa.me/79014389395', '_blank');
                }}
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
              <Button 
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-3"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  buttonPress();
                  playSound('button_press');
                  window.open('https://t.me/man_zali', '_blank');
                }}
              >
                <MessageSquare className="w-5 h-5 mr-2" />
                Telegram
              </Button>
              <Button 
                className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl py-3"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  buttonPress();
                  playSound('button_press');
                  window.location.href = 'tel:+79014389395';
                }}
              >
                <Phone className="w-5 h-5 mr-2" />
                Позвонить
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0: return renderBusinessCategoryStep();
      case 1: return renderLeadFormatsStep();
      case 2: return renderCompanyInfoStep();
      case 3: return renderCalculatorStep();
      case 4: return renderCallCenterStep();
      case 5: return renderContactDataStep();
      case 6: return renderManagerStep();
      default: return renderBusinessCategoryStep();
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return formData.businessCategory;
      case 1: return formData.leadFormats.length > 0;
      case 2: return formData.companyName && formData.companyDescription;
      case 3: return true;
      case 4: return true;
      case 5: return formData.contactName && formData.contactEmail && formData.contactPhone;
      case 6: return true;
      default: return true;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50 overflow-hidden"
    >


      {/* Holographic Grid Background */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />
        {/* Animated gradient orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 0.8, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-black/50 backdrop-blur-xl border-b border-gray-800 pt-safe-top">
        <div className="flex items-center justify-between p-3 md:p-6 pl-safe-left pr-safe-right">
          {/* Progress */}
          <div className="flex items-center space-x-2 min-w-0">
            <span className="text-gray-400 text-xs md:text-sm whitespace-nowrap">
              {currentStep + 1}/{totalSteps}
            </span>
          </div>
          
          {/* Progress Bar */}
          <div className="flex-1 max-w-xs md:max-w-md mx-3 md:mx-8">
            <div className="w-full bg-gray-800 rounded-full h-1.5 md:h-2">
              <motion.div 
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-1.5 md:h-2 rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* Support Button - показываем только не на последнем шаге */}
          {currentStep < totalSteps - 1 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowOrderModal(true)}
              className="text-orange-400 hover:text-orange-300 px-3 py-2 border border-orange-500/30 rounded-xl bg-orange-500/10 hover:bg-orange-500/20 transition-all duration-200"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              <span className="text-sm font-medium">Сделать заказ</span>
            </Button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <motion.div 
        className="absolute inset-0 pt-16 md:pt-20 pb-20 md:pb-24 overflow-y-auto scrollbar-hide"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="min-h-full flex items-center justify-center p-4 md:p-6 pb-safe-bottom pt-safe-top">
          <div className="w-full max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="relative z-10"
              >
                {renderCurrentStep()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Footer Navigation */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-black/50 backdrop-blur-xl border-t border-gray-800 pb-safe-bottom">
        <div className="flex items-center justify-between p-3 md:p-6 pl-safe-left pr-safe-right">
          <Button
            variant="ghost"
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed rounded-xl px-3 md:px-6 py-2 md:py-3 text-sm md:text-base"
          >
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 mr-1 md:mr-2" />
            <span className="hidden sm:inline">Назад</span>
          </Button>

          <div className="flex space-x-3">
            {Array.from({ length: totalSteps }, (_, i) => (
              <motion.div
                key={i}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i <= currentStep ? 'bg-purple-500' : 'bg-gray-600'
                }`}
                animate={{
                  scale: i === currentStep ? 1.5 : 1,
                  opacity: i <= currentStep ? 1 : 0.5
                }}
              />
            ))}
          </div>

          <Button
            onClick={handleNext}
            disabled={!canProceed() || isSubmitting}
            className={`px-3 md:px-6 py-2 md:py-3 rounded-xl transition-all duration-300 text-sm md:text-base ${
              canProceed() && !isSubmitting
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg shadow-purple-500/30'
                : 'bg-gray-700 text-gray-400 cursor-not-allowed'
            }`}
          >
            {isSubmitting ? (
              <>
                {submissionStatus === 'sending' && (
                  <>
                    <motion.div
                      className="w-4 h-4 md:w-5 md:h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    />
                    <span className="hidden sm:inline">Отправляем в Telegram...</span>
                    <span className="sm:hidden">📤</span>
                  </>
                )}
                {submissionStatus === 'success' && (
                  <>
                    <CheckCircle className="w-4 h-4 md:w-5 md:h-5 mr-2 text-green-400" />
                    <span className="hidden sm:inline">Заявка отправлена!</span>
                    <span className="sm:hidden">✅</span>
                  </>
                )}
                {submissionStatus === 'error' && (
                  <>
                    <X className="w-4 h-4 md:w-5 md:h-5 mr-2 text-red-400" />
                    <span className="hidden sm:inline">Ошибка, но данные сохранены</span>
                    <span className="sm:hidden">⚠️</span>
                  </>
                )}
              </>
            ) : (
              <>
                <span className="hidden sm:inline">
                  {currentStep === totalSteps - 1 ? 'Завершить' : 'Далее'}
                </span>
                <span className="sm:hidden">
                  {currentStep === totalSteps - 1 ? 'OK' : 'Далее'}
                </span>
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5 ml-1 md:ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Order Modal */}
      <AnimatePresence>
        {showOrderModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
            onClick={() => setShowOrderModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gray-900/95 backdrop-blur-md border border-orange-500/30 rounded-2xl p-6 max-w-md w-full"
            >
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-2xl flex items-center justify-center mx-auto">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-white">
                  Сделать заказ
                </h3>
                
                <p className="text-gray-300 text-sm leading-relaxed">
                  Свяжитесь с нашим менеджером для персональной консультации и оформления заказа
                </p>
                
                <div className="space-y-3">
                  <Button
                    onClick={() => {
                      window.open('https://t.me/man_zali', '_blank');
                      setShowOrderModal(false);
                    }}
                    className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white py-3 rounded-xl font-medium"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Написать в Telegram
                  </Button>
                  
                  <Button
                    variant="ghost"
                    onClick={() => setShowOrderModal(false)}
                    className="w-full text-gray-400 hover:text-white py-2"
                  >
                    Закрыть
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}