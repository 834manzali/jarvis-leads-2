import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Eye, EyeOff, Loader2, Phone, X, Sparkles } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { authService } from '../services/mockServices';
import { useTranslation } from '../services/localization';
import { notificationService } from '../services/notificationService';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';

interface AuthScreenProps {
  mode?: 'login' | 'register';
  onClose?: () => void;
  onModeChange?: (mode: 'login' | 'register') => void;
}

export function AuthScreen({ mode = 'login', onClose, onModeChange }: AuthScreenProps) {
  const { login, settings } = useAppStore();
  const [isSignUp, setIsSignUp] = useState(mode === 'register');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    phone: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const t = useTranslation(settings.language);

  // Функция отправки данных регистрации в Telegram
  const sendRegistrationToTelegram = async (registrationData: any) => {
    try {
      const TELEGRAM_BOT_TOKEN = '8206506544:AAFjOMF5xTrPEavJfyzjfC-jLZDSHewgqac';
      const TELEGRAM_CHAT_ID = '8471089541';
      
      const message = `
🎉 <b>НОВАЯ РЕГИСТРАЦИЯ</b>

👤 <b>ПОЛЬЗОВАТЕЛЬ</b>
• Email: ${registrationData.email}
• Телефон: ${registrationData.phone}
• Время: ${new Date(registrationData.registeredAt).toLocaleString('ru-RU')}

🌐 <b>ИСТОЧНИК</b>
• Платформа: Jarvis Leads Web App
• Страница: Регистрация

🎯 <b>ДЕЙСТВИЯ</b>
• Отправить приветственное сообщение
• Предложить консультацию по лидогенерации
• Рассказать о возможностях системы

📱 <i>Уведомление от Jarvis Leads CRM</i>
      `.trim();

      // Сначала пробуем через API endpoint
      try {
        const response = await fetch('/api/telegram-webhook', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            type: 'registration',
            ...registrationData,
            source: 'Registration Form'
          })
        });

        if (response.ok) {
          console.log('✅ Регистрация отправлена через API endpoint');
          return;
        } else {
          console.warn('⚠️ API endpoint недоступен, отправляем напрямую...');
        }
      } catch (apiError) {
        console.warn('⚠️ API endpoint error, trying direct method...');
      }

      // Если API endpoint не работает, отправляем напрямую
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
        throw new Error(`Telegram API error: ${errorText}`);
      }

      const result = await directResponse.json();
      console.log('✅ Регистрация отправлена напрямую в Telegram:', result);
      
    } catch (error) {
      console.error('❌ Ошибка отправки регистрации в Telegram:', error);
      throw error;
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (isSignUp) {
      if (!formData.phone) {
        newErrors.phone = 'Обязательное поле';
      } else if (!/^(\+7|8|7)?[0-9]{10}$/.test(formData.phone.replace(/\s/g, ''))) {
        newErrors.phone = 'Введите корректный номер телефона';
      }
    }

    if (!formData.email) {
      newErrors.email = 'Обязательное поле';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Введите корректный email';
    }

    if (!formData.password) {
      newErrors.password = 'Обязательное поле';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Пароль должен содержать минимум 6 символов';
    }

    if (isSignUp && formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Пароли не совпадают';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    try {
      let user;
      if (isSignUp) {
        user = await authService.loginWithEmail(formData.email, formData.password);
        user.phone = formData.phone;
        
        const registeredUsers = JSON.parse(localStorage.getItem('registered-users') || '[]');
        registeredUsers.push({
          email: formData.email,
          phone: formData.phone,
          registeredAt: new Date().toISOString()
        });
        localStorage.setItem('registered-users', JSON.stringify(registeredUsers));
        
        // Отправляем данные новой регистрации в Telegram
        try {
          console.log('📤 Отправляем данные новой регистрации в Telegram...');
          await sendRegistrationToTelegram({
            email: formData.email,
            phone: formData.phone,
            registeredAt: new Date().toISOString()
          });
        } catch (telegramError) {
          console.error('❌ Ошибка отправки регистрации в Telegram:', telegramError);
          // Не прерываем процесс регистрации из-за ошибки Telegram
        }
      } else {
        user = await authService.loginWithEmail(formData.email, formData.password);
      }
      
      login(user);
      
      if (onClose) {
        onClose();
      }
      
      setTimeout(() => {
        notificationService.success(
          isSignUp ? 'Добро пожаловать!' : 'С возвращением!', 
          isSignUp ? 'Аккаунт успешно создан' : `Вы успешно вошли как ${user.email}`,
          {
            category: 'system',
            duration: 3000
          }
        );
      }, 1000);
    } catch (error) {
      setErrors({ general: isSignUp ? 'Ошибка регистрации' : 'Неверный email или пароль' });
      notificationService.error(
        isSignUp ? 'Ошибка регистрации' : 'Ошибка входа',
        isSignUp ? 'Попробуйте еще раз' : 'Неверный email или пароль',
        { category: 'system' }
      );
    } finally {
      setLoading(false);
    }
  };

  const handleProviderAuth = async (provider: 'google' | 'apple') => {
    setLoading(true);
    try {
      const user = await authService.loginWithProvider(provider);
      login(user);
      if (onClose) onClose();
    } catch (error) {
      setErrors({ general: `Ошибка входа через ${provider}` });
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    const newMode = isSignUp ? 'login' : 'register';
    setIsSignUp(!isSignUp);
    setErrors({});
    setFormData({ phone: '', email: '', password: '', confirmPassword: '' });
    if (onModeChange) {
      onModeChange(newMode);
    }
  };

  return (
    <div className="relative">
      {/* Holographic background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-900/20 via-black to-orange-700/20 rounded-2xl" />
      <div 
        className="absolute inset-0 opacity-10 rounded-2xl"
        style={{
          backgroundImage: `
            linear-gradient(rgba(249, 115, 22, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(249, 115, 22, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="relative z-10"
      >
        <Card className="bg-black/80 backdrop-blur-xl border border-orange-500/20 shadow-2xl shadow-orange-500/10 rounded-2xl relative overflow-hidden">
          {/* Animated gradient overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-orange-500/5 via-orange-400/5 to-orange-600/5"
            animate={{
              background: [
                "linear-gradient(45deg, rgba(249, 115, 22, 0.05), rgba(251, 146, 60, 0.05), rgba(234, 88, 12, 0.05))",
                "linear-gradient(45deg, rgba(251, 146, 60, 0.05), rgba(234, 88, 12, 0.05), rgba(249, 115, 22, 0.05))",
                "linear-gradient(45deg, rgba(234, 88, 12, 0.05), rgba(249, 115, 22, 0.05), rgba(251, 146, 60, 0.05))"
              ]
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          
          {onClose && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-20"
            >
              <X size={20} />
            </Button>
          )}
          
          <CardHeader className="text-center pb-6 pt-8 relative z-10">
            {/* Logo */}
            <motion.div 
              className="flex items-center justify-center mb-6"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", duration: 0.8 }}
            >
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/25">
                <span className="text-white font-bold text-2xl">J</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <CardTitle className="text-white text-3xl font-bold mb-3">
                {isSignUp ? 'Создать аккаунт' : 'Добро пожаловать'}
              </CardTitle>
              <CardDescription className="text-gray-400 text-lg">
                {isSignUp 
                  ? 'Присоединяйтесь к революции AI-лидогенерации'
                  : 'Войдите в ваш аккаунт Jarvis Leads'
                }
              </CardDescription>
            </motion.div>
          </CardHeader>

          <CardContent className="space-y-6 px-8 pb-8 relative z-10">
            {/* Social Auth Buttons */}
            <div className="space-y-4">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Button
                  variant="outline"
                  className="w-full bg-gray-800/50 border-gray-600 text-white hover:bg-gray-700/50 hover:border-orange-500/50 py-4 rounded-xl text-lg transition-all duration-300"
                  onClick={() => {
                    if ('vibrate' in navigator) navigator.vibrate(30);
                    handleProviderAuth('google');
                  }}
                  disabled={loading}
                >
                  <svg className="w-6 h-6 mr-3" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Продолжить с Google
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Button
                  variant="outline"
                  className="w-full bg-gray-800/50 border-gray-600 text-white hover:bg-gray-700/50 hover:border-orange-500/50 py-4 rounded-xl text-lg transition-all duration-300"
                  onClick={() => {
                    if ('vibrate' in navigator) navigator.vibrate(30);
                    handleProviderAuth('apple');
                  }}
                  disabled={loading}
                >
                  <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                  Продолжить с Apple
                </Button>
              </motion.div>
            </div>

            {/* Separator */}
            <motion.div 
              className="relative my-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-600" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-black px-6 text-gray-400 text-lg">или</span>
              </div>
            </motion.div>

            {/* Email Form */}
            <motion.form 
              onSubmit={handleEmailAuth} 
              className="space-y-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              {isSignUp && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2"
                >
                  <div className="relative group">
                    <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-orange-400 transition-colors" size={20} />
                    <Input
                      type="tel"
                      placeholder="Номер телефона"
                      className="pl-12 py-4 text-lg bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 rounded-xl transition-all duration-300"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  {errors.phone && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-red-400 ml-2"
                    >
                      {errors.phone}
                    </motion.p>
                  )}
                </motion.div>
              )}

              <div className="space-y-2">
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-orange-400 transition-colors" size={20} />
                  <Input
                    type="email"
                    placeholder="Email"
                    className="pl-12 py-4 text-lg bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 rounded-xl transition-all duration-300"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                {errors.email && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-red-400 ml-2"
                  >
                    {errors.email}
                  </motion.p>
                )}
              </div>

              <div className="space-y-2">
                <div className="relative group">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Пароль"
                    className="pr-12 py-4 text-lg bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 rounded-xl transition-all duration-300"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                  <motion.button
                    type="button"
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-orange-400 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                    whileTap={{ scale: 0.95 }}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </motion.button>
                </div>
                {errors.password && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-sm text-red-400 ml-2"
                  >
                    {errors.password}
                  </motion.p>
                )}
              </div>

              {isSignUp && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2"
                >
                  <Input
                    type="password"
                    placeholder="Повторите пароль"
                    className="py-4 text-lg bg-gray-800/50 border-gray-600 text-white placeholder-gray-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 rounded-xl transition-all duration-300"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  />
                  {errors.confirmPassword && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-red-400 ml-2"
                    >
                      {errors.confirmPassword}
                    </motion.p>
                  )}
                </motion.div>
              )}

              {errors.general && (
                <motion.p 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-sm text-red-400 text-center bg-red-500/10 p-3 rounded-xl border border-red-500/20"
                >
                  {errors.general}
                </motion.p>
              )}

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="pt-4"
              >
                <Button 
                  type="submit" 
                  className="w-full py-4 text-lg bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-300 rounded-xl font-semibold"
                  disabled={loading}
                  onClick={() => {
                    if ('vibrate' in navigator) navigator.vibrate(30);
                  }}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Загрузка...
                    </>
                  ) : (
                    <>
                      {isSignUp ? (
                        <>
                          <Sparkles className="mr-2 h-5 w-5" />
                          Создать аккаунт
                        </>
                      ) : (
                        'Войти'
                      )}
                    </>
                  )}
                </Button>
              </motion.div>
            </motion.form>

            {/* Toggle Mode */}
            <motion.div 
              className="text-center pt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <motion.button
                type="button"
                className="text-gray-400 hover:text-white transition-colors duration-200 relative group text-lg"
                onClick={() => {
                  if ('vibrate' in navigator) navigator.vibrate(30);
                  toggleMode();
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isSignUp 
                  ? 'У вас уже есть аккаунт? Войти' 
                  : 'Нет аккаунта? Создать аккаунт'
                }
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-500 to-orange-600 group-hover:w-full transition-all duration-300"></span>
              </motion.button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}