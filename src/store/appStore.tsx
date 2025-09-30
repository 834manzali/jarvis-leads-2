import { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { AppState, AppEvent, AppMode, Screen, VoiceState, QuickAction, ChatSession, ChatMessage, MessageFile, ContentGroup, AgentAction, BrowserTab } from '../types';
import { analyticsService } from '../services/analyticsService';
import { notificationService } from '../services/notificationService';

// Default Quick Actions (LeadGen focused)
const defaultQuickActions: QuickAction[] = [
  {
    id: 'generate-leads',
    title: 'Генерация лидов',
    description: 'Найти новых потенциальных клиентов',
    command: 'generate_leads',
    icon: 'Users',
    isCustom: false,
    category: 'LeadGen'
  },
  {
    id: 'analyze-market',
    title: 'Анализ рынка',
    description: 'Проанализировать целевую аудиторию',
    command: 'analyze_market',
    icon: 'TrendingUp',
    isCustom: false,
    category: 'Analytics'
  }
];

// Load saved settings from localStorage
const loadSavedSettings = () => {
  try {
    const saved = localStorage.getItem('jarvis-settings');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error('Failed to load saved settings:', error);
  }
  return {
    theme: 'dark',
    language: 'ru',
    voiceEnabled: true,
    notifications: true,
    audioEnabled: true,
    audioVolume: 0.3
  };
};

// Load saved quick actions from localStorage
const loadSavedQuickActions = (): QuickAction[] => {
  try {
    const saved = localStorage.getItem('jarvis-quick-actions');
    if (saved) {
      const actions = JSON.parse(saved);
      // Возвращаем только пользовательские действия, дефолтные добавим отдельно
      return actions.filter((action: QuickAction) => action.isCustom);
    }
  } catch (error) {
    console.error('Failed to load saved quick actions:', error);
  }
  return [];
};

// Save quick actions to localStorage (только пользовательские)
const saveQuickActions = (actions: QuickAction[]) => {
  try {
    const customActions = actions.filter(action => action.isCustom);
    localStorage.setItem('jarvis-quick-actions', JSON.stringify(customActions));
  } catch (error) {
    console.error('Failed to save quick actions:', error);
  }
};

// Load saved chat sessions from localStorage
const loadSavedChatSessions = (): ChatSession[] => {
  try {
    const saved = localStorage.getItem('jarvis-chat-sessions');
    if (saved) {
      const sessions = JSON.parse(saved);
      // Convert date strings back to Date objects
      return sessions.map((session: any) => ({
        ...session,
        createdAt: new Date(session.createdAt),
        updatedAt: new Date(session.updatedAt),
        messages: session.messages.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp),
          isRead: msg.isRead !== undefined ? msg.isRead : true // По умолчанию старые сообщения считаются прочитанными
        }))
      }));
    }
  } catch (error) {
    console.error('Failed to load saved chat sessions:', error);
  }
  return [];
};

// Save chat sessions to localStorage
const saveChatSessions = (sessions: ChatSession[]) => {
  try {
    localStorage.setItem('jarvis-chat-sessions', JSON.stringify(sessions));
  } catch (error) {
    console.error('Failed to save chat sessions:', error);
  }
};

// Load saved browser tabs from localStorage
const loadSavedTabs = (): BrowserTab[] => {
  try {
    const saved = localStorage.getItem('jarvis-browser-tabs');
    if (saved) {
      const tabs = JSON.parse(saved);
      return tabs.map((tab: any) => ({
        ...tab,
        createdAt: new Date(tab.createdAt),
        updatedAt: new Date(tab.updatedAt)
      }));
    }
  } catch (error) {
    console.error('Failed to load saved tabs:', error);
  }
  return [];
};

// Save browser tabs to localStorage
const saveBrowserTabs = (tabs: BrowserTab[]) => {
  try {
    localStorage.setItem('jarvis-browser-tabs', JSON.stringify(tabs));
  } catch (error) {
    console.error('Failed to save browser tabs:', error);
  }
};

// Create default tab for each mode
const createDefaultTab = (mode: AppMode): BrowserTab => {
  const defaultUrls = {
    'leadgen': 'https://www.google.com'
  };

  return {
    id: Date.now().toString(),
    url: defaultUrls[mode],
    title: 'LeadGen',
    loading: false,
    canGoBack: false,
    canGoForward: false,
    history: [defaultUrls[mode]],
    historyIndex: 0,
    mode,
    createdAt: new Date(),
    updatedAt: new Date()
  };
};

// Check if this is the first launch
const isFirstLaunch = () => {
  try {
    const hasLaunched = localStorage.getItem('jarvis-launched');
    return !hasLaunched;
  } catch (error) {
    console.error('Failed to check first launch:', error);
    return true;
  }
};

// Mark app as launched
const markAsLaunched = () => {
  try {
    localStorage.setItem('jarvis-launched', 'true');
  } catch (error) {
    console.error('Failed to mark as launched:', error);
  }
};

const initialState: AppState = {
  currentScreen: 'landing',
  currentMode: 'leadgen', // По умолчанию LeadGen режим
  voiceState: 'idle',
  auth: {
    isAuthenticated: false,
    user: null,
    loading: false
  },
  settings: loadSavedSettings(),
  quickActions: [...defaultQuickActions, ...loadSavedQuickActions()],
  chatSessions: loadSavedChatSessions(),
  browser: {
    tabs: loadSavedTabs(),
    activeTabId: undefined,
    favorites: []
  },
  loading: false,
  isFirstLaunch: isFirstLaunch()
};

interface AppStore extends AppState {
  dispatch: (event: AppEvent) => void;
  
  // Helper methods
  navigateToScreen: (screen: Screen) => void;
  switchMode: (mode: AppMode) => void;
  activateVoice: () => void;
  deactivateVoice: () => void;
  addQuickAction: (action: Omit<QuickAction, 'id'>) => void;
  removeQuickAction: (actionId: string) => void;
  executeQuickAction: (actionId: string) => void;
  sendMessage: (content: string, type: 'text' | 'voice', role?: 'user' | 'assistant', files?: MessageFile[], contentGroups?: ContentGroup[], sources?: Array<{ title: string; url: string; favicon?: string }>, relatedQuestions?: string[], agentActions?: AgentAction[], agentExecuting?: boolean, executionProgress?: number) => void;
  login: (user: any) => void;
  logout: () => void;
  markLaunchComplete: () => void;
  createNewChat: () => void;
  
  // Browser tab methods
  createTab: (mode: AppMode, url?: string) => void;
  closeTab: (tabId: string) => void;
  switchTab: (tabId: string) => void;
  updateTab: (tabId: string, updates: Partial<Pick<BrowserTab, 'url' | 'title' | 'favicon' | 'loading' | 'canGoBack' | 'canGoForward'>>) => void;
  navigateTab: (tabId: string, url: string) => void;
  getActiveTab: () => BrowserTab | undefined;
}

const AppContext = createContext<AppStore | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);

  // Initialize analytics on app start
  useEffect(() => {
    if (state.auth.isAuthenticated) {
      // Show welcome notification for new users
      if (state.isFirstLaunch) {
        setTimeout(() => {
          notificationService.success(
            'Добро пожаловать в Jarvis!',
            'Ваш персональный AI-браузер готов к работе',
            {
              category: 'system',
              actionLabel: 'Узнать больше',
              actionCallback: () => {
                // Navigate to onboarding or help
              }
            }
          );
        }, 2000);
      } else {
        // Welcome back notification
        notificationService.info(
          'Добро пожаловать обратно!',
          'Jarvis готов помочь вам в работе',
          {
            category: 'system',
            autoClose: true,
            duration: 3000
          }
        );
      }
    }

    // End session when app is closed
    return () => {
      analyticsService.endSession();
    };
  }, [state.auth.isAuthenticated, state.isFirstLaunch]);

  const dispatch = useCallback((event: AppEvent) => {
    setState(currentState => {
      switch (event.type) {
        case 'NAVIGATE_TO_SCREEN':
          return { 
            ...currentState, 
            currentScreen: event.screen,
            voiceState: 'idle' // Сброс голосового состояния при навигации
          };
          
        case 'SWITCH_MODE':
          // Track mode change in analytics
          analyticsService.startModeTracking(event.mode);
          
          // При смене режима сбрасываем текущую сессию и ищем подходящую вкладку
          const compatibleTab = currentState.browser.tabs.find(tab => tab.mode === event.mode);
          
          return { 
            ...currentState, 
            currentMode: event.mode,
            currentSession: undefined,
            browser: {
              ...currentState.browser,
              activeTabId: compatibleTab?.id || currentState.browser.activeTabId
            }
          };
          
        case 'SET_MODE':
          // Просто меняем режим без сброса сессии
          return { 
            ...currentState, 
            currentMode: event.mode
          };
          
        case 'ACTIVATE_VOICE':
          return { ...currentState, voiceState: 'listening' };
          
        case 'DEACTIVATE_VOICE':
          return { ...currentState, voiceState: 'idle' };
          
        case 'LOGIN':
          return { 
            ...currentState,
            auth: { ...currentState.auth, isAuthenticated: true, user: event.credentials },
            currentScreen: 'dashboard',
            voiceState: 'idle' // Сброс голосового состояния при логине
          };
          
        case 'MARK_LAUNCH_COMPLETE':
          markAsLaunched();
          return { 
            ...currentState,
            isFirstLaunch: false
          };
          
        case 'LOGOUT':
          // При выходе очищаем чаты только в памяти, но сохраняем в localStorage
          return { 
            ...currentState,
            auth: { isAuthenticated: false, user: null, loading: false },
            currentScreen: 'auth',
            currentSession: undefined,
            voiceState: 'idle' // Сброс голосового состояния при выходе
          };
          
        case 'ADD_QUICK_ACTION':
          const newAction: QuickAction = {
            ...event.action,
            id: Date.now().toString(),
            isCustom: true
          };
          const updatedActions = [...currentState.quickActions, newAction];
          saveQuickActions(updatedActions);
          return { 
            ...currentState,
            quickActions: updatedActions 
          };
          
        case 'REMOVE_QUICK_ACTION':
          const filteredActions = currentState.quickActions.filter(a => a.id !== event.actionId);
          saveQuickActions(filteredActions);
          return { 
            ...currentState,
            quickActions: filteredActions 
          };
          
        case 'SEND_MESSAGE':
          let currentSession = currentState.currentSession;
          const messageRole = event.role || 'user'; // По умолчанию роль пользователя
          
          // Track message in analytics
          if (messageRole === 'user') {
            analyticsService.trackMessage(event.messageType, event.content, messageRole);
          }
          
          // Если нет текущей сессии и это сообщение пользователя, создаем новую сессию
          if (!currentSession && messageRole === 'user') {
            currentSession = {
              id: Date.now().toString(),
              title: event.content.slice(0, 50) + (event.content.length > 50 ? '...' : ''),
              messages: [],
              mode: currentState.currentMode,
              createdAt: new Date(),
              updatedAt: new Date()
            };
            
            // Track new chat creation
            analyticsService.trackChatCreated();
          }
          
          // Если все еще нет сессии, создаем временную для любых сообщений
          if (!currentSession) {
            currentSession = {
              id: Date.now().toString(),
              title: 'Новый чат',
              messages: [],
              mode: currentState.currentMode,
              createdAt: new Date(),
              updatedAt: new Date()
            };
          }
          
          const newMessage: ChatMessage = {
            id: Date.now().toString(),
            content: event.content,
            timestamp: new Date(),
            role: messageRole,
            type: event.messageType,
            isRead: messageRole === 'user', // Сообщения пользователя автоматически помечаются как прочитанные
            files: event.files,
            contentGroups: event.contentGroups,
            sources: event.sources,
            relatedQuestions: event.relatedQuestions,
            agentActions: event.agentActions,
            agentExecuting: event.agentExecuting,
            executionProgress: event.executionProgress
          };
          
          const updatedSession = {
            ...currentSession,
            messages: [...currentSession.messages, newMessage],
            updatedAt: new Date()
          };
          
          const updatedSessions = currentState.currentSession 
            ? currentState.chatSessions.map(s => s.id === currentSession!.id ? updatedSession : s)
            : [...currentState.chatSessions, updatedSession];
          
          // Сохраняем сессии в localStorage
          saveChatSessions(updatedSessions);
          
          return {
            ...currentState,
            currentSession: updatedSession,
            chatSessions: updatedSessions
          };
          
        case 'SET_CURRENT_SESSION':
          return { ...currentState, currentSession: event.session };
          
        case 'DELETE_SESSION':
          const filteredSessions = currentState.chatSessions.filter(s => s.id !== event.sessionId);
          saveChatSessions(filteredSessions);
          
          return { 
            ...currentState,
            chatSessions: filteredSessions,
            currentSession: currentState.currentSession?.id === event.sessionId ? undefined : currentState.currentSession
          };
          
        case 'UPDATE_SETTINGS':
          const newSettings = { ...currentState.settings, ...event.settings };
          // Save settings to localStorage
          try {
            localStorage.setItem('jarvis-settings', JSON.stringify(newSettings));
          } catch (error) {
            console.error('Failed to save settings:', error);
          }
          return { 
            ...currentState,
            settings: newSettings
          };
          
        case 'NAVIGATE_BROWSER':
          // Находим или создаем активную вкладку для навигации
          let activeTab = currentState.browser.tabs.find(tab => tab.id === currentState.browser.activeTabId);
          if (!activeTab) {
            // Создаем новую вкладку если нет активной
            activeTab = createDefaultTab(currentState.currentMode);
            activeTab.url = event.url;
            activeTab.loading = true;
          }
          
          const updatedTabs = currentState.browser.tabs.find(tab => tab.id === activeTab!.id)
            ? currentState.browser.tabs.map(tab => 
                tab.id === activeTab!.id 
                  ? { ...tab, url: event.url, loading: true, updatedAt: new Date() }
                  : tab
              )
            : [...currentState.browser.tabs, activeTab];
          
          const updatedBrowser = {
            ...currentState.browser,
            tabs: updatedTabs,
            activeTabId: activeTab.id
          };
          
          saveBrowserTabs(updatedTabs);
          
          return { 
            ...currentState,
            browser: updatedBrowser,
            currentScreen: 'browser',
            voiceState: 'idle' // Сброс голосового состояния при переходе в браузер
          };
          
        case 'CREATE_TAB':
          const newTab = event.url 
            ? { ...createDefaultTab(event.mode), url: event.url }
            : createDefaultTab(event.mode);
          
          // Track tab creation
          analyticsService.trackTabCreated();
          
          const tabsWithNew = [...currentState.browser.tabs, newTab];
          saveBrowserTabs(tabsWithNew);
          
          return {
            ...currentState,
            browser: {
              ...currentState.browser,
              tabs: tabsWithNew,
              activeTabId: newTab.id
            }
          };
          
        case 'CLOSE_TAB':
          const filteredTabs = currentState.browser.tabs.filter(tab => tab.id !== event.tabId);
          const newActiveTabId = currentState.browser.activeTabId === event.tabId
            ? (filteredTabs.length > 0 ? filteredTabs[filteredTabs.length - 1].id : undefined)
            : currentState.browser.activeTabId;
          
          saveBrowserTabs(filteredTabs);
          
          return {
            ...currentState,
            browser: {
              ...currentState.browser,
              tabs: filteredTabs,
              activeTabId: newActiveTabId
            }
          };
          
        case 'SWITCH_TAB':
          return {
            ...currentState,
            browser: {
              ...currentState.browser,
              activeTabId: event.tabId
            }
          };
          
        case 'UPDATE_TAB':
          const updatedTabsList = currentState.browser.tabs.map(tab =>
            tab.id === event.tabId
              ? { ...tab, ...event.updates, updatedAt: new Date() }
              : tab
          );
          
          saveBrowserTabs(updatedTabsList);
          
          return {
            ...currentState,
            browser: {
              ...currentState.browser,
              tabs: updatedTabsList
            }
          };
          
        case 'NAVIGATE_TAB':
          // Track navigation
          analyticsService.trackNavigation(event.url);
          
          const navigatedTabs = currentState.browser.tabs.map(tab => {
            if (tab.id === event.tabId) {
              const newHistory = [...tab.history.slice(0, tab.historyIndex + 1), event.url];
              return {
                ...tab,
                url: event.url,
                loading: true,
                history: newHistory,
                historyIndex: newHistory.length - 1,
                canGoBack: newHistory.length > 1,
                canGoForward: false,
                updatedAt: new Date()
              };
            }
            return tab;
          });
          
          saveBrowserTabs(navigatedTabs);
          
          return {
            ...currentState,
            browser: {
              ...currentState.browser,
              tabs: navigatedTabs
            }
          };
          
        case 'SET_LOADING':
          return { ...currentState, loading: event.loading };
          
        case 'SET_ERROR':
          return { ...currentState, error: event.error };
          
        case 'MARK_MESSAGES_READ':
          const updatedSessionsRead = currentState.chatSessions.map(session => {
            if (session.id === event.sessionId) {
              return {
                ...session,
                messages: session.messages.map(msg => ({ ...msg, isRead: true }))
              };
            }
            return session;
          });
          
          // Обновляем текущую сессию если она совпадает
          const updatedCurrentSession = currentState.currentSession?.id === event.sessionId
            ? {
                ...currentState.currentSession,
                messages: currentState.currentSession.messages.map(msg => ({ ...msg, isRead: true }))
              }
            : currentState.currentSession;
          
          // Сохраняем обновленные сессии
          saveChatSessions(updatedSessionsRead);
          
          return {
            ...currentState,
            chatSessions: updatedSessionsRead,
            currentSession: updatedCurrentSession
          };

        case 'MARK_LAUNCH_COMPLETE':
          // Mark the app as launched and navigate to dashboard screen
          markAsLaunched();
          // Also mark LeadGen welcome as seen since system onboarding covers LeadGen
          try {
            localStorage.setItem('jarvis-leadgen-welcome-seen', 'true');
          } catch (error) {
            console.error('Failed to mark LeadGen welcome as seen:', error);
          }
          return {
            ...currentState,
            isFirstLaunch: false,
            currentScreen: 'dashboard'
          };
          
        default:
          return currentState;
      }
    });
  }, []);

  // Helper methods
  const navigateToScreen = useCallback((screen: Screen) => {
    dispatch({ type: 'NAVIGATE_TO_SCREEN', screen });
  }, [dispatch]);

  const switchMode = useCallback((mode: AppMode) => {
    dispatch({ type: 'SWITCH_MODE', mode });
  }, [dispatch]);

  const activateVoice = useCallback(() => {
    dispatch({ type: 'ACTIVATE_VOICE' });
  }, [dispatch]);

  const deactivateVoice = useCallback(() => {
    dispatch({ type: 'DEACTIVATE_VOICE' });
  }, [dispatch]);

  const addQuickAction = useCallback((action: Omit<QuickAction, 'id'>) => {
    dispatch({ type: 'ADD_QUICK_ACTION', action });
  }, [dispatch]);

  const removeQuickAction = useCallback((actionId: string) => {
    dispatch({ type: 'REMOVE_QUICK_ACTION', actionId });
  }, [dispatch]);

  const executeQuickAction = useCallback((actionId: string) => {
    dispatch({ type: 'EXECUTE_QUICK_ACTION', actionId });
  }, [dispatch]);

  const sendMessage = useCallback((content: string, type: 'text' | 'voice', role?: 'user' | 'assistant', files?: MessageFile[], contentGroups?: ContentGroup[], sources?: Array<{ title: string; url: string; favicon?: string }>, relatedQuestions?: string[], agentActions?: AgentAction[], agentExecuting?: boolean, executionProgress?: number) => {
    dispatch({ type: 'SEND_MESSAGE', content, messageType: type, role, files, contentGroups, sources, relatedQuestions, agentActions, agentExecuting, executionProgress });
    
    // Для режима ai-browser не генерируем автоматические ответы - 
    // их обрабатывает BrowserScreen через aiService.generateAgentResponse
    // Для других режимов генерируем простые ответы
    if ((role || 'user') === 'user' && state.currentMode !== 'ai-browser') {
      console.log('Отправка сообщения пользователя:', content, 'в режиме:', state.currentMode);
      
      setTimeout(() => {
        let response = '';
        
        if (state.currentMode === 'ask') {
          const askResponses = [
            'Понял ваш вопрос. Анализирую...',
            'Ищу лучший ответ на ваш запрос...',
            'Обрабатываю информацию...',
            'Готовлю развернутый ответ...',
            'Анализирую данные для вашего запроса...'
          ];
          response = askResponses[Math.floor(Math.random() * askResponses.length)];
        } else if (state.currentMode === 'google') {
          const googleResponses = [
            'Выполняю поиск в Google...',
            'Ищу релевантную информацию...',
            'Обрабатываю результаты поиска...',
            'Анализирую найденные данные...',
            'Готовлю результаты поиска...'
          ];
          response = googleResponses[Math.floor(Math.random() * googleResponses.length)];
        } else {
          // Общие ответы для других режимов
          const generalResponses = [
            'Понял ваш запрос. Выполняю...',
            'Анализирую информацию...',
            'Готово! Вот результат:',
            'Обрабатываю данные...',
            'Ищу наилучшее решение...',
            'Выполнено успешно!',
            'Задача выполнена.',
            'Готов к следующему запросу!'
          ];
          response = generalResponses[Math.floor(Math.random() * generalResponses.length)];
        }
        
        console.log('Отправка ответа AI:', response);
        dispatch({ type: 'SEND_MESSAGE', content: response, messageType: 'text', role: 'assistant' });
      }, 1000 + Math.random() * 2000); // Задержка от 1 до 3 секунд
    }
  }, [dispatch, state.currentMode]);

  const login = useCallback((user: any) => {
    dispatch({ type: 'LOGIN', credentials: user });
  }, [dispatch]);

  const logout = useCallback(() => {
    dispatch({ type: 'LOGOUT' });
  }, [dispatch]);

  const markLaunchComplete = useCallback(() => {
    dispatch({ type: 'MARK_LAUNCH_COMPLETE' });
  }, [dispatch]);

  // Функция для создания нового чата (сброс текущей сессии)
  const createNewChat = useCallback(() => {
    setState(currentState => ({
      ...currentState,
      currentSession: undefined
    }));
  }, []);

  // Browser tab helper methods
  const createTab = useCallback((mode: AppMode, url?: string) => {
    dispatch({ type: 'CREATE_TAB', mode, url });
  }, [dispatch]);

  const closeTab = useCallback((tabId: string) => {
    dispatch({ type: 'CLOSE_TAB', tabId });
  }, [dispatch]);

  const switchTab = useCallback((tabId: string) => {
    dispatch({ type: 'SWITCH_TAB', tabId });
  }, [dispatch]);

  const updateTab = useCallback((tabId: string, updates: Partial<Pick<BrowserTab, 'url' | 'title' | 'favicon' | 'loading' | 'canGoBack' | 'canGoForward'>>) => {
    dispatch({ type: 'UPDATE_TAB', tabId, updates });
  }, [dispatch]);

  const navigateTab = useCallback((tabId: string, url: string) => {
    dispatch({ type: 'NAVIGATE_TAB', tabId, url });
  }, [dispatch]);

  const getActiveTab = useCallback(() => {
    return state.browser.tabs.find(tab => tab.id === state.browser.activeTabId);
  }, [state.browser.tabs, state.browser.activeTabId]);

  const store: AppStore = {
    ...state,
    dispatch,
    navigateToScreen,
    switchMode,
    activateVoice,
    deactivateVoice,
    addQuickAction,
    removeQuickAction,
    executeQuickAction,
    sendMessage,
    login,
    logout,
    markLaunchComplete,
    createNewChat,
    createTab,
    closeTab,
    switchTab,
    updateTab,
    navigateTab,
    getActiveTab
  };

  return (
    <AppContext.Provider value={store}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore(): AppStore {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppStore must be used within AppProvider');
  }
  return context;
}