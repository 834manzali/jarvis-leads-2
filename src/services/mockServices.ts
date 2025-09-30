// Mock services for AI-Jarvis functionality
import { QuickAction, ChatMessage, AIAction, User, AgentAction } from '../types';

// Mock Authentication Service
export const authService = {
  async loginWithEmail(email: string, password: string): Promise<User> {
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay
    
    return {
      id: '1',
      email,
      name: email.split('@')[0],
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      createdAt: new Date()
    };
  },

  async loginWithProvider(provider: 'google' | 'apple'): Promise<User> {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    return {
      id: Math.random().toString(36),
      email: `user@${provider}.com`,
      name: `${provider.charAt(0).toUpperCase() + provider.slice(1)} User`,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${provider}`,
      createdAt: new Date()
    };
  },

  async logout(): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 500));
  }
};

// Mock Voice Service
export const voiceService = {
  async startListening(): Promise<void> {
    console.log('🎤 Mock: Voice listening started');
    return Promise.resolve();
  },

  async stopListening(): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 2000));
    const mockResponses = [
      'Найди информацию о React',
      'Открой YouTube',
      'Переведи этот текст на английский',
      'Проанализируй эту страницу',
      'Создай резюме статьи'
    ];
    const response = mockResponses[Math.floor(Math.random() * mockResponses.length)];
    console.log('🎤 Mock: Voice recognized:', response);
    return response;
  },

  async synthesizeSpeech(text: string): Promise<void> {
    console.log('🔊 Mock: Speaking:', text);
    await new Promise(resolve => setTimeout(resolve, text.length * 50));
  }
};

// Mock AI Assistant Service
export const aiService = {
  async processCommand(command: string, mode: string): Promise<ChatMessage> {
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    
    const responses = {
      'ai-browser': [
        'Анализирую страницу... Найдено 3 основных раздела и 12 ссылок.',
        'Выполняю поиск по сайту... Найдено 5 релевантных результатов.',
        'Извлекаю данные из формы... Готово, получены все поля.'
      ],
      'google': [
        'Открываю поисковую выдачу Google...',
        'Перехожу на первый результат поиска...',
        'Выполняю поиск по изображениям...'
      ],
      'ask': [
        'Основываясь на актуальных данных, могу сказать следующее...',
        'Это интересный вопрос. Давайте разберем его по частям...',
        'Вот что я нашел по вашему запросу в последних источниках...'
      ]
    };

    const modeResponses = responses[mode as keyof typeof responses] || responses['ask'];
    const response = modeResponses[Math.floor(Math.random() * modeResponses.length)];

    // For ASK mode, create enhanced responses with sources and related questions
    let sources = [];
    let relatedQuestions = [];
    
    if (mode === 'ask') {
      sources = [
        { title: 'Wikipedia - Comprehensive Overview', url: 'https://wikipedia.org', favicon: 'https://wikipedia.org/favicon.ico' },
        { title: 'Stack Overflow - Technical Details', url: 'https://stackoverflow.com', favicon: 'https://stackoverflow.com/favicon.ico' },
        { title: 'GitHub - Code Examples', url: 'https://github.com', favicon: 'https://github.com/favicon.ico' }
      ];
      
      relatedQuestions = [
        'Как это работает на практике?',
        'Какие альтернативы существуют?',
        'Где можно найти больше примеров?',
        'Как начать изучение этой темы?'
      ];
    }

    return {
      id: Date.now().toString(),
      content: response,
      timestamp: new Date(),
      role: 'assistant',
      type: 'text',
      sources,
      relatedQuestions
    };
  },

  async generateDetailedResponse(query: string): Promise<ChatMessage> {
    await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 2000));
    
    // Create a more detailed response based on query type
    const responseTemplates = [
      {
        condition: (q: string) => q.toLowerCase().includes('react') || q.toLowerCase().includes('javascript'),
        response: `## React и современная веб-разработка

**React** — это популярная JavaScript библиотека для создания пользовательских интерфейсов, разработанная Facebook.

### Основные преимущества:
- **Компонентный подход** — переиспользуемые элементы интерфейса
- **Virtual DOM** — высокая производительность
- **Декларативный стиль** — код легче понимать и по��держивать
- **Большая экосистема** — множество готовых решений

### Основные концепции:
1. **Компоненты** — строительные блоки приложения
2. **Props** — данные, передаваемые в компоненты
3. **State** — внутреннее состояние компонента
4. **Hooks** — переиспользование логики состояния

\`\`\`jsx
function Welcome(props) {
  return <h1>Привет, {props.name}!</h1>;
}
\`\`\`

Для изучения React рекомендую начать с [официальной документации](https://react.dev) и практических проектов.`,
        sources: [
          { title: 'React Documentation', url: 'https://react.dev', favicon: '🔵' },
          { title: 'MDN Web Docs', url: 'https://developer.mozilla.org', favicon: '📚' },
          { title: 'React GitHub Repository', url: 'https://github.com/facebook/react', favicon: '⚛️' }
        ],
        relatedQuestions: [
          'Как изучить React с нуля?',
          'React vs Vue vs Angular: что выбрать?',
          'Лучшие практики разработки на React',
          'Как настроить проект на React?'
        ]
      },
      {
        condition: (q: string) => q.toLowerCase().includes('ai') || q.toLowerCase().includes('искусственный интеллект'),
        response: `## Искусственный интеллект: современное состояние

**Искусственный интеллект (AI)** — технология, позволяющая машинам выполнять задачи, обычно требующие человеческого интеллекта.

### Основные направления AI:
- **Machine Learning** — обучение на данных
- **Natural Language Processing** — понимание языка
- **Computer Vision** — анализ изображений
- **Robotics** — автономные системы

### Популярные AI модели:
| Модель | Разработчик | Область применения |
|--------|-------------|-------------------|
| GPT-4 | OpenAI | Генерация текста |
| Claude | Anthropic | Ассистент |
| BERT | Google | Понимание текста |
| DALL-E | OpenAI | Генерация изображений |

### Применение в жизни:
1. **Голосовые ассистенты** (Siri, Alexa)
2. **Рекомендательные системы** (Netflix, YouTube)
3. **Автономные автомобили**
4. **Медицинская диагностика**

AI развивается стремительно и уже сейчас меняет многие сферы жизни.`,
        sources: [
          { title: 'OpenAI Research', url: 'https://openai.com/research', favicon: '🤖' },
          { title: 'Google AI', url: 'https://ai.google', favicon: '🔬' },
          { title: 'MIT Technology Review', url: 'https://technologyreview.com', favicon: '📰' }
        ],
        relatedQuestions: [
          'Как ИИ изменит рынок труда?',
          'Безопасно ли развитие ИИ?',
          'Как изучить машинное обучение?',
          'Какие профессии создает ИИ?'
        ]
      }
    ];

    // Find matching template or use default
    const template = responseTemplates.find(t => t.condition(query)) || {
      response: `Спасибо за интересный вопрос! Я проанализировал актуальные источники и готов предоставить подробную информацию.

**Основываясь на последних данных**, могу выделить несколько ключевых моментов:

### Ключевые аспекты:
- Современные тенденции в данной области
- Практические применения и примеры
- Рекомендации для дальнейшего изучения

Если у вас есть более конкретные вопросы, я буду рад предоставить детальный анализ с источниками и примерами.`,
      sources: [
        { title: 'Актуальные исследования', url: 'https://scholar.google.com', favicon: '🔍' },
        { title: 'Экспертные мнения', url: 'https://medium.com', favicon: '📝' },
        { title: 'Практические примеры', url: 'https://github.com', favicon: '💻' }
      ],
      relatedQuestions: [
        'Можете привести конкретные примеры?',
        'Где можно узнать больше подробностей?',
        'Как это применяется на практике?',
        'Какие тренды стоит отслеживать?'
      ]
    };

    return {
      id: Date.now().toString(),
      content: template.response,
      timestamp: new Date(),
      role: 'assistant',
      type: 'text',
      sources: template.sources,
      relatedQuestions: template.relatedQuestions
    };
  },

  async executeQuickAction(action: QuickAction): Promise<string> {
    console.log('🤖 Mock: Executing quick action:', action.title);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return `Выполнено действие: ${action.title}`;
  },

  async generateAgentResponse(command: string): Promise<{ content: string; actions: AgentAction[] }> {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Create detailed agent actions based on command
    const commandLower = command.toLowerCase();
    let actions: AgentAction[] = [];
    let content = '';

    if (commandLower.includes('найди') || commandLower.includes('поиск')) {
      actions = [
        {
          id: '1',
          type: 'analyze',
          description: 'Анализирую текущую страницу',
          status: 'completed',
          progress: 100,
          timestamp: new Date(),
          result: 'Страница проанализирована, найдено 12 элементов'
        },
        {
          id: '2',
          type: 'navigation',
          description: 'Переходим к поисковой форме',
          status: 'completed',
          progress: 100,
          timestamp: new Date(),
          target: 'input[type="search"]',
          result: 'Найдена поисковая форма'
        },
        {
          id: '3',
          type: 'fill',
          description: 'Заполняем поисковый запрос',
          status: 'completed',
          progress: 100,
          timestamp: new Date(),
          target: '#search-input',
          value: command.replace(/найди|поиск/gi, '').trim(),
          result: 'Запрос введен'
        },
        {
          id: '4',
          type: 'click',
          description: 'Нажимаем кнопку поиска',
          status: 'completed',
          progress: 100,
          timestamp: new Date(),
          target: 'button[type="submit"]',
          result: 'Поиск запущен'
        }
      ];
      content = `Выполнил поиск по запросу "${command}". Найдено несколько релевантных результатов.`;
    } else if (commandLower.includes('кликни') || commandLower.includes('нажми')) {
      actions = [
        {
          id: '1',
          type: 'analyze',
          description: 'Анализирую элементы страницы',
          status: 'completed',
          progress: 100,
          timestamp: new Date(),
          result: 'Найдены интерактивные элементы'
        },
        {
          id: '2',
          type: 'click',
          description: 'Кликаю на указанный элемент',
          status: 'completed',
          progress: 100,
          timestamp: new Date(),
          target: 'button, a, [onclick]',
          result: 'Клик выполнен успешно'
        }
      ];
      content = `Выполнил клик согласно команде "${command}".`;
    } else if (commandLower.includes('заполни') || commandLower.includes('введи')) {
      actions = [
        {
          id: '1',
          type: 'analyze',
          description: 'Ищу формы на странице',
          status: 'completed',
          progress: 100,
          timestamp: new Date(),
          result: 'Найдена форма для заполнения'
        },
        {
          id: '2',
          type: 'fill',
          description: 'Заполняю поля формы',
          status: 'completed',
          progress: 100,
          timestamp: new Date(),
          target: 'input, textarea, select',
          value: 'Автоматически заполненные данные',
          result: 'Форма заполнена'
        }
      ];
      content = `Заполнил форму согласно команде "${command}".`;
    } else {
      actions = [
        {
          id: '1',
          type: 'analyze',
          description: 'Анализирую команду и контекст',
          status: 'completed',
          progress: 100,
          timestamp: new Date(),
          result: 'Команда понята и интерпретирована'
        },
        {
          id: '2',
          type: 'extract',
          description: 'Извлекаю релевантную информацию',
          status: 'completed',
          progress: 100,
          timestamp: new Date(),
          result: 'Информация найдена и структурирована'
        },
        {
          id: '3',
          type: 'complete',
          description: 'Формирую ответ',
          status: 'completed',
          progress: 100,
          timestamp: new Date(),
          result: 'Ответ подготовлен'
        }
      ];
      content = `Обработал команду "${command}" и выполнил соответствующие действия.`;
    }

    return { content, actions };
  }
};

// Mock Browser Automation Service
export const browserService = {
  async navigateToUrl(url: string): Promise<void> {
    console.log('🌍 Mock: Navigating to:', url);
    await new Promise(resolve => setTimeout(resolve, 1500));
  },

  async executeAction(action: string): Promise<AIAction> {
    console.log('🔧 Mock: Executing browser action:', action);
    
    const mockAction: AIAction = {
      id: Date.now().toString(),
      type: 'analyzing',
      description: `Выполняю: ${action}`,
      progress: 0
    };

    // Simulate progress
    return new Promise((resolve) => {
      const interval = setInterval(() => {
        mockAction.progress += 20;
        if (mockAction.progress >= 100) {
          clearInterval(interval);
          resolve({
            ...mockAction,
            type: 'highlighting',
            description: 'Действие выполнено успешно'
          });
        }
      }, 300);
    });
  },

  async analyzePage(): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 2000));
    return 'Страница содержит: заголовок, 3 основных раздела, 8 ссылок, 2 формы ввода. Основная тема: технологии и разработка.';
  },

  async extractData(): Promise<any> {
    await new Promise(resolve => setTimeout(resolve, 1500));
    return {
      title: 'Извлеченные данные',
      content: 'Текстовый контент страницы...',
      links: ['https://example1.com', 'https://example2.com'],
      images: ['image1.jpg', 'image2.jpg']
    };
  }
};

// Mock WebView Service
export const webViewService = {
  async loadUrl(url: string): Promise<{ title: string; canGoBack: boolean; canGoForward: boolean }> {
    console.log('📱 Mock: WebView loading:', url);
    
    // Add timeout protection to prevent hanging
    const loadPromise = new Promise(resolve => setTimeout(resolve, 1000));
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('WebView load timeout')), 5000)
    );
    
    try {
      await Promise.race([loadPromise, timeoutPromise]);
      
      return {
        title: `Загружена страница: ${new URL(url).hostname}`,
        canGoBack: Math.random() > 0.5,
        canGoForward: Math.random() > 0.5
      };
    } catch (error) {
      console.warn('WebView load failed:', error);
      return {
        title: 'Ошибка загрузки',
        canGoBack: false,
        canGoForward: false
      };
    }
  },

  async goBack(): Promise<void> {
    console.log('⬅️ Mock: WebView go back');
    const operation = new Promise(resolve => setTimeout(resolve, 500));
    const timeout = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('GoBack timeout')), 2000)
    );
    
    try {
      await Promise.race([operation, timeout]);
    } catch (error) {
      console.warn('WebView goBack failed:', error);
    }
  },

  async goForward(): Promise<void> {
    console.log('➡️ Mock: WebView go forward');
    const operation = new Promise(resolve => setTimeout(resolve, 500));
    const timeout = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('GoForward timeout')), 2000)
    );
    
    try {
      await Promise.race([operation, timeout]);
    } catch (error) {
      console.warn('WebView goForward failed:', error);
    }
  },

  async refresh(): Promise<void> {
    console.log('🔄 Mock: WebView refresh');
    const operation = new Promise(resolve => setTimeout(resolve, 800));
    const timeout = new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Refresh timeout')), 3000)
    );
    
    try {
      await Promise.race([operation, timeout]);
    } catch (error) {
      console.warn('WebView refresh failed:', error);
    }
  },

  async addToFavorites(url: string): Promise<void> {
    console.log('⭐ Mock: Added to favorites:', url);
    await new Promise(resolve => setTimeout(resolve, 300));
  }
};

// Mock Analytics and Tracking
export const analyticsService = {
  trackEvent(event: string, properties?: any): void {
    console.log('📊 Mock: Analytics event:', event, properties);
  },

  trackScreen(screenName: string): void {
    console.log('📊 Mock: Screen view:', screenName);
  }
};

// Export all services
export const mockServices = {
  auth: authService,
  voice: voiceService,
  ai: aiService,
  browser: browserService,
  webView: webViewService,
  analytics: analyticsService
};