import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IPhoneMockup } from './IPhoneMockup';

interface Notification {
  id: number;
  title: string;
  message: string;
  delay: number;
}

const notifications: Notification[] = [
  {
    id: 1,
    title: "+1 лид",
    message: "какой минимальный заказ",
    delay: 2000
  },
  {
    id: 2,
    title: "+1 клиент",
    message: "хотел бы узнать что у вас по ценам",
    delay: 4000
  },
  {
    id: 3,
    title: "+1 заявка",
    message: "как к вам записаться?",
    delay: 6000
  }
];

export function PhoneNotifications({ className = "" }: { className?: string }) {
  const [activeNotifications, setActiveNotifications] = useState<number[]>([]);

  useEffect(() => {
    let timers: NodeJS.Timeout[] = [];

    const startNotificationCycle = () => {
      notifications.forEach((notification) => {
        const showTimer = setTimeout(() => {
          setActiveNotifications(prev => [...prev, notification.id]);
          
          // Remove notification after 3.5 seconds
          const hideTimer = setTimeout(() => {
            setActiveNotifications(prev => prev.filter(id => id !== notification.id));
          }, 3500);
          
          timers.push(hideTimer);
        }, notification.delay);
        
        timers.push(showTimer);
      });
    };

    // Start first cycle
    startNotificationCycle();

    // Reset and restart cycle every 18 seconds
    const resetTimer = setInterval(() => {
      setActiveNotifications([]);
      // Clear old timers
      timers.forEach(timer => clearTimeout(timer));
      timers = [];
      // Start new cycle after a brief pause
      setTimeout(startNotificationCycle, 1000);
    }, 18000);

    return () => {
      clearInterval(resetTimer);
      timers.forEach(timer => clearTimeout(timer));
    };
  }, []);

  return (
    <div className={`relative ${className}`}>
      <IPhoneMockup className="opacity-95">
        {/* Notifications Container - positioned for iPhone screen */}
        <div className="absolute top-12 left-4 right-4 z-20">
          <AnimatePresence>
            {notifications.map((notification) => (
              activeNotifications.includes(notification.id) && (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, y: -20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 400, 
                    damping: 25,
                    duration: 0.4 
                  }}
                  className="mb-3"
                >
                  {/* iPhone Notification Style */}
                  <div className="bg-white/96 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
                    <div className="p-3">
                      <div className="flex items-start space-x-3">
                        {/* App Icon */}
                        <div className="w-10 h-10 bg-gradient-to-br from-[#ff6b35] to-red-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                          <span className="text-white font-bold text-sm">J</span>
                        </div>
                        
                        {/* Notification Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <p className="text-xs font-semibold text-gray-900 truncate">
                              Jarvis Leads
                            </p>
                            <span className="text-xs text-gray-500">сейчас</span>
                          </div>
                          
                          <div className="space-y-1">
                            <p className="text-sm font-semibold text-[#ff6b35]">
                              {notification.title}
                            </p>
                            <p className="text-xs text-gray-700 leading-tight">
                              {notification.message}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Subtle bottom highlight like in iOS */}
                    <div className="h-0.5 bg-gradient-to-r from-transparent via-[#ff6b35]/30 to-transparent"></div>
                  </div>
                </motion.div>
              )
            ))}
          </AnimatePresence>
        </div>
      </IPhoneMockup>
    </div>
  );
}