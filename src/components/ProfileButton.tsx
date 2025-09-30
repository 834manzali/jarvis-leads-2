import { motion } from 'motion/react';
import { useAppStore } from '../store/appStore';
import { useAudio } from '../services/audioService';

interface ProfileButtonProps {
  className?: string;
}

export function ProfileButton({ className = '' }: ProfileButtonProps) {
  const { auth, chatSessions, navigateToScreen } = useAppStore();
  const { playSound } = useAudio();

  const getInitials = () => {
    if (auth.user?.name) {
      return auth.user.name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }
    if (auth.user?.email) {
      return auth.user.email[0].toUpperCase();
    }
    return 'U';
  };

  // Подсчитываем общее количество непрочитанных сообщений
  const unreadCount = chatSessions.reduce((total, session) => {
    return total + session.messages.filter(msg => !msg.isRead && msg.role === 'assistant').length;
  }, 0);

  return (
    <motion.button
      className={`
        w-10 h-10 rounded-full bg-gradient-to-br from-muted to-accent
        border border-border/50 flex items-center justify-center
        text-foreground relative overflow-hidden
        hover:border-border/50 hover:shadow-lg hover:shadow-muted/20
        transition-all duration-300 backdrop-blur-sm
        ${className}
      `}
      onClick={() => {
        // ASMR Pop Up sound
        playSound('profile_popup');
        
        // Haptic feedback
        if ('vibrate' in navigator) {
          navigator.vibrate(30);
        }
        navigateToScreen('history');
      }}
      whileHover={{ 
        scale: 1.05,
        transition: { type: "spring", duration: 0.2 }
      }}
      whileTap={{ 
        scale: 0.95,
        transition: { type: "spring", duration: 0.1 }
      }}
    >
      {/* Только инициалы (имя, фамилия, почта) */}
      <span className="text-sm font-medium tracking-wide relative z-10">
        {getInitials()}
      </span>
      
      {/* Subtle glow effect - ограничен границами кнопки */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-foreground/10 to-transparent opacity-50" />
      
      {/* Hover shimmer effect */}
      <motion.div
        className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-foreground/10 to-transparent"
        initial={{ x: '-100%' }}
        whileHover={{
          x: '100%',
          transition: { duration: 0.6, ease: "easeInOut" }
        }}
      />
      
      {/* Индикатор непрочитанных сообщений */}
      {unreadCount > 0 && (
        <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-orange-500 rounded-full flex items-center justify-center">
          {unreadCount > 9 && (
            <span className="text-[8px] text-white font-medium">9+</span>
          )}
        </div>
      )}
    </motion.button>
  );
}