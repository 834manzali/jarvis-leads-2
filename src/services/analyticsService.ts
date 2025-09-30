interface UsageStats {
  // Общая статистика
  totalSessions: number;
  totalTimeSpent: number; // в миллисекундах
  firstLaunch: Date;
  lastLaunch: Date;
  
  // Статистика по режимам
  modes: {
    'ai-browser': { usage: number; timeSpent: number };
    'google': { usage: number; timeSpent: number };
    'ask': { usage: number; timeSpent: number };
  };
  
  // Статистика чатов
  chats: {
    totalMessages: number;
    totalChats: number;
    voiceMessages: number;
    textMessages: number;
    averageMessageLength: number;
    mostActiveDay: string;
  };
  
  // Статистика браузера
  browser: {
    totalTabs: number;
    totalNavigations: number;
    favoritesSaved: number;
    mostVisitedDomain: string;
  };
  
  // Статистика QuickActions
  quickActions: {
    totalUsage: number;
    mostUsedAction: string;
    customActionsCreated: number;
  };
  
  // Ежедневная статистика (последние 30 дней)
  dailyStats: Array<{
    date: string;
    sessions: number;
    timeSpent: number;
    messages: number;
    modeUsage: Record<string, number>;
  }>;
}

class AnalyticsService {
  private stats: UsageStats;
  private sessionStartTime: Date | null = null;
  private currentModeStartTime: Date | null = null;
  private currentMode: string | null = null;

  constructor() {
    this.stats = this.loadStats();
    this.initializeSession();
  }

  // Инициализация новой сессии
  private initializeSession() {
    this.sessionStartTime = new Date();
    this.stats.totalSessions++;
    this.stats.lastLaunch = new Date();
    
    // Инициализируем первый запуск если еще не был
    if (!this.stats.firstLaunch) {
      this.stats.firstLaunch = new Date();
    }
    
    this.updateDailyStats();
    this.saveStats();
  }

  // Начало отслеживания режима
  startModeTracking(mode: 'ai-browser' | 'google' | 'ask') {
    // Завершаем предыдущий режим если был
    if (this.currentMode && this.currentModeStartTime) {
      this.endModeTracking();
    }
    
    this.currentMode = mode;
    this.currentModeStartTime = new Date();
    this.stats.modes[mode].usage++;
    this.saveStats();
  }

  // Завершение отслеживания режима
  endModeTracking() {
    if (this.currentMode && this.currentModeStartTime) {
      const timeSpent = Date.now() - this.currentModeStartTime.getTime();
      this.stats.modes[this.currentMode as keyof typeof this.stats.modes].timeSpent += timeSpent;
      this.stats.totalTimeSpent += timeSpent;
      
      this.currentMode = null;
      this.currentModeStartTime = null;
      this.saveStats();
    }
  }

  // Отслеживание сообщений в чате
  trackMessage(type: 'text' | 'voice', content: string, role: 'user' | 'assistant') {
    if (role === 'user') {
      this.stats.chats.totalMessages++;
      
      if (type === 'voice') {
        this.stats.chats.voiceMessages++;
      } else {
        this.stats.chats.textMessages++;
      }
      
      // Обновляем среднюю длину сообщения
      const totalMessages = this.stats.chats.textMessages + this.stats.chats.voiceMessages;
      this.stats.chats.averageMessageLength = 
        (this.stats.chats.averageMessageLength * (totalMessages - 1) + content.length) / totalMessages;
      
      this.updateDailyStats('message');
      this.saveStats();
    }
  }

  // Отслеживание создания чата
  trackChatCreated() {
    this.stats.chats.totalChats++;
    this.saveStats();
  }

  // Отслеживание браузера
  trackTabCreated() {
    this.stats.browser.totalTabs++;
    this.saveStats();
  }

  trackNavigation(url: string) {
    this.stats.browser.totalNavigations++;
    
    // Извлекаем домен и ��бновляем статистику
    try {
      const domain = new URL(url).hostname;
      // Здесь можно добавить логику для отслеживания самого посещаемого домена
      this.stats.browser.mostVisitedDomain = domain;
    } catch (error) {
      // Игнорируем ошибки парсинга URL
    }
    
    this.saveStats();
  }

  trackFavoriteAdded() {
    this.stats.browser.favoritesSaved++;
    this.saveStats();
  }

  // Отслеживание Quick Actions
  trackQuickActionUsed(actionId: string) {
    this.stats.quickActions.totalUsage++;
    this.stats.quickActions.mostUsedAction = actionId;
    this.saveStats();
  }

  trackQuickActionCreated(category?: string) {
    this.stats.quickActions.customActionsCreated++;
    this.saveStats();
  }

  // Обновление ежедневной статистики
  private updateDailyStats(event?: 'message') {
    const today = new Date().toISOString().split('T')[0];
    let todayStats = this.stats.dailyStats.find(s => s.date === today);
    
    if (!todayStats) {
      todayStats = {
        date: today,
        sessions: 0,
        timeSpent: 0,
        messages: 0,
        modeUsage: {}
      };
      this.stats.dailyStats.push(todayStats);
    }
    
    // Увеличиваем счетчик сессий только при инициализации
    if (!event) {
      todayStats.sessions++;
    }
    
    // Увеличиваем счетчик сообщений
    if (event === 'message') {
      todayStats.messages++;
    }
    
    // Обновляем использование режима
    if (this.currentMode) {
      todayStats.modeUsage[this.currentMode] = (todayStats.modeUsage[this.currentMode] || 0) + 1;
    }
    
    // Оставляем только последние 30 дней
    this.stats.dailyStats = this.stats.dailyStats
      .filter(s => new Date(s.date) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000))
      .sort((a, b) => a.date.localeCompare(b.date));
  }

  // Завершение сессии
  endSession() {
    this.endModeTracking();
    
    if (this.sessionStartTime) {
      const sessionTime = Date.now() - this.sessionStartTime.getTime();
      this.stats.totalTimeSpent += sessionTime;
      
      // Обновляем время в ежедневной статистике
      const today = new Date().toISOString().split('T')[0];
      const todayStats = this.stats.dailyStats.find(s => s.date === today);
      if (todayStats) {
        todayStats.timeSpent += sessionTime;
      }
      
      this.sessionStartTime = null;
      this.saveStats();
    }
  }

  // Получение статистики
  getStats(): UsageStats {
    return { ...this.stats };
  }

  // Получение сводной информации
  getSummary() {
    const totalDays = Math.ceil((Date.now() - this.stats.firstLaunch.getTime()) / (24 * 60 * 60 * 1000));
    const avgSessionsPerDay = this.stats.totalSessions / Math.max(totalDays, 1);
    const avgTimePerDay = this.stats.totalTimeSpent / Math.max(totalDays, 1);
    const avgTimePerSession = this.stats.totalTimeSpent / Math.max(this.stats.totalSessions, 1);
    
    // Находим самый используемый режим
    const mostUsedMode = Object.entries(this.stats.modes)
      .reduce((a, b) => a[1].usage > b[1].usage ? a : b)[0];
    
    // Находим самый активный день за последнюю неделю
    const recentStats = this.stats.dailyStats.slice(-7);
    const mostActiveDay = recentStats.reduce((a, b) => 
      a.messages + a.sessions > b.messages + b.sessions ? a : b, 
      { date: 'Нет данных', messages: 0, sessions: 0 }
    );

    return {
      totalDays,
      avgSessionsPerDay,
      avgTimePerDay,
      avgTimePerSession,
      mostUsedMode,
      mostActiveDay: mostActiveDay.date,
      totalMessages: this.stats.chats.totalMessages,
      totalChats: this.stats.chats.totalChats,
      voiceUsagePercent: this.stats.chats.totalMessages > 0 
        ? (this.stats.chats.voiceMessages / this.stats.chats.totalMessages) * 100 
        : 0
    };
  }

  // Сброс статистики
  resetStats() {
    this.stats = this.getDefaultStats();
    this.stats.firstLaunch = new Date();
    this.saveStats();
  }

  // Экспорт статистики
  exportStats(): string {
    return JSON.stringify(this.stats, null, 2);
  }

  // Импорт статистики
  importStats(statsJson: string): boolean {
    try {
      const importedStats = JSON.parse(statsJson);
      
      // Валидация основных полей
      if (importedStats.totalSessions !== undefined && 
          importedStats.modes && 
          importedStats.chats) {
        
        this.stats = {
          ...this.getDefaultStats(),
          ...importedStats,
          firstLaunch: new Date(importedStats.firstLaunch),
          lastLaunch: new Date(importedStats.lastLaunch)
        };
        
        this.saveStats();
        return true;
      }
      return false;
    } catch (error) {
      console.error('Failed to import stats:', error);
      return false;
    }
  }

  // Получение значений по умолчанию
  private getDefaultStats(): UsageStats {
    return {
      totalSessions: 0,
      totalTimeSpent: 0,
      firstLaunch: new Date(),
      lastLaunch: new Date(),
      modes: {
        'ai-browser': { usage: 0, timeSpent: 0 },
        'google': { usage: 0, timeSpent: 0 },
        'ask': { usage: 0, timeSpent: 0 }
      },
      chats: {
        totalMessages: 0,
        totalChats: 0,
        voiceMessages: 0,
        textMessages: 0,
        averageMessageLength: 0,
        mostActiveDay: ''
      },
      browser: {
        totalTabs: 0,
        totalNavigations: 0,
        favoritesSaved: 0,
        mostVisitedDomain: ''
      },
      quickActions: {
        totalUsage: 0,
        mostUsedAction: '',
        customActionsCreated: 0
      },
      dailyStats: []
    };
  }

  // Сохранение в localStorage
  private saveStats() {
    try {
      localStorage.setItem('jarvis-usage-stats', JSON.stringify(this.stats));
    } catch (error) {
      console.error('Failed to save usage stats:', error);
    }
  }

  // Загрузка из localStorage
  private loadStats(): UsageStats {
    try {
      const saved = localStorage.getItem('jarvis-usage-stats');
      if (saved) {
        const stats = JSON.parse(saved);
        return {
          ...this.getDefaultStats(),
          ...stats,
          firstLaunch: new Date(stats.firstLaunch || Date.now()),
          lastLaunch: new Date(stats.lastLaunch || Date.now())
        };
      }
    } catch (error) {
      console.error('Failed to load usage stats:', error);
    }
    
    return this.getDefaultStats();
  }
}

// Экспортируем синглтон
export const analyticsService = new AnalyticsService();

// Хук для использования в компонентах
export function useAnalytics() {
  return analyticsService;
}