import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '../store/appStore';
import { useAudio } from '../services/audioService';

interface DeviceFrameAnimationProps {
  className?: string;
}

export function DeviceFrameAnimation({ className = '' }: DeviceFrameAnimationProps) {
  const { voiceState, currentScreen, activateVoice, settings } = useAppStore();
  const [showFrame, setShowFrame] = useState(false);
  const [shakeDetected, setShakeDetected] = useState(false);
  const { playSound } = useAudio();

  // Show frame when voice is active or shake is detected
  const shouldShowFrame = voiceState !== 'idle' || shakeDetected;

  // Shake detection for voice activation
  const handleShake = useCallback((event: DeviceMotionEvent) => {
    const { accelerationIncludingGravity } = event;
    if (!accelerationIncludingGravity) return;

    const { x, y, z } = accelerationIncludingGravity;
    const acceleration = Math.sqrt(x! * x! + y! * y! + z! * z!);

    // Detect significant shake (threshold tuned for mobile devices)
    if (acceleration > 25) {
      setShakeDetected(true);
      
      // Audio and haptic feedback for shake detection
      playSound('shake_detected');
      if ('vibrate' in navigator) {
        navigator.vibrate([50, 100, 50]); // Double tap pattern
      }

      // Activate voice after shake
      if (voiceState === 'idle') {
        setTimeout(() => {
          playSound('voice_activate');
          activateVoice();
        }, 200);
      }

      // Reset shake detection after animation
      setTimeout(() => {
        setShakeDetected(false);
      }, 1000);
    }
  }, [voiceState, activateVoice]);

  // Device motion listeners
  useEffect(() => {
    if (typeof window !== 'undefined' && 'DeviceMotionEvent' in window) {
      // Request permission for iOS 13+
      const requestPermission = async () => {
        if ((DeviceMotionEvent as any).requestPermission) {
          try {
            const permission = await (DeviceMotionEvent as any).requestPermission();
            if (permission === 'granted') {
              window.addEventListener('devicemotion', handleShake);
            }
          } catch (error) {
            console.log('Device motion permission denied');
          }
        } else {
          // For non-iOS devices
          window.addEventListener('devicemotion', handleShake);
        }
      };

      requestPermission();

      return () => {
        window.removeEventListener('devicemotion', handleShake);
      };
    }
  }, [handleShake]);

  // Haptic feedback when frame appears
  useEffect(() => {
    if (shouldShowFrame && 'vibrate' in navigator) {
      navigator.vibrate(30); // Light feedback
    }
  }, [shouldShowFrame]);

  return (
    <AnimatePresence>
      {false && (
        <motion.div
          className={`
            fixed inset-0 pointer-events-none z-10
            ${className}
          `}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {/* Контурная анимация - только края экрана */}
          
          {/* Верхний край */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-1"
            initial={{ 
              background: 'linear-gradient(90deg, transparent 0%, transparent 100%)'
            }}
            animate={{ 
              background: [
                'linear-gradient(90deg, transparent 0%, rgba(255, 149, 0, 0.8) 50%, transparent 100%)',
                'linear-gradient(90deg, rgba(255, 149, 0, 0.8) 0%, rgba(255, 149, 0, 0.4) 50%, rgba(255, 149, 0, 0.8) 100%)',
                'linear-gradient(90deg, transparent 0%, rgba(255, 149, 0, 0.8) 50%, transparent 100%)'
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />

          {/* Правый край */}
          <motion.div
            className="absolute top-0 right-0 bottom-0 w-1"
            initial={{ 
              background: 'linear-gradient(180deg, transparent 0%, transparent 100%)'
            }}
            animate={{ 
              background: [
                'linear-gradient(180deg, transparent 0%, rgba(255, 149, 0, 0.8) 50%, transparent 100%)',
                'linear-gradient(180deg, rgba(255, 149, 0, 0.8) 0%, rgba(255, 149, 0, 0.4) 50%, rgba(255, 149, 0, 0.8) 100%)',
                'linear-gradient(180deg, transparent 0%, rgba(255, 149, 0, 0.8) 50%, transparent 100%)'
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.5
            }}
          />

          {/* Нижний край */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-1"
            initial={{ 
              background: 'linear-gradient(270deg, transparent 0%, transparent 100%)'
            }}
            animate={{ 
              background: [
                'linear-gradient(270deg, transparent 0%, rgba(255, 149, 0, 0.8) 50%, transparent 100%)',
                'linear-gradient(270deg, rgba(255, 149, 0, 0.8) 0%, rgba(255, 149, 0, 0.4) 50%, rgba(255, 149, 0, 0.8) 100%)',
                'linear-gradient(270deg, transparent 0%, rgba(255, 149, 0, 0.8) 50%, transparent 100%)'
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1
            }}
          />

          {/* Левый край */}
          <motion.div
            className="absolute top-0 left-0 bottom-0 w-1"
            initial={{ 
              background: 'linear-gradient(0deg, transparent 0%, transparent 100%)'
            }}
            animate={{ 
              background: [
                'linear-gradient(0deg, transparent 0%, rgba(255, 149, 0, 0.8) 50%, transparent 100%)',
                'linear-gradient(0deg, rgba(255, 149, 0, 0.8) 0%, rgba(255, 149, 0, 0.4) 50%, rgba(255, 149, 0, 0.8) 100%)',
                'linear-gradient(0deg, transparent 0%, rgba(255, 149, 0, 0.8) 50%, transparent 100%)'
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1.5
            }}
          />

          {/* Углы с плавным соединением */}
          <motion.div
            className="absolute top-0 left-0 w-4 h-4 rounded-br-xl"
            animate={{
              background: [
                'radial-gradient(circle at bottom right, rgba(255, 149, 0, 0.6) 0%, transparent 70%)',
                'radial-gradient(circle at bottom right, rgba(255, 149, 0, 0.8) 0%, transparent 70%)',
                'radial-gradient(circle at bottom right, rgba(255, 149, 0, 0.6) 0%, transparent 70%)'
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.25
            }}
          />

          <motion.div
            className="absolute top-0 right-0 w-4 h-4 rounded-bl-xl"
            animate={{
              background: [
                'radial-gradient(circle at bottom left, rgba(255, 149, 0, 0.6) 0%, transparent 70%)',
                'radial-gradient(circle at bottom left, rgba(255, 149, 0, 0.8) 0%, transparent 70%)',
                'radial-gradient(circle at bottom left, rgba(255, 149, 0, 0.6) 0%, transparent 70%)'
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 0.75
            }}
          />

          <motion.div
            className="absolute bottom-0 right-0 w-4 h-4 rounded-tl-xl"
            animate={{
              background: [
                'radial-gradient(circle at top left, rgba(255, 149, 0, 0.6) 0%, transparent 70%)',
                'radial-gradient(circle at top left, rgba(255, 149, 0, 0.8) 0%, transparent 70%)',
                'radial-gradient(circle at top left, rgba(255, 149, 0, 0.6) 0%, transparent 70%)'
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1.25
            }}
          />

          <motion.div
            className="absolute bottom-0 left-0 w-4 h-4 rounded-tr-xl"
            animate={{
              background: [
                'radial-gradient(circle at top right, rgba(255, 149, 0, 0.6) 0%, transparent 70%)',
                'radial-gradient(circle at top right, rgba(255, 149, 0, 0.8) 0%, transparent 70%)',
                'radial-gradient(circle at top right, rgba(255, 149, 0, 0.6) 0%, transparent 70%)'
              ]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1.75
            }}
          />

          {/* Дополнительная пульсация при голосовом режиме - только углы */}
          {voiceState === 'listening' && (
            <>
              <motion.div
                className="absolute top-2 left-2 w-2 h-2 bg-orange-400 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.4, 0.8, 0.4]
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              />
              <motion.div
                className="absolute top-2 right-2 w-2 h-2 bg-orange-400 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.4, 0.8, 0.4]
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.3
                }}
              />
              <motion.div
                className="absolute bottom-2 right-2 w-2 h-2 bg-orange-400 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.4, 0.8, 0.4]
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.6
                }}
              />
              <motion.div
                className="absolute bottom-2 left-2 w-2 h-2 bg-orange-400 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.4, 0.8, 0.4]
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0.9
                }}
              />
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}