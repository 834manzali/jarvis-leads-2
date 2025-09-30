import { toast } from 'sonner@2.0.3';

export interface AppNotification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'ai-update' | 'voice-tip';
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  actionLabel?: string;
  actionCallback?: () => void;
  autoClose?: boolean;
  duration?: number;
  icon?: string;
  category?: 'system' | 'ai' | 'voice' | 'chat' | 'browser' | 'settings';
}

class NotificationService {
  private notifications: AppNotification[] = [];
  private listeners: Array<(notifications: AppNotification[]) => void> = [];
  private settings = {
    enabled: true,
    showDesktop: true,
    playSound: true,
    categories: {
      system: true,
      ai: true,
      voice: true,
      chat: true,
      browser: true,
      settings: true
    }
  };

  constructor() {
    this.loadNotifications();
    this.loadSettings();
  }

  // Показать уведомление
  show(notification: Omit<AppNotification, 'id' | 'timestamp' | 'isRead'>): string {
    if (!this.settings.enabled || !this.isCategoryEnabled(notification.category)) {
      return '';
    }

    const id = Date.now().toString();
    const newNotification: AppNotification = {
      ...notification,
      id,
      timestamp: new Date(),
      isRead: false,
      autoClose: notification.autoClose !== false,
      duration: notification.duration || 4000
    };

    // Добавляем в историю
    this.notifications.unshift(newNotification);
    
    // Ограничиваем количество уведомлений
    if (this.notifications.length > 100) {
      this.notifications = this.notifications.slice(0, 100);
    }

    this.saveNotifications();
    this.notifyListeners();

    // Показываем toast уведомление
    this.showToast(newNotification);

    return id;
  }

  // Показать toast с правильным стилем
  private showToast(notification: AppNotification) {
    const toastOptions = {
      duration: notification.autoClose ? notification.duration : Infinity,
      action: notification.actionLabel && notification.actionCallback ? {
        label: notification.actionLabel,
        onClick: notification.actionCallback
      } : undefined
    };

    switch (notification.type) {
      case 'success':
        toast.success(notification.title, {
          description: notification.message,
          ...toastOptions
        });
        break;
      case 'error':
        toast.error(notification.title, {
          description: notification.message,
          ...toastOptions
        });
        break;
      case 'warning':
        toast.warning(notification.title, {
          description: notification.message,
          ...toastOptions
        });
        break;
      case 'ai-update':
        toast(notification.title, {
          description: notification.message,
          icon: '🤖',
          ...toastOptions
        });
        break;
      case 'voice-tip':
        toast(notification.title, {
          description: notification.message,
          icon: '🎤',
          ...toastOptions
        });
        break;
      default:
        toast(notification.title, {
          description: notification.message,
          ...toastOptions
        });
        break;
    }
  }

  // Быстрые методы для разных типов уведомлений
  success(title: string, message: string, options?: Partial<AppNotification>) {
    return this.show({
      type: 'success',
      title,
      message,
      category: 'system',
      ...options
    });
  }

  error(title: string, message: string, options?: Partial<AppNotification>) {
    return this.show({
      type: 'error',
      title,
      message,
      category: 'system',
      ...options
    });
  }

  warning(title: string, message: string, options?: Partial<AppNotification>) {
    return this.show({
      type: 'warning',
      title,
      message,
      category: 'system',
      ...options
    });
  }

  info(title: string, message: string, options?: Partial<AppNotification>) {
    return this.show({
      type: 'info',
      title,
      message,
      category: 'system',
      ...options
    });
  }

  aiUpdate(title: string, message: string, options?: Partial<AppNotification>) {
    return this.show({
      type: 'ai-update',
      title,
      message,
      category: 'ai',
      ...options
    });
  }

  voiceTip(title: string, message: string, options?: Partial<AppNotification>) {
    return this.show({
      type: 'voice-tip',
      title,
      message,
      category: 'voice',
      ...options
    });
  }

  // Отметить уведомление как прочитанное
  markAsRead(id: string) {
    const notification = this.notifications.find(n => n.id === id);
    if (notification) {
      notification.isRead = true;
      this.saveNotifications();
      this.notifyListeners();
    }
  }

  // Отметить все как прочитанные
  markAllAsRead() {
    this.notifications.forEach(n => n.isRead = true);
    this.saveNotifications();
    this.notifyListeners();
  }

  // Удалить уведомление
  remove(id: string) {
    this.notifications = this.notifications.filter(n => n.id !== id);
    this.saveNotifications();
    this.notifyListeners();
  }

  // Очистить все уведомления
  clear() {
    this.notifications = [];
    this.saveNotifications();
    this.notifyListeners();
  }

  // Получить все уведомления
  getAll(): AppNotification[] {
    return [...this.notifications];
  }

  // Получить непрочитанные уведомления
  getUnread(): AppNotification[] {
    return this.notifications.filter(n => !n.isRead);
  }

  // Получить количество непрочитанных
  getUnreadCount(): number {
    return this.getUnread().length;
  }

  // Подписка на изменения
  subscribe(listener: (notifications: AppNotification[]) => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  // Уведомление слушателей
  private notifyListeners() {
    this.listeners.forEach(listener => listener([...this.notifications]));
  }

  // Проверка включена ли категория
  private isCategoryEnabled(category?: string): boolean {
    if (!category) return true;
    return this.settings.categories[category as keyof typeof this.settings.categories] !== false;
  }

  // Обновить настройки
  updateSettings(newSettings: Partial<typeof this.settings>) {
    this.settings = { ...this.settings, ...newSettings };
    this.saveSettings();
  }

  // Получить настройки
  getSettings() {
    return { ...this.settings };
  }

  // Сохранение в localStorage
  private saveNotifications() {
    try {
      localStorage.setItem('jarvis-notifications', JSON.stringify(this.notifications));
    } catch (error) {
      console.error('Failed to save notifications:', error);
    }
  }

  private loadNotifications() {
    try {
      const saved = localStorage.getItem('jarvis-notifications');
      if (saved) {
        const notifications = JSON.parse(saved);
        this.notifications = notifications.map((n: any) => ({
          ...n,
          timestamp: new Date(n.timestamp)
        }));
      }
    } catch (error) {
      console.error('Failed to load notifications:', error);
    }
  }

  private saveSettings() {
    try {
      localStorage.setItem('jarvis-notification-settings', JSON.stringify(this.settings));
    } catch (error) {
      console.error('Failed to save notification settings:', error);
    }
  }

  private loadSettings() {
    try {
      const saved = localStorage.getItem('jarvis-notification-settings');
      if (saved) {
        this.settings = { ...this.settings, ...JSON.parse(saved) };
      }
    } catch (error) {
      console.error('Failed to load notification settings:', error);
    }
  }
}

// Экспортируем синглтон
export const notificationService = new NotificationService();

// Хук для использования в компонентах
export function useNotifications() {
  return notificationService;
}