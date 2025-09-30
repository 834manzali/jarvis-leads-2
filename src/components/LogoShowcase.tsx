import { useState } from 'react';
import { motion } from 'motion/react';
import { JarvisLeadsLogo } from './JarvisLeadsLogo';
import { WelcomeScreen } from './WelcomeScreen';
import { WelcomeLoadingFallback } from './WelcomeLoadingFallback';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export function LogoShowcase() {
  const [showWelcome, setShowWelcome] = useState(false);
  const [showLoading, setShowLoading] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Jarvis Leads Logo Showcase</h1>
          <p className="text-gray-400">Демонстрация различных вариантов логотипа со свечением</p>
        </div>

        {/* Logo Variations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Basic Logo */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white text-center">Базовый логотип</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center py-8">
              <JarvisLeadsLogo size="lg" />
            </CardContent>
          </Card>

          {/* Logo with Glow */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white text-center">Логотип со свечением</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center py-8">
              <JarvisLeadsLogo size="lg" withGlow={true} />
            </CardContent>
          </Card>

          {/* Animated Logo with Glow */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white text-center">Анимированный + свечение</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center py-8">
              <JarvisLeadsLogo size="lg" withGlow={true} animated={true} />
            </CardContent>
          </Card>

          {/* Icon Only */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white text-center">Только иконка</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center py-8">
              <JarvisLeadsLogo size="lg" showText={false} withGlow={true} animated={true} />
            </CardContent>
          </Card>

          {/* Small Size */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white text-center">Маленький размер</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center py-8">
              <JarvisLeadsLogo size="sm" withGlow={true} animated={true} />
            </CardContent>
          </Card>

          {/* Medium Size */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white text-center">Средний размер</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center py-8">
              <JarvisLeadsLogo size="md" withGlow={true} animated={true} />
            </CardContent>
          </Card>
        </div>

        {/* Welcome Screen Demos */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white text-center">Приветственные экраны</h2>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => setShowWelcome(true)}
              className="bg-orange-600 hover:bg-orange-700 text-white"
            >
              Показать экран приветствия
            </Button>
            
            <Button 
              onClick={() => setShowLoading(!showLoading)}
              variant="outline"
              className="border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white"
            >
              {showLoading ? 'Скрыть' : 'Показать'} загрузку с логотипом
            </Button>
          </div>

          {/* Loading Demo */}
          {showLoading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800/30 rounded-lg p-8"
            >
              <WelcomeLoadingFallback />
            </motion.div>
          )}
        </div>

        {/* CSS Effects Demo */}
        <Card className="bg-gray-800/50 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white text-center">CSS Эффекты</CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="flex flex-col items-center space-y-4">
              <p className="text-gray-400 text-center">Голографический эффект + пульсация</p>
              <div className="logo-holographic welcome-glow">
                <JarvisLeadsLogo size="lg" withGlow={true} />
              </div>
            </div>

            <div className="flex flex-col items-center space-y-4">
              <p className="text-gray-400 text-center">Только пульсация</p>
              <div className="logo-glow">
                <JarvisLeadsLogo size="lg" withGlow={true} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Color Variations */}
        <Card className="bg-gray-800/50 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white text-center">Цветовые вариации</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center space-y-2">
              <p className="text-gray-400 text-sm">Стандартный оранжевый</p>
              <JarvisLeadsLogo size="md" withGlow={true} animated={true} />
            </div>
            
            <div className="flex flex-col items-center space-y-2">
              <p className="text-gray-400 text-sm">С интенсивным свечением</p>
              <div className="welcome-glow">
                <JarvisLeadsLogo size="md" withGlow={true} animated={true} />
              </div>
            </div>
            
            <div className="flex flex-col items-center space-y-2">
              <p className="text-gray-400 text-sm">Голографический</p>
              <div className="logo-holographic">
                <JarvisLeadsLogo size="md" withGlow={true} animated={true} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Welcome Screen Modal */}
      {showWelcome && (
        <WelcomeScreen onComplete={() => setShowWelcome(false)} />
      )}
    </div>
  );
}