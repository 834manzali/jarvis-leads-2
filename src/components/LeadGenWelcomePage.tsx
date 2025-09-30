import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight,
  Globe,
  Database,
  ShieldCheck,
  CreditCard,
  Target,
  Download,
  Gift,
  Clock,
  Zap,
  CheckCircle,
  Star,
  Users,
  TrendingUp,
  MessageCircle
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { AnimatedLogo } from './AnimatedLogo';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useAppStore } from '../store/appStore';

interface LeadGenWelcomePageProps {
  onGetStarted: () => void;
  onShowDemo?: () => void;
}

export function LeadGenWelcomePage({ onGetStarted, onShowDemo }: LeadGenWelcomePageProps) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const { setCurrentScreen } = useAppStore();

  const features = [
    {
      icon: Globe,
      title: "Автопарсинг сайтов",
      description: "Автоматический сбор контактов с сайтов конкурентов и целевых площадок",
      highlight: "AI-powered"
    },
    {
      icon: Database,
      title: "Интеграция с CRM", 
      description: "Прямая загрузка лидов в популярные CRM-системы одним кликом",
      highlight: "25+ интеграций"
    },
    {
      icon: ShieldCheck,
      title: "Гарантия качества",
      description: "Проверенные и актуальные контакты с высокой конверсией",
      highlight: "95% точность"
    }
  ];

  const stats = [
    { number: "50,000+", label: "Собранных лидов", icon: Users },
    { number: "500+", label: "Довольных клиентов", icon: Star },
    { number: "85%", label: "Рост конверсии", icon: TrendingUp }
  ];

  const testimonials = [
    {
      name: "Александр К.",
      company: "IT-агентство",
      text: "За месяц получили 200+ качественных лидов. Конверсия выросла в 3 раза!",
      rating: 5
    },
    {
      name: "Мария С.", 
      company: "Маркетинговое агентство",
      text: "Jarvis LeadGen сэкономил нам 20+ часов работы в неделю. Просто незаменим!",
      rating: 5
    },
    {
      name: "Дмитрий Л.",
      company: "Финтех стартап",
      text: "Интеграция с нашей CRM прошла за 5 минут. Лиды начали поступать сразу.",
      rating: 5
    }
  ];

  const handleStartLeadGen = () => {
    setCurrentScreen('leadgen');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-500/5 via-transparent to-blue-500/5">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Logo */}
            <motion.div 
              className="flex justify-center mb-8"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="w-24 h-24 md:w-32 md:h-32 flex items-center justify-center">
                <AnimatedLogo clickable={false} />
              </div>
            </motion.div>

            {/* Hero Text */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <Badge variant="outline" className="text-orange-500 border-orange-500/30 bg-orange-500/10">
                  <Zap className="w-3 h-3 mr-1" />
                  Новый модуль Jarvis Eco System
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold text-foreground">
                  LeadGen
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
                  Собирайте горячие B2B-лиды за пару кликов с помощью искусственного интеллекта
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  onClick={onGetStarted}
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-6 text-lg"
                  size="lg"
                >
                  <Gift className="mr-2" size={20} />
                  Начать бесплатно
                  <ArrowRight className="ml-2" size={20} />
                </Button>
                
                <Button
                  variant="outline"
                  onClick={onShowDemo}
                  className="border-orange-500 text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-500/10 px-8 py-6 text-lg"
                  size="lg"
                >
                  <MessageCircle className="mr-2" size={20} />
                  Посмотреть демо
                </Button>
              </div>

              {/* Promo Banner */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 rounded-2xl max-w-md mx-auto"
              >
                <div className="flex items-center justify-center space-x-2">
                  <Gift size={20} />
                  <span className="font-medium">50 лидов бесплатно при первой покупке!</span>
                </div>
                <div className="flex items-center justify-center space-x-1 text-orange-100 text-sm mt-1">
                  <Clock size={14} />
                  <span>Акция до конца недели</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-orange-500/10 rounded-full"
              animate={{
                x: [0, Math.random() * 100 - 50],
                y: [0, Math.random() * 100 - 50],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 8 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 5
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`
              }}
            />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center space-y-3"
              >
                <div className="bg-orange-500/20 text-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                  <stat.icon size={32} />
                </div>
                <div>
                  <div className="text-3xl font-bold text-foreground">{stat.number}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center space-y-4 mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Мощные возможности для роста бизнеса
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Всё что нужно для эффективного поиска и привлечения клиентов
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="h-full p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="bg-orange-500/20 text-orange-500 w-14 h-14 rounded-full flex items-center justify-center">
                        <feature.icon size={28} />
                      </div>
                      <Badge variant="outline" className="text-orange-500 border-orange-500/30 bg-orange-500/10">
                        {feature.highlight}
                      </Badge>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center space-y-4 mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Как это работает
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Всего 3 простых шага до получения лидов
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                step: "01",
                icon: CreditCard,
                title: "Пополните баланс",
                description: "Минимум 5000₽ + получите 50 лидов в подарок при первой покупке"
              },
              {
                step: "02", 
                icon: Target,
                title: "Создайте заказ",
                description: "Укажите сайт конкурента, сферу деятельности и желаемое количество лидов"
              },
              {
                step: "03",
                icon: Download,
                title: "Получите результат",
                description: "Скачайте готовый список лидов или импортируйте напрямую в вашу CRM"
              }
            ].map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-6">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                          {step.step}
                        </div>
                      </div>
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center space-x-3">
                          <step.icon className="text-orange-500" size={28} />
                          <h3 className="text-2xl font-semibold text-foreground">
                            {step.title}
                          </h3>
                        </div>
                        <p className="text-lg text-muted-foreground">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Action Button */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button
              onClick={handleStartLeadGen}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-10 py-6 text-lg"
              size="lg"
            >
              Создать первый заказ
              <ArrowRight className="ml-3" size={20} />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center space-y-4 mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Отзывы клиентов
            </h2>
            <p className="text-xl text-muted-foreground">
              Узнайте, что говорят о нас наши пользователи
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <Card className="p-8 text-center">
              <CardContent className="space-y-6">
                <div className="flex justify-center space-x-1">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-orange-500 text-orange-500" />
                  ))}
                </div>
                <blockquote className="text-xl md:text-2xl text-foreground italic">
                  "{testimonials[activeTestimonial].text}"
                </blockquote>
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonials[activeTestimonial].name}
                  </div>
                  <div className="text-muted-foreground">
                    {testimonials[activeTestimonial].company}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial Navigation */}
            <div className="flex justify-center space-x-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === activeTestimonial ? 'bg-orange-500' : 'bg-muted'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">
                Готовы начать?
              </h2>
              <p className="text-xl text-orange-100">
                Получите первые лиды уже сегодня. Без длительных настроек и сложных интеграций.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <Gift size={32} />
                <span className="text-2xl font-bold">
                  Специальное предложение!
                </span>
              </div>
              <p className="text-lg text-orange-100">
                50 лидов бесплатно при первом пополнении от 5000₽
              </p>
              <div className="flex items-center justify-center space-x-2 text-orange-200 text-sm mt-2">
                <Clock size={16} />
                <span>Предложение действует до конца недели</span>
              </div>
            </div>

            <Button
              onClick={onGetStarted}
              className="bg-white text-orange-600 hover:bg-gray-100 px-10 py-6 text-lg font-semibold"
              size="lg"
            >
              <Zap className="mr-2" size={20} />
              Начать сейчас
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}