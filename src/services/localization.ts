export type Language = 'ru' | 'en' | 'es' | 'fr' | 'de';

interface Translations {
  [key: string]: {
    [K in Language]: string;
  };
}

const translations: Translations = {
  // Navigation
  'nav.back': {
    ru: 'Назад',
    en: 'Back',
    es: 'Atrás',
    fr: 'Retour',
    de: 'Zurück'
  },
  'nav.home': {
    ru: 'Главная',
    en: 'Home',
    es: 'Inicio',
    fr: 'Accueil',
    de: 'Startseite'
  },
  'nav.settings': {
    ru: 'Настройки',
    en: 'Settings',
    es: 'Configuración',
    fr: 'Paramètres',
    de: 'Einstellungen'
  },
  'nav.history': {
    ru: 'История',
    en: 'History',
    es: 'Historia',
    fr: 'Historique',
    de: 'Verlauf'
  },

  // Settings
  'settings.title': {
    ru: 'Настройки',
    en: 'Settings',
    es: 'Configuración',
    fr: 'Paramètres',
    de: 'Einstellungen'
  },
  'settings.general': {
    ru: 'Общие настройки',
    en: 'General Settings',
    es: 'Configuración General',
    fr: 'Paramètres Généraux',
    de: 'Allgemeine Einstellungen'
  },
  'settings.language': {
    ru: 'Язык приложения',
    en: 'App Language',
    es: 'Idioma de la App',
    fr: 'Langue de l\'App',
    de: 'App-Sprache'
  },
  'settings.language.desc': {
    ru: 'Выберите язык интерфейса',
    en: 'Choose interface language',
    es: 'Seleccionar idioma de interfaz',
    fr: 'Choisir la langue de l\'interface',
    de: 'Oberflächensprache wählen'
  },
  'settings.theme': {
    ru: 'Темная тема',
    en: 'Dark Theme',
    es: 'Tema Oscuro',
    fr: 'Thème Sombre',
    de: 'Dunkles Theme'
  },
  'settings.theme.desc': {
    ru: 'Переключить на темное оформление',
    en: 'Switch to dark appearance',
    es: 'Cambiar a apariencia oscura',
    fr: 'Passer à l\'apparence sombre',
    de: 'Zu dunklem Design wechseln'
  },
  'settings.voice': {
    ru: 'Голосовые команды',
    en: 'Voice Commands',
    es: 'Comandos de Voz',
    fr: 'Commandes Vocales',
    de: 'Sprachbefehle'
  },
  'settings.voice.desc': {
    ru: 'Включить распознавание речи',
    en: 'Enable speech recognition',
    es: 'Habilitar reconocimiento de voz',
    fr: 'Activer la reconnaissance vocale',
    de: 'Spracherkennung aktivieren'
  },
  'settings.notifications': {
    ru: 'Уведомления',
    en: 'Notifications',
    es: 'Notificaciones',
    fr: 'Notifications',
    de: 'Benachrichtigungen'
  },
  'settings.notifications.desc': {
    ru: 'Получать уведомления в приложении',
    en: 'Receive in-app notifications',
    es: 'Recibir notificaciones en la app',
    fr: 'Recevoir les notifications dans l\'app',
    de: 'In-App-Benachrichtigungen erhalten'
  },

  // Subscription
  'subscription.title': {
    ru: 'Подписка',
    en: 'Subscription',
    es: 'Suscripción',
    fr: 'Abonnement',
    de: 'Abonnement'
  },
  'subscription.desc': {
    ru: 'Управление подпиской и оплатой',
    en: 'Manage subscription and billing',
    es: 'Gestionar suscripción y facturación',
    fr: 'Gérer l\'abonnement et la facturation',
    de: 'Abonnement und Abrechnung verwalten'
  },
  'subscription.free': {
    ru: 'Бесплатный',
    en: 'Free',
    es: 'Gratis',
    fr: 'Gratuit',
    de: 'Kostenlos'
  },
  'subscription.pro': {
    ru: 'Pro',
    en: 'Pro',
    es: 'Pro',
    fr: 'Pro',
    de: 'Pro'
  },
  'subscription.premium': {
    ru: 'Premium',
    en: 'Premium',
    es: 'Premium',
    fr: 'Premium',
    de: 'Premium'
  },
  'subscription.active': {
    ru: 'Активный',
    en: 'Active',
    es: 'Activo',
    fr: 'Actif',
    de: 'Aktiv'
  },
  'subscription.select': {
    ru: 'Выбрать',
    en: 'Select',
    es: 'Seleccionar',
    fr: 'Sélectionner',
    de: 'Auswählen'
  },
  'subscription.month': {
    ru: 'месяц',
    en: 'month',
    es: 'mes',
    fr: 'mois',
    de: 'Monat'
  },
  'subscription.year': {
    ru: 'год',
    en: 'year',
    es: 'año',
    fr: 'année',
    de: 'Jahr'
  },

  // Features
  'feature.requests.limited': {
    ru: '10 запросов в день',
    en: '10 requests per day',
    es: '10 solicitudes por día',
    fr: '10 requêtes par jour',
    de: '10 Anfragen pro Tag'
  },
  'feature.requests.unlimited': {
    ru: 'Безлимитные запросы',
    en: 'Unlimited requests',
    es: 'Solicitudes ilimitadas',
    fr: 'Requêtes illimitées',
    de: 'Unbegrenzte Anfragen'
  },
  'feature.basic': {
    ru: 'Базовые функции',
    en: 'Basic features',
    es: 'Funciones básicas',
    fr: 'Fonctionnalités de base',
    de: 'Grundfunktionen'
  },
  'feature.all.ai': {
    ru: 'Все функции AI',
    en: 'All AI features',
    es: 'Todas las funciones de IA',
    fr: 'Toutes les fonctionnalités IA',
    de: 'Alle KI-Funktionen'
  },
  'feature.ads': {
    ru: 'Реклама',
    en: 'Ads',
    es: 'Anuncios',
    fr: 'Publicités',
    de: 'Werbung'
  },
  'feature.no.ads': {
    ru: 'Без рекламы',
    en: 'No ads',
    es: 'Sin anuncios',
    fr: 'Sans publicité',
    de: 'Keine Werbung'
  },
  'feature.priority.support': {
    ru: 'Приоритетная поддержка',
    en: 'Priority support',
    es: 'Soporte prioritario',
    fr: 'Support prioritaire',
    de: 'Vorrangiger Support'
  },
  'feature.early.access': {
    ru: 'Ранний доступ',
    en: 'Early access',
    es: 'Acceso temprano',
    fr: 'Accès anticipé',
    de: 'Früher Zugang'
  },
  'feature.personal.customization': {
    ru: 'Персональная настройка',
    en: 'Personal customization',
    es: 'Personalización personal',
    fr: 'Personnalisation personnelle',  
    de: 'Persönliche Anpassung'
  },
  'feature.api.access': {
    ru: 'API доступ',
    en: 'API access',
    es: 'Acceso API',
    fr: 'Accès API',
    de: 'API-Zugang'
  },

  // Quick Actions
  'action.chat': {
    ru: 'Чат',
    en: 'Chat',
    es: 'Chat',
    fr: 'Chat',
    de: 'Chat'
  },
  'action.find.website': {
    ru: 'Найти сайт',
    en: 'Find Website',
    es: 'Buscar Sitio Web',
    fr: 'Trouver Site Web',
    de: 'Website Finden'
  },
  'action.google': {
    ru: 'Google',
    en: 'Google',
    es: 'Google',
    fr: 'Google',
    de: 'Google'
  },
  'action.order.pizza': {
    ru: 'Закажи пиццу',
    en: 'Order Pizza',
    es: 'Pedir Pizza',
    fr: 'Commander Pizza',
    de: 'Pizza Bestellen'
  },
  'action.book.hotel': {
    ru: 'Забронируй отель',
    en: 'Book Hotel',
    es: 'Reservar Hotel',
    fr: 'Réserver Hôtel',
    de: 'Hotel Buchen'
  },

  // Browser
  'browser.loading': {
    ru: 'Загрузка страницы...',
    en: 'Loading page...',
    es: 'Cargando página...',
    fr: 'Chargement de la page...',
    de: 'Seite wird geladen...'
  },
  'browser.placeholder.ai': {
    ru: 'AI-команда для страницы...',
    en: 'AI command for page...',
    es: 'Comando IA para página...',
    fr: 'Commande IA pour la page...',
    de: 'KI-Befehl für Seite...'
  },
  'browser.placeholder.google': {
    ru: 'Поиск или URL...',
    en: 'Search or URL...',
    es: 'Buscar o URL...',
    fr: 'Recherche ou URL...',
    de: 'Suche oder URL...'
  },
  'browser.placeholder.ask': {
    ru: 'Вопрос AI-ассистенту...',
    en: 'Question for AI assistant...',
    es: 'Pregunta para asistente IA...',
    fr: 'Question pour assistant IA...',
    de: 'Frage an KI-Assistent...'
  },
  
  // Input placeholders  
  'input.placeholder.ai.command': {
    ru: 'AI команда',
    en: 'AI command',
    es: 'Comando IA',
    fr: 'Commande IA',
    de: 'KI-Befehl'
  },
  'input.placeholder.search.url': {
    ru: 'Поиск или URL...',
    en: 'Search or URL...',
    es: 'Buscar o URL...',
    fr: 'Recherche ou URL...',
    de: 'Suche oder URL...'
  },
  'input.placeholder.question.ai': {
    ru: 'Вопрос AI-ассистенту...',
    en: 'Question for AI assistant...',
    es: 'Pregunta para asistente IA...',
    fr: 'Question pour assistant IA...',
    de: 'Frage an KI-Assistent...'
  },
  'input.placeholder.default': {
    ru: 'Введите сообщение...',
    en: 'Type a message...',
    es: 'Escribe un mensaje...',
    fr: 'Tapez un message...',
    de: 'Nachricht eingeben...'
  },

  // Common
  'common.cancel': {
    ru: 'Отменить',
    en: 'Cancel',
    es: 'Cancelar',
    fr: 'Annuler',
    de: 'Abbrechen'
  },
  'common.copy': {
    ru: 'Копировать',
    en: 'Copy',
    es: 'Copiar',
    fr: 'Copier',
    de: 'Kopieren'
  },
  'common.copied': {
    ru: 'Скопировано',
    en: 'Copied',
    es: 'Copiado',
    fr: 'Copié',
    de: 'Kopiert'
  },
  'common.free': {
    ru: 'Бесплатно',
    en: 'Free',
    es: 'Gratis',
    fr: 'Gratuit',
    de: 'Kostenlos'
  },

  // Voice states
  'voice.listening': {
    ru: 'Слушаю...',
    en: 'Listening...',
    es: 'Escuchando...',
    fr: 'Écoute...',
    de: 'Höre zu...'
  },
  'voice.processing': {
    ru: 'Обрабатываю...',
    en: 'Processing...',
    es: 'Procesando...',
    fr: 'Traitement...',
    de: 'Verarbeite...'
  },

  // Additional translations for complete settings
  'affiliate.title': {
    ru: 'Партнерская программа',
    en: 'Affiliate Program',
    es: 'Programa de Afiliados',
    fr: 'Programme d\'Affiliation',
    de: 'Partnerprogramm'
  },
  'affiliate.desc': {
    ru: 'Зарабатывайте, приглашая друзей',
    en: 'Earn by inviting friends',
    es: 'Gana invitando amigos',
    fr: 'Gagnez en invitant des amis',
    de: 'Verdienen Sie durch Freundschaftswerbung'
  },
  'affiliate.earnings': {
    ru: 'Доходы',
    en: 'Earnings',
    es: 'Ganancias',
    fr: 'Gains',
    de: 'Einkommen'
  },
  'affiliate.available': {
    ru: 'Доступно к выводу',
    en: 'Available to withdraw',
    es: 'Disponible para retirar',
    fr: 'Disponible au retrait',
    de: 'Verfügbar zum Abheben'
  },
  'affiliate.withdraw': {
    ru: 'Вывести',
    en: 'Withdraw',
    es: 'Retirar',
    fr: 'Retirer',
    de: 'Abheben'
  },
  'affiliate.code': {
    ru: 'Ваш партнерский код',
    en: 'Your affiliate code',
    es: 'Tu código de afiliado',
    fr: 'Votre code d\'affiliation',
    de: 'Ihr Affiliate-Code'
  },
  'affiliate.earn.percent': {
    ru: 'Получайте 30% с каждой покупки по вашему коду',
    en: 'Get 30% from every purchase with your code',
    es: 'Obtén 30% de cada compra con tu código',
    fr: 'Obtenez 30% de chaque achat avec votre code',
    de: 'Erhalten Sie 30% von jedem Kauf mit Ihrem Code'
  },
  'privacy.title': {
    ru: 'Приватность и безопасность',
    en: 'Privacy & Security',
    es: 'Privacidad y Seguridad',
    fr: 'Confidentialité et Sécurité',
    de: 'Datenschutz & Sicherheit'
  },
  'privacy.policy': {
    ru: 'Политика конфиденциальности',
    en: 'Privacy Policy',
    es: 'Política de Privacidad',
    fr: 'Politique de Confidentialité',
    de: 'Datenschutzrichtlinie'
  },
  'privacy.terms': {
    ru: 'Условия использования',
    en: 'Terms of Service',
    es: 'Términos de Servicio',
    fr: 'Conditions d\'Utilisation',
    de: 'Nutzungsbedingungen'
  },
  'privacy.data': {
    ru: 'Управление данными',
    en: 'Data Management',
    es: 'Gestión de Datos',
    fr: 'Gestion des Données',
    de: 'Datenverwaltung'
  },
  'help.title': {
    ru: 'Помощь и инструкции',
    en: 'Help & Instructions',
    es: 'Ayuda e Instrucciones',
    fr: 'Aide et Instructions',
    de: 'Hilfe & Anleitungen'
  },
  'help.support': {
    ru: 'Связаться с поддержкой',
    en: 'Contact Support',
    es: 'Contactar Soporte',
    fr: 'Contacter le Support',
    de: 'Support Kontaktieren'
  },
  
  // Help FAQ
  'help.faq.what.is.browser': {
    ru: 'Что такое ИИ-браузер?',
    en: 'What is AI browser?',
    es: '¿Qué es un navegador IA?',
    fr: 'Qu\'est-ce qu\'un navigateur IA?',
    de: 'Was ist ein KI-Browser?'
  },
  'help.faq.browser.desc': {
    ru: 'ИИ-браузер Jarvis — это интеллектуальный помощник, который понимает ваши задачи и помогает их решать:',
    en: 'Jarvis AI browser is an intelligent assistant that understands your tasks and helps solve them:',
    es: 'El navegador IA Jarvis es un asistente inteligente que entiende tus tareas y ayuda a resolverlas:',
    fr: 'Le navigateur IA Jarvis est un assistant intelligent qui comprend vos tâches et aide à les résoudre:',
    de: 'Jarvis KI-Browser ist ein intelligenter Assistent, der Ihre Aufgaben versteht und beim Lösen hilft:'
  },
  'help.faq.analyze.pages': {
    ru: 'Анализирует веб-страницы и выдает ключевые моменты',
    en: 'Analyzes web pages and provides key insights',
    es: 'Analiza páginas web y proporciona puntos clave',
    fr: 'Analyse les pages web et fournit les points clés',
    de: 'Analysiert Webseiten und liefert wichtige Erkenntnisse'
  },
  'help.faq.find.prices': {
    ru: 'Находит лучшие цены и предложения',
    en: 'Finds best prices and offers',
    es: 'Encuentra mejores precios y ofertas',
    fr: 'Trouve les meilleurs prix et offres',
    de: 'Findet beste Preise und Angebote'
  },
  'help.faq.translate.instantly': {
    ru: 'Переводит тексты мгновенно',
    en: 'Translates texts instantly',
    es: 'Traduce textos instantáneamente',
    fr: 'Traduit les textes instantanément',
    de: 'Übersetzt Texte sofort'
  },
  'help.faq.create.summaries': {
    ru: 'Создает резюме статей и документов',
    en: 'Creates summaries of articles and documents',
    es: 'Crea resúmenes de artículos y documentos',
    fr: 'Crée des résumés d\'articles et documents',
    de: 'Erstellt Zusammenfassungen von Artikeln und Dokumenten'
  },
  'help.faq.complex.search': {
    ru: 'Выполняет сложные поиски по вашим командам',
    en: 'Performs complex searches by your commands',
    es: 'Realiza búsquedas complejas según tus comandos',
    fr: 'Effectue des recherches complexes selon vos commandes',
    de: 'Führt komplexe Suchen nach Ihren Befehlen aus'
  },
  'help.faq.how.to.use': {
    ru: 'Как пользоваться?',
    en: 'How to use?',
    es: '¿Cómo usar?',
    fr: 'Comment utiliser?',
    de: 'Wie verwenden?'
  },
  'help.faq.simple.ways': {
    ru: 'Простые способы взаимодействия с Jarvis:',
    en: 'Simple ways to interact with Jarvis:',
    es: 'Formas simples de interactuar con Jarvis:',
    fr: 'Façons simples d\'interagir avec Jarvis:',
    de: 'Einfache Wege zur Interaktion mit Jarvis:'
  },
  'help.faq.voice.instruction': {
    ru: 'Голос: Нажмите на логотип и говорите команду',
    en: 'Voice: Click on logo and speak command',
    es: 'Voz: Haz clic en el logo y habla el comando',
    fr: 'Voix: Cliquez sur le logo et prononcez la commande',
    de: 'Stimme: Klicken Sie auf das Logo und sprechen Sie den Befehl'
  },
  'help.faq.text.instruction': {
    ru: 'Текст: Введите запрос в строку внизу экрана',
    en: 'Text: Enter query in the bottom input field',
    es: 'Texto: Ingresa consulta en el campo inferior',
    fr: 'Texte: Entrez la requête dans le champ en bas',
    de: 'Text: Geben Sie die Anfrage in das untere Feld ein'
  },
  'help.faq.quick.actions': {
    ru: 'Быстрые действия: Используйте готовые кнопки для частых задач',
    en: 'Quick Actions: Use ready buttons for frequent tasks',
    es: 'Acciones Rápidas: Usa botones listos para tareas frecuentes',
    fr: 'Actions Rapides: Utilisez les boutons prêts pour les tâches fréquentes',
    de: 'Schnellaktionen: Verwenden Sie fertige Buttons für häufige Aufgaben'
  },
  'help.faq.modes.instruction': {
    ru: 'Режимы: Переключайтесь между Agent J., Google и Ask',
    en: 'Modes: Switch between Agent J., Google and Ask',
    es: 'Modos: Cambia entre Agent J., Google y Ask',
    fr: 'Modes: Basculez entre Agent J., Google et Ask',
    de: 'Modi: Wechseln Sie zwischen Agent J., Google und Ask'
  },
  'help.faq.natural.tip': {
    ru: 'Совет: Говорите естественно, как с человеком - Jarvis поймет!',
    en: 'Tip: Speak naturally, like with a human - Jarvis will understand!',
    es: 'Consejo: Habla naturalmente, como con un humano - ¡Jarvis entenderá!',
    fr: 'Conseil: Parlez naturellement, comme avec un humain - Jarvis comprendra!',
    de: 'Tipp: Sprechen Sie natürlich, wie mit einem Menschen - Jarvis wird verstehen!'
  },
  'help.faq.about.subscription': {
    ru: 'Про подписку',
    en: 'About subscription',
    es: 'Sobre suscripción',
    fr: 'À propos de l\'abonnement',
    de: 'Über das Abonnement'
  },
  'help.faq.subscription.plans': {
    ru: 'Планы подписки:',
    en: 'Subscription plans:',
    es: 'Planes de suscripción:',
    fr: 'Plans d\'abonnement:',
    de: 'Abonnementpläne:'
  },
  'help.faq.free.plan': {
    ru: 'Бесплатный: 10 запросов в день, базовые функции',
    en: 'Free: 10 requests per day, basic features',
    es: 'Gratis: 10 solicitudes por día, funciones básicas',
    fr: 'Gratuit: 10 requêtes par jour, fonctionnalités de base',
    de: 'Kostenlos: 10 Anfragen pro Tag, Grundfunktionen'
  },
  'help.faq.pro.plan': {
    ru: 'Pro (₽299/мес): Безлимитные запросы, все функции',
    en: 'Pro (₽299/month): Unlimited requests, all features',
    es: 'Pro (₽299/mes): Solicitudes ilimitadas, todas las funciones',
    fr: 'Pro (₽299/mois): Requêtes illimitées, toutes les fonctionnalités',
    de: 'Pro (₽299/Monat): Unbegrenzte Anfragen, alle Funktionen'
  },
  'help.faq.premium.plan': {
    ru: 'Premium (₽2499/год): Все функции + API доступ',
    en: 'Premium (₽2499/year): All features + API access',
    es: 'Premium (₽2499/año): Todas las funciones + acceso API',
    fr: 'Premium (₽2499/an): Toutes les fonctionnalités + accès API',
    de: 'Premium (₽2499/Jahr): Alle Funktionen + API-Zugang'
  },
  'help.faq.cancel.anytime': {
    ru: 'Отмена подписки доступна в любое время через настройки аккаунта.',
    en: 'Subscription cancellation is available anytime through account settings.',
    es: 'La cancelación de suscripción está disponible en cualquier momento a través de la configuración de cuenta.',
    fr: 'L\'annulation d\'abonnement est disponible à tout moment via les paramètres du compte.',
    de: 'Abonnement-Kündigung ist jederzeit über die Kontoeinstellungen verfügbar.'
  },

  // Additional Quick Actions
  'action.earn.jarvis': {
    ru: 'Заработок с Jarvis',
    en: 'Earn with Jarvis',
    es: 'Ganar con Jarvis',
    fr: 'Gagner avec Jarvis',
    de: 'Mit Jarvis verdienen'
  },
  
  // Audio Settings
  'settings.audio.effects': {
    ru: 'Звуковые эффекты',
    en: 'Sound Effects',
    es: 'Efectos de Sonido',
    fr: 'Effets Sonores',
    de: 'Soundeffekte'
  },
  'settings.audio.effects.desc': {
    ru: 'Звуковое сопровождение действий',
    en: 'Audio feedback for actions',
    es: 'Retroalimentación de audio para acciones',
    fr: 'Retour audio pour les actions',
    de: 'Audio-Feedback für Aktionen'
  },
  'settings.volume': {
    ru: 'Громкость',
    en: 'Volume',
    es: 'Volumen',
    fr: 'Volume',
    de: 'Lautstärke'
  },
  'settings.sounds': {
    ru: 'Звуки',
    en: 'Sounds',
    es: 'Sonidos',
    fr: 'Sons',
    de: 'Töne'
  },
  'settings.analytics': {
    ru: 'Аналитика',
    en: 'Analytics',
    es: 'Analítica',
    fr: 'Analytique',
    de: 'Analytik'
  },
  
  // Quick Actions Management
  'quickactions.title': {
    ru: 'Быстрые действия',
    en: 'Quick Actions',
    es: 'Acciones Rápidas',
    fr: 'Actions Rapides',
    de: 'Schnellaktionen'
  },
  'quickactions.add.new': {
    ru: 'Добавить новое действие',
    en: 'Add New Action',
    es: 'Agregar Nueva Acción',
    fr: 'Ajouter Nouvelle Action',
    de: 'Neue Aktion Hinzufügen'
  },
  'quickactions.manage': {
    ru: 'Управление действиями',
    en: 'Manage Actions',
    es: 'Gestionar Acciones',
    fr: 'Gérer les Actions',
    de: 'Aktionen Verwalten'
  },
  'quickactions.create.custom': {
    ru: 'Создать кастомное действие',
    en: 'Create Custom Action',
    es: 'Crear Acción Personalizada',
    fr: 'Créer Action Personnalisée',
    de: 'Benutzerdefinierte Aktion Erstellen'
  },
  'quickactions.edit': {
    ru: 'Редактировать',
    en: 'Edit',
    es: 'Editar',
    fr: 'Modifier',
    de: 'Bearbeiten'
  },
  'quickactions.delete': {
    ru: 'Удалить',
    en: 'Delete',
    es: 'Eliminar',
    fr: 'Supprimer',
    de: 'Löschen'
  },
  'quickactions.name': {
    ru: 'Название действия',
    en: 'Action Name',
    es: 'Nombre de Acción',
    fr: 'Nom de l\'Action',
    de: 'Aktionsname'
  },
  'quickactions.command': {
    ru: 'Команда',
    en: 'Command',
    es: 'Comando',
    fr: 'Commande',
    de: 'Befehl'
  },
  'quickactions.icon': {
    ru: 'Иконка',
    en: 'Icon',
    es: 'Icono',
    fr: 'Icône',
    de: 'Symbol'
  },
  'quickactions.save': {
    ru: 'Сохранить',
    en: 'Save',
    es: 'Guardar',
    fr: 'Sauvegarder',
    de: 'Speichern'
  },
  'quickactions.cancel': {
    ru: 'Отменить',
    en: 'Cancel',
    es: 'Cancelar',
    fr: 'Annuler',
    de: 'Abbrechen'
  },
  'quickactions.manage.mode.active': {
    ru: 'Режим управления активен',
    en: 'Management mode active',
    es: 'Modo de gestión activo',
    fr: 'Mode de gestion actif',
    de: 'Verwaltungsmodus aktiv'
  },
  'quickactions.manage.mode.instruction': {
    ru: 'Нажмите на пользовательские действия для редактирования',
    en: 'Click on custom actions to edit',
    es: 'Haz clic en acciones personalizadas para editar',
    fr: 'Cliquez sur les actions personnalisées pour modifier',
    de: 'Klicken Sie auf benutzerdefinierte Aktionen zum Bearbeiten'
  },
  'common.done': {
    ru: 'Готово',
    en: 'Done',
    es: 'Hecho',
    fr: 'Terminé',
    de: 'Fertig'
  },
  'common.tip': {
    ru: 'Совет',
    en: 'Tip',
    es: 'Consejo',
    fr: 'Conseil',
    de: 'Tipp'
  },
  
  // Quick Action Builder
  'quickaction.builder.title.edit': {
    ru: 'Редактировать действие',
    en: 'Edit Action',
    es: 'Editar Acción',
    fr: 'Modifier l\'Action',
    de: 'Aktion Bearbeiten'
  },
  'quickaction.builder.title.create': {
    ru: 'Создать Quick Action',
    en: 'Create Quick Action',
    es: 'Crear Acción Rápida',
    fr: 'Créer Action Rapide',
    de: 'Schnellaktion Erstellen'
  },
  'quickaction.builder.tab.basic': {
    ru: 'Основное',
    en: 'Basic',
    es: 'Básico',
    fr: 'Basique',
    de: 'Grundlegend'
  },
  'quickaction.builder.tab.advanced': {
    ru: 'Расширенные',
    en: 'Advanced',
    es: 'Avanzado',
    fr: 'Avancé',
    de: 'Erweitert'
  },
  'quickaction.builder.name.label': {
    ru: 'Название *',
    en: 'Name *',
    es: 'Nombre *',
    fr: 'Nom *',
    de: 'Name *'
  },
  'quickaction.builder.name.placeholder': {
    ru: 'Например: Заказать пиццу',
    en: 'For example: Order pizza',
    es: 'Por ejemplo: Pedir pizza',
    fr: 'Par exemple: Commander pizza',
    de: 'Zum Beispiel: Pizza bestellen'
  },
  'quickaction.builder.command.label': {
    ru: 'Команда *',
    en: 'Command *',
    es: 'Comando *',
    fr: 'Commande *',
    de: 'Befehl *'
  },
  'quickaction.builder.command.placeholder': {
    ru: 'Помоги заказать пиццу рядом со мной с доставкой',
    en: 'Help me order pizza nearby with delivery',
    es: 'Ayúdame a pedir pizza cerca con entrega',
    fr: 'Aide-moi à commander une pizza à proximité avec livraison',
    de: 'Hilf mir, eine Pizza in der Nähe mit Lieferung zu bestellen'
  },
  'quickaction.builder.command.tip': {
    ru: 'Команда будет автоматически отправлена в AI-браузер при нажатии на действие',
    en: 'Command will be automatically sent to AI-browser when action is clicked',
    es: 'El comando se enviará automáticamente al navegador IA cuando se haga clic en la acción',
    fr: 'La commande sera automatiquement envoyée au navigateur IA lorsque l\'action est cliquée',
    de: 'Befehl wird automatisch an KI-Browser gesendet, wenn Aktion angeklickt wird'
  },
  'quickaction.builder.category.label': {
    ru: 'Категория',
    en: 'Category',
    es: 'Categoría',
    fr: 'Catégorie',
    de: 'Kategorie'
  },
  'quickaction.builder.category.info.title': {
    ru: 'О категориях:',
    en: 'About categories:',
    es: 'Acerca de categorías:',
    fr: 'À propos des catégories:',
    de: 'Über Kategorien:'
  },
  'quickaction.builder.category.info.organization': {
    ru: 'Организация: группировка по типам (AI, Shopping, Tools)',
    en: 'Organization: grouping by types (AI, Shopping, Tools)',
    es: 'Organización: agrupación por tipos (IA, Compras, Herramientas)',
    fr: 'Organisation: regroupement par types (IA, Shopping, Outils)',
    de: 'Organisation: Gruppierung nach Typen (KI, Shopping, Tools)'
  },
  'quickaction.builder.category.info.analytics': {
    ru: 'Аналитика: отслеживание популярности действий',
    en: 'Analytics: tracking action popularity',
    es: 'Analítica: seguimiento de popularidad de acciones',
    fr: 'Analytique: suivi de la popularité des actions',
    de: 'Analytik: Verfolgung der Aktionsbeliebtheit'
  },
  'quickaction.builder.category.info.future': {
    ru: 'Будущие функции: фильтры и умная сортировка',
    en: 'Future features: filters and smart sorting',
    es: 'Funciones futuras: filtros y clasificación inteligente',
    fr: 'Fonctionnalités futures: filtres et tri intelligent',
    de: 'Zukünftige Funktionen: Filter und intelligente Sortierung'
  },
  'quickaction.builder.icon.label': {
    ru: 'Выберите иконку',
    en: 'Select Icon',
    es: 'Seleccionar Icono',
    fr: 'Sélectionner Icône',
    de: 'Symbol Auswählen'
  },
  'quickaction.builder.icon.search': {
    ru: 'Поиск иконки...',
    en: 'Search icon...',
    es: 'Buscar icono...',
    fr: 'Rechercher icône...',
    de: 'Symbol suchen...'
  },
  'quickaction.builder.templates.label': {
    ru: 'Шаблоны команд',
    en: 'Command Templates',
    es: 'Plantillas de Comandos',
    fr: 'Modèles de Commandes',
    de: 'Befehlsvorlagen'
  },
  'quickaction.builder.templates.description': {
    ru: 'Выберите готовый шаблон или создайте собственную команду. Замените {параметры} на конкретные значения.',
    en: 'Select a ready template or create your own command. Replace {parameters} with specific values.',
    es: 'Selecciona una plantilla lista o crea tu propio comando. Reemplaza {parámetros} con valores específicos.',
    fr: 'Sélectionnez un modèle prêt ou créez votre propre commande. Remplacez {paramètres} par des valeurs spécifiques.',
    de: 'Wählen Sie eine fertige Vorlage oder erstellen Sie Ihren eigenen Befehl. Ersetzen Sie {Parameter} durch spezifische Werte.'
  },
  'quickaction.builder.template.badge': {
    ru: 'Шаблон',
    en: 'Template',
    es: 'Plantilla',
    fr: 'Modèle',
    de: 'Vorlage'
  },
  'quickaction.builder.preview.label': {
    ru: 'Предварительный просмотр',
    en: 'Preview',
    es: 'Vista Previa',
    fr: 'Aperçu',
    de: 'Vorschau'
  },

  // Window Controls
  'window.minimize': {
    ru: 'Свернуть',
    en: 'Minimize',
    es: 'Minimizar',
    fr: 'Minimiser',
    de: 'Minimieren'
  },
  'window.maximize': {
    ru: 'Развернуть',
    en: 'Maximize', 
    es: 'Maximizar',
    fr: 'Maximiser',
    de: 'Maximieren'
  },
  'window.close': {
    ru: 'Закрыть',
    en: 'Close',
    es: 'Cerrar',
    fr: 'Fermer',
    de: 'Schließen'
  },

  // Loading Messages
  'loading.preparing.welcome': {
    ru: 'Подготовка опыта приветствия...',
    en: 'Preparing welcome experience...',
    es: 'Preparando experiencia de bienvenida...',
    fr: 'Préparation de l\'expérience d\'accueil...',
    de: 'Willkommenserfahrung wird vorbereitet...'
  },
  'loading.auth': {
    ru: 'Загрузка авторизации...',
    en: 'Loading authentication...',
    es: 'Cargando autenticación...',
    fr: 'Chargement de l\'authentification...',
    de: 'Authentifizierung wird geladen...'
  },
  'loading.home': {
    ru: 'Загрузка главного экрана...',
    en: 'Loading home screen...',
    es: 'Cargando pantalla principal...',
    fr: 'Chargement de l\'écran d\'accueil...',
    de: 'Startbildschirm wird geladen...'
  },
  'loading.browser': {
    ru: 'Загрузка браузера...',
    en: 'Loading browser...',
    es: 'Cargando navegador...',
    fr: 'Chargement du navigateur...',
    de: 'Browser wird geladen...'
  },
  'loading.history': {
    ru: 'Загрузка истории...',
    en: 'Loading history...',
    es: 'Cargando historial...',
    fr: 'Chargement de l\'historique...',
    de: 'Verlauf wird geladen...'
  },
  'loading.settings': {
    ru: 'Загрузка настроек...',
    en: 'Loading settings...',
    es: 'Cargando configuración...',
    fr: 'Chargement des paramètres...',
    de: 'Einstellungen werden geladen...'
  },
  'loading.recovery': {
    ru: 'Восстановление...',
    en: 'Recovering...',
    es: 'Recuperando...',
    fr: 'Récupération...',
    de: 'Wiederherstellung...'
  },
  'quickaction.builder.preview.default.title': {
    ru: 'Название действия',
    en: 'Action Name',
    es: 'Nombre de Acción',
    fr: 'Nom de l\'Action',
    de: 'Aktionsname'
  },
  'quickaction.builder.preview.no.command': {
    ru: 'Команда не указана',
    en: 'No command specified',
    es: 'Comando no especificado',
    fr: 'Commande non spécifiée',
    de: 'Kein Befehl angegeben'
  },
  'quickaction.builder.preview.command.prefix': {
    ru: 'Команда:',
    en: 'Command:',
    es: 'Comando:',
    fr: 'Commande:',
    de: 'Befehl:'
  },
  'quickaction.builder.examples.title': {
    ru: 'Примеры команд:',
    en: 'Command examples:',
    es: 'Ejemplos de comandos:',
    fr: 'Exemples de commandes:',
    de: 'Befehlsbeispiele:'
  },
  'quickaction.builder.examples.switch.mode': {
    ru: 'переключение в режим чата',
    en: 'switch to chat mode',
    es: 'cambiar a modo chat',
    fr: 'basculer en mode chat',
    de: 'zum Chat-Modus wechseln'
  },
  'quickaction.builder.examples.navigate': {
    ru: 'переход на сайт',
    en: 'navigate to website',
    es: 'navegar al sitio web',
    fr: 'naviguer vers le site web',
    de: 'zur Website navigieren'
  },
  'quickaction.builder.examples.find.restaurants': {
    ru: 'AI команда',
    en: 'AI command',
    es: 'comando IA',
    fr: 'commande IA',
    de: 'KI-Befehl'
  },
  'quickaction.builder.examples.analyze': {
    ru: 'анализ контента',
    en: 'content analysis',
    es: 'análisis de contenido',
    fr: 'analyse de contenu',
    de: 'Inhaltsanalyse'
  },
  'quickaction.builder.tip.auto.send': {
    ru: 'Обычные текстовые команды автоматически отправляются в AI-браузер для выполнения',
    en: 'Regular text commands are automatically sent to AI-browser for execution',
    es: 'Los comandos de texto regulares se envían automáticamente al navegador IA para ejecución',
    fr: 'Les commandes texte régulières sont automatiquement envoyées au navigateur IA pour exécution',
    de: 'Reguläre Textbefehle werden automatisch zur Ausführung an den KI-Browser gesendet'
  },
  'quickaction.builder.button.update': {
    ru: 'Обновить действие',
    en: 'Update Action',
    es: 'Actualizar Acción',
    fr: 'Mettre à Jour l\'Action',
    de: 'Aktion Aktualisieren'
  },
  'quickaction.builder.button.create': {
    ru: 'Создать действие',
    en: 'Create Action',
    es: 'Crear Acción',
    fr: 'Créer Action',
    de: 'Aktion Erstellen'
  },
  
  // Command Templates
  'template.search.info.name': {
    ru: 'Поиск информации',
    en: 'Search Information',
    es: 'Buscar Información',
    fr: 'Rechercher des Informations',
    de: 'Informationen Suchen'
  },
  'template.search.info.template': {
    ru: 'Найди подробную информацию о {query} и покажи актуальные результаты',
    en: 'Find detailed information about {query} and show current results',
    es: 'Encuentra información detallada sobre {query} y muestra resultados actuales',
    fr: 'Trouvez des informations détaillées sur {query} et montrez les résultats actuels',
    de: 'Finde detaillierte Informationen über {query} und zeige aktuelle Ergebnisse'
  },
  'template.search.info.description': {
    ru: 'Поиск и представление информации по любой теме',
    en: 'Search and present information on any topic',
    es: 'Buscar y presentar información sobre cualquier tema',
    fr: 'Rechercher et présenter des informations sur n\'importe quel sujet',
    de: 'Informationen zu jedem Thema suchen und präsentieren'
  },
  'template.analyze.page.name': {
    ru: 'Анализ страницы',
    en: 'Page Analysis',
    es: 'Análisis de Página',
    fr: 'Analyse de Page',
    de: 'Seitenanalyse'
  },
  'template.analyze.page.template': {
    ru: 'Проанализируй содержимое текущей страницы и выдели ключевые моменты',
    en: 'Analyze the current page content and highlight key points',
    es: 'Analiza el contenido de la página actual y destaca los puntos clave',
    fr: 'Analysez le contenu de la page actuelle et mettez en évidence les points clés',
    de: 'Analysiere den Inhalt der aktuellen Seite und hebe wichtige Punkte hervor'
  },
  'template.analyze.page.description': {
    ru: 'Анализ открытой веб-страницы',
    en: 'Analysis of the open web page',
    es: 'Análisis de la página web abierta',
    fr: 'Analyse de la page web ouverte',
    de: 'Analyse der geöffneten Webseite'
  },
  'template.order.service.name': {
    ru: 'Заказ товара/услуги',
    en: 'Order Product/Service',
    es: 'Pedir Producto/Servicio',
    fr: 'Commander Produit/Service',
    de: 'Produkt/Service Bestellen'
  },
  'template.order.service.template': {
    ru: 'Помоги найти и заказать {item} с лучшими условиями и ценами',
    en: 'Help me find and order {item} with the best conditions and prices',
    es: 'Ayúdame a encontrar y pedir {item} con las mejores condiciones y precios',
    fr: 'Aide-moi à trouver et commander {item} avec les meilleures conditions et prix',
    de: 'Hilf mir, {item} mit den besten Bedingungen und Preisen zu finden und zu bestellen'
  },
  'template.order.service.description': {
    ru: 'Поиск и заказ товаров или услуг',
    en: 'Search and order products or services',
    es: 'Buscar y pedir productos o servicios',
    fr: 'Rechercher et commander des produits ou services',
    de: 'Produkte oder Dienstleistungen suchen und bestellen'
  },
  'template.translate.text.name': {
    ru: 'Перевод текста',
    en: 'Text Translation',
    es: 'Traducción de Texto',
    fr: 'Traduction de Texte',
    de: 'Textübersetzung'
  },
  'template.translate.text.template': {
    ru: 'Переведи выделенный текст на {язык} и объясни контекст',
    en: 'Translate the selected text to {language} and explain the context',
    es: 'Traduce el texto seleccionado al {idioma} y explica el contexto',
    fr: 'Traduisez le texte sélectionné en {langue} et expliquez le contexte',
    de: 'Übersetze den ausgewählten Text ins {Sprache} und erkläre den Kontext'
  },
  'template.translate.text.description': {
    ru: 'Перевод с объяснением контекста',
    en: 'Translation with context explanation',
    es: 'Traducción con explicación de contexto',
    fr: 'Traduction avec explication du contexte',
    de: 'Übersetzung mit Kontexterklärung'
  },
  'template.compare.products.name': {
    ru: 'Сравнение продуктов',
    en: 'Product Comparison',
    es: 'Comparación de Productos',
    fr: 'Comparaison de Produits',
    de: 'Produktvergleich'
  },
  'template.compare.products.template': {
    ru: 'Найди и сравни {продукт} по цене, качеству и отзывам',
    en: 'Find and compare {product} by price, quality and reviews',
    es: 'Encuentra y compara {producto} por precio, calidad y reseñas',
    fr: 'Trouvez et comparez {produit} par prix, qualité et avis',
    de: 'Finde und vergleiche {Produkt} nach Preis, Qualität und Bewertungen'
  },
  'template.compare.products.description': {
    ru: 'Сравнительный анализ товаров',
    en: 'Comparative analysis of products',
    es: 'Análisis comparativo de productos',
    fr: 'Analyse comparative des produits',
    de: 'Vergleichende Analyse von Produkten'
  },
  'template.plan.trip.name': {
    ru: 'Планирование поездки',
    en: 'Trip Planning',
    es: 'Planificación de Viaje',
    fr: 'Planification de Voyage',
    de: 'Reiseplanung'
  },
  'template.plan.trip.template': {
    ru: 'Помоги спланировать поездку в {место} с лучшими отелями и маршрутами',
    en: 'Help me plan a trip to {place} with the best hotels and routes',
    es: 'Ayúdame a planificar un viaje a {lugar} con los mejores hoteles y rutas',
    fr: 'Aide-moi à planifier un voyage à {lieu} avec les meilleurs hôtels et itinéraires',
    de: 'Hilf mir, eine Reise nach {Ort} mit den besten Hotels und Routen zu planen'
  },
  'template.plan.trip.description': {
    ru: 'Комплексное планирование путешествий',
    en: 'Comprehensive travel planning',
    es: 'Planificación integral de viajes',
    fr: 'Planification de voyage complète',
    de: 'Umfassende Reiseplanung'
  },
  'template.learning.courses.name': {
    ru: 'Обучение и курсы',
    en: 'Learning and Courses',
    es: 'Aprendizaje y Cursos',
    fr: 'Apprentissage et Cours',
    de: 'Lernen und Kurse'
  },
  'template.learning.courses.template': {
    ru: 'Найди лучшие курсы и материалы для изучения {тема}',
    en: 'Find the best courses and materials for learning {topic}',
    es: 'Encuentra los mejores cursos y materiales para aprender {tema}',
    fr: 'Trouvez les meilleurs cours et matériaux pour apprendre {sujet}',
    de: 'Finde die besten Kurse und Materialien zum Lernen von {Thema}'
  },
  'template.learning.courses.description': {
    ru: 'Поиск образовательных ресурсов',
    en: 'Search for educational resources',
    es: 'Búsqueda de recursos educativos',
    fr: 'Recherche de ressources éducatives',
    de: 'Suche nach Bildungsressourcen'
  },
  'template.work.career.name': {
    ru: 'Работа и карьера',
    en: 'Work and Career',
    es: 'Trabajo y Carrera',
    fr: 'Travail et Carrière',
    de: 'Arbeit und Karriere'
  },
  'template.work.career.template': {
    ru: 'Найди актуальные вакансии {должность} в {город} с хорошей зарплатой',
    en: 'Find current {position} vacancies in {city} with good salary',
    es: 'Encuentra vacantes actuales de {puesto} en {ciudad} con buen salario',
    fr: 'Trouvez les postes vacants actuels de {poste} à {ville} avec un bon salaire',
    de: 'Finde aktuelle {Position} Stellen in {Stadt} mit gutem Gehalt'
  },
  'template.work.career.description': {
    ru: 'Поиск работы и карьерных возможностей',
    en: 'Job search and career opportunities',
    es: 'Búsqueda de trabajo y oportunidades de carrera',
    fr: 'Recherche d\'emploi et opportunités de carrière',
    de: 'Jobsuche und Karrieremöglichkeiten'
  },
  'template.restaurants.cafes.name': {
    ru: 'Рестораны и кафе',
    en: 'Restaurants and Cafes',
    es: 'Restaurantes y Cafés',
    fr: 'Restaurants et Cafés',
    de: 'Restaurants und Cafés'
  },
  'template.restaurants.cafes.template': {
    ru: 'Найди лучшие рестораны {кухня} рядом со мной с доставкой',
    en: 'Find the best {cuisine} restaurants near me with delivery',
    es: 'Encuentra los mejores restaurantes de {cocina} cerca de mí con entrega',
    fr: 'Trouvez les meilleurs restaurants {cuisine} près de moi avec livraison',
    de: 'Finde die besten {Küche} Restaurants in meiner Nähe mit Lieferung'
  },
  'template.restaurants.cafes.description': {
    ru: 'Поиск заведений общественного питания',
    en: 'Search for dining establishments',
    es: 'Búsqueda de establecimientos de comida',
    fr: 'Recherche d\'établissements de restauration',
    de: 'Suche nach Gastronomiebetrieben'
  },
  'template.switch.mode.name': {
    ru: 'Переключить режим',
    en: 'Switch Mode',
    es: 'Cambiar Modo',
    fr: 'Changer de Mode',
    de: 'Modus Wechseln'
  },
  'template.switch.mode.template': {
    ru: 'switch_mode:{mode}',
    en: 'switch_mode:{mode}',
    es: 'switch_mode:{mode}',
    fr: 'switch_mode:{mode}',
    de: 'switch_mode:{mode}'
  },
  'template.switch.mode.description': {
    ru: 'Переключение между режимами (ask, google, ai-browser)',
    en: 'Switch between modes (ask, google, ai-browser)',
    es: 'Cambiar entre modos (ask, google, ai-browser)',
    fr: 'Basculer entre les modes (ask, google, ai-browser)',
    de: 'Zwischen Modi wechseln (ask, google, ai-browser)'
  },
  
  // Loading Messages
  'loading.preparing.welcome': {
    ru: 'Подготовка приветствия...',
    en: 'Preparing welcome...',
    es: 'Preparando bienvenida...',
    fr: 'Préparation de l\'accueil...',
    de: 'Willkommen vorbereiten...'
  },
  'loading.auth': {
    ru: 'Загрузка авторизации...',
    en: 'Loading authorization...',
    es: 'Cargando autorización...',
    fr: 'Chargement de l\'autorisation...',
    de: 'Autorisierung laden...'
  },
  'loading.home': {
    ru: 'Загрузка главной...',
    en: 'Loading home...',
    es: 'Cargando inicio...',
    fr: 'Chargement de l\'accueil...',
    de: 'Startseite laden...'
  },
  'loading.browser': {
    ru: 'Запуск браузера...',
    en: 'Starting browser...',
    es: 'Iniciando navegador...',
    fr: 'Démarrage du navigateur...',
    de: 'Browser starten...'
  },
  'loading.history': {
    ru: 'Загрузка истории...',
    en: 'Loading history...',
    es: 'Cargando historial...',
    fr: 'Chargement de l\'historique...',
    de: 'Verlauf laden...'
  },
  'loading.settings': {
    ru: 'Загрузка настроек...',
    en: 'Loading settings...',
    es: 'Cargando configuración...',
    fr: 'Chargement des paramètres...',
    de: 'Einstellungen laden...'
  },
  'loading.recovery': {
    ru: 'Восстановление...',
    en: 'Recovery...',
    es: 'Recuperando...',
    fr: 'Récupération...',
    de: 'Wiederherstellung...'
  },
  
  // Agent responses
  'agent.what.else.help': {
    ru: 'Чем еще помочь?',
    en: 'What else can I help with?',
    es: '¿En qué más puedo ayudar?',
    fr: 'En quoi d\'autre puis-je aider?',
    de: 'Womit kann ich sonst noch helfen?'
  },
  'agent.analyze.other.page': {
    ru: 'Проанализировать другую страницу',
    en: 'Analyze another page',
    es: 'Analizar otra página',
    fr: 'Analyser une autre page',
    de: 'Eine andere Seite analysieren'
  },
  
  // Onboarding
  'onboarding.welcome.title': {
    ru: 'Добро пожаловать в AI-Jarvis!',
    en: 'Welcome to AI-Jarvis!',
    es: '¡Bienvenido a AI-Jarvis!',
    fr: 'Bienvenue dans AI-Jarvis!',
    de: 'Willkommen bei AI-Jarvis!'
  },
  'onboarding.welcome.description': {
    ru: 'Ваш персональный ИИ-браузер, который понимает ваши задачи и помогает их решать умнее и быстрее.',
    en: 'Your personal AI browser that understands your tasks and helps solve them smarter and faster.',
    es: 'Su navegador IA personal que entiende sus tareas y ayuda a resolverlas de manera más inteligente y rápida.',
    fr: 'Votre navigateur IA personnel qui comprend vos tâches et aide à les résoudre plus intelligemment et plus rapidement.',
    de: 'Ihr persönlicher KI-Browser, der Ihre Aufgaben versteht und hilft, sie intelligenter und schneller zu lösen.'
  },
  'onboarding.voice.title': {
    ru: 'Голосовое управление',
    en: 'Voice Control',
    es: 'Control de Voz',
    fr: 'Contrôle Vocal',
    de: 'Sprachsteuerung'
  },
  'onboarding.voice.description': {
    ru: 'Нажмите на логотип или встряхните устройство, чтобы активировать голосовой помощник. Говорите естественно!',
    en: 'Click on the logo or shake the device to activate the voice assistant. Speak naturally!',
    es: 'Haga clic en el logo o agite el dispositivo para activar el asistente de voz. ¡Hable naturalmente!',
    fr: 'Cliquez sur le logo ou secouez l\'appareil pour activer l\'assistant vocal. Parlez naturellement!',
    de: 'Klicken Sie auf das Logo oder schütteln Sie das Gerät, um den Sprachassistenten zu aktivieren. Sprechen Sie natürlich!'
  },
  'onboarding.shake.title': {
    ru: 'Активация встряхиванием',
    en: 'Shake Activation',
    es: 'Activación por Agitación',
    fr: 'Activation par Secousse',
    de: 'Schüttel-Aktivierung'
  },
  'onboarding.shake.description': {
    ru: 'Встряхните устройство, чтобы быстро активировать голосовой режим в любой момент.',
    en: 'Shake the device to quickly activate voice mode at any time.',
    es: 'Agite el dispositivo para activar rápidamente el modo de voz en cualquier momento.',
    fr: 'Secouez l\'appareil pour activer rapidement le mode vocal à tout moment.',
    de: 'Schütteln Sie das Gerät, um den Sprachmodus jederzeit schnell zu aktivieren.'
  },
  'onboarding.audio.title': {
    ru: 'Звуковые эффекты',
    en: 'Sound Effects',
    es: 'Efectos de Sonido',
    fr: 'Effets Sonores',
    de: 'Soundeffekte'
  },
  'onboarding.audio.description': {
    ru: 'Realistic звуковое сопровождение делает взаимодействие с AI более живым и понятным.',
    en: 'Realistic sound accompaniment makes interaction with AI more lively and understandable.',
    es: 'El acompañamiento sonoro realista hace que la interacción con la IA sea más viva y comprensible.',
    fr: 'L\'accompagnement sonore réaliste rend l\'interaction avec l\'IA plus vivante et compréhensible.',
    de: 'Realistische Klangbegleitung macht die Interaktion mit KI lebendiger und verständlicher.'
  },
  'onboarding.features.title': {
    ru: 'Возможности AI-Jarvis',
    en: 'AI-Jarvis Capabilities',
    es: 'Capacidades de AI-Jarvis',
    fr: 'Capacités d\'AI-Jarvis',
    de: 'AI-Jarvis Fähigkeiten'
  },
  'onboarding.features.description': {
    ru: 'Анализ веб-страниц, поиск лучших предложений, переводы, заказы, бронирования и многое другое.',
    en: 'Web page analysis, finding best deals, translations, orders, bookings and much more.',
    es: 'Análisis de páginas web, búsqueda de mejores ofertas, traducciones, pedidos, reservas y mucho más.',
    fr: 'Analyse de pages web, recherche des meilleures offres, traductions, commandes, réservations et bien plus.',
    de: 'Webseitenanalyse, Finden der besten Angebote, Übersetzungen, Bestellungen, Buchungen und vieles mehr.'
  },
  'onboarding.privacy.title': {
    ru: 'Приватность и безопасность',
    en: 'Privacy and Security',
    es: 'Privacidad y Seguridad',
    fr: 'Confidentialité et Sécurité',
    de: 'Privatsphäre und Sicherheit'
  },
  'onboarding.privacy.description': {
    ru: 'Ваши данные защищены. AI-Jarvis работает с соблюдением всех стандартов безопасности.',
    en: 'Your data is protected. AI-Jarvis operates in compliance with all security standards.',
    es: 'Sus datos están protegidos. AI-Jarvis opera cumpliendo con todos los estándares de seguridad.',
    fr: 'Vos données sont protégées. AI-Jarvis fonctionne en conformité avec toutes les normes de sécurité.',
    de: 'Ihre Daten sind geschützt. AI-Jarvis arbeitet in Übereinstimmung mit allen Sicherheitsstandards.'
  },
  'onboarding.skip': {
    ru: 'Пропустить',
    en: 'Skip',
    es: 'Omitir',
    fr: 'Passer',
    de: 'Überspringen'
  },
  'onboarding.back': {
    ru: 'Назад',
    en: 'Back',
    es: 'Atrás',
    fr: 'Retour',
    de: 'Zurück'
  },
  'onboarding.next': {
    ru: 'Далее',
    en: 'Next',
    es: 'Siguiente',
    fr: 'Suivant',
    de: 'Weiter'
  },
  'onboarding.start': {
    ru: 'Начать!',
    en: 'Start!',
    es: '¡Empezar!',
    fr: 'Commencer!',
    de: 'Starten!'
  },
  'onboarding.try': {
    ru: 'Попробовать',
    en: 'Try',
    es: 'Probar',
    fr: 'Essayer',
    de: 'Versuchen'
  },
  'onboarding.completed': {
    ru: 'Выполнено!',
    en: 'Completed!',
    es: '¡Completado!',
    fr: 'Terminé!',
    de: 'Abgeschlossen!'
  },
  'onboarding.voice.mode.activated': {
    ru: 'Голосовой режим активирован',
    en: 'Voice mode activated',
    es: 'Modo de voz activado',
    fr: 'Mode vocal activé',
    de: 'Sprachmodus aktiviert'
  },
  
  // Generic loading
  'loading.default': {
    ru: 'Загрузка...',
    en: 'Loading...',
    es: 'Cargando...',
    fr: 'Chargement...',
    de: 'Laden...'
  },
  
  // TabBar
  'tab.create.new': {
    ru: 'Создать новую вкладку',
    en: 'Create new tab',
    es: 'Crear nueva pestaña',
    fr: 'Créer un nouvel onglet',
    de: 'Neuen Tab erstellen'
  },
  
  // Browser window
  'browser.window.default.title': {
    ru: 'AI-Jarvis Browser',
    en: 'AI-Jarvis Browser',
    es: 'Navegador AI-Jarvis',
    fr: 'Navigateur AI-Jarvis',
    de: 'AI-Jarvis Browser'
  },
  'browser.window.minimize': {
    ru: 'Свернуть',
    en: 'Minimize',
    es: 'Minimizar',
    fr: 'Réduire',
    de: 'Minimieren'
  },
  'browser.window.maximize': {
    ru: 'Развернуть',
    en: 'Maximize',
    es: 'Maximizar',
    fr: 'Agrandir',
    de: 'Maximieren'
  },
  'browser.window.close': {
    ru: 'Закрыть',
    en: 'Close',
    es: 'Cerrar',
    fr: 'Fermer',
    de: 'Schließen'
  },
  'action.analyze.content': {
    ru: 'Анализ контента',
    en: 'Analyze Content',
    es: 'Analizar Contenido',
    fr: 'Analyser le Contenu',
    de: 'Inhalt Analysieren'
  },
  'action.best.offer': {
    ru: 'Лучшее предложение',
    en: 'Best Offer',
    es: 'Mejor Oferta',
    fr: 'Meilleure Offre',
    de: 'Bestes Angebot'
  },
  'action.translate.text': {
    ru: 'Перевод текста',
    en: 'Translate Text',
    es: 'Traducir Texto',
    fr: 'Traduire le Texte',
    de: 'Text Übersetzen'
  },
  'action.summary': {
    ru: 'Краткое резюме',
    en: 'Brief Summary',
    es: 'Resumen Breve',
    fr: 'Résumé Bref',
    de: 'Kurze Zusammenfassung'
  },
  'action.add': {
    ru: 'Добавить',
    en: 'Add',
    es: 'Agregar',
    fr: 'Ajouter',
    de: 'Hinzufügen'
  },
  'action.constructor': {
    ru: 'Конструктор действий',
    en: 'Action Constructor',
    es: 'Constructor de Acciones',
    fr: 'Constructeur d\'Actions',
    de: 'Aktions-Konstruktor'
  },

  // Common additional
  'common.close': {
    ru: 'Закрыть',
    en: 'Close',
    es: 'Cerrar',
    fr: 'Fermer',
    de: 'Schließen'
  },
  'common.in.development': {
    ru: 'Функция в разработке',
    en: 'Feature in development',
    es: 'Función en desarrollo',
    fr: 'Fonctionnalité en développement',
    de: 'Funktion in Entwicklung'
  },
  'common.loading': {
    ru: 'Загрузка...',
    en: 'Loading...',
    es: 'Cargando...',
    fr: 'Chargement...',
    de: 'Laden...'
  },
  'common.error': {
    ru: 'Ошибка',
    en: 'Error',
    es: 'Error',
    fr: 'Erreur',
    de: 'Fehler'
  },
  'common.retry': {
    ru: 'Повторить',
    en: 'Retry',
    es: 'Reintentar',
    fr: 'Réessayer',
    de: 'Wiederholen'
  },

  // Auth Screen
  'auth.welcome': {
    ru: 'Добро пожаловать в Jarvis AI',
    en: 'Welcome to Jarvis AI',
    es: 'Bienvenido a Jarvis AI',
    fr: 'Bienvenue dans Jarvis AI',
    de: 'Willkommen bei Jarvis AI'
  },
  'auth.subtitle': {
    ru: 'Ваш персональный AI-браузер и ассистент',
    en: 'Your personal AI browser and assistant',
    es: 'Tu navegador y asistente de IA personal',
    fr: 'Votre navigateur et assistant IA personnel',
    de: 'Ihr persönlicher KI-Browser und Assistent'
  },
  'auth.email.placeholder': {
    ru: 'Введите ваш email',
    en: 'Enter your email',
    es: 'Ingresa tu email',
    fr: 'Entrez votre email',
    de: 'Geben Sie Ihre E-Mail ein'
  },
  'auth.password.placeholder': {
    ru: 'Введите пароль',
    en: 'Enter password',
    es: 'Ingresa la contraseña',
    fr: 'Entrez le mot de passe',
    de: 'Passwort eingeben'
  },
  'auth.login': {
    ru: 'Войти',
    en: 'Login',
    es: 'Iniciar Sesión',
    fr: 'Se Connecter',
    de: 'Anmelden'
  },
  'auth.signup': {
    ru: 'Регистрация',
    en: 'Sign Up',
    es: 'Registrarse',
    fr: 'S\'inscrire',
    de: 'Registrieren'
  },
  'auth.google': {
    ru: 'Войти через Google',
    en: 'Sign in with Google',
    es: 'Iniciar sesión con Google',
    fr: 'Se connecter avec Google',
    de: 'Mit Google anmelden'
  },
  'auth.apple': {
    ru: 'Войти через Apple',
    en: 'Sign in with Apple',
    es: 'Iniciar sesión con Apple',
    fr: 'Se connecter avec Apple',
    de: 'Mit Apple anmelden'
  },
  'auth.forgot.password': {
    ru: 'Забыли пароль?',
    en: 'Forgot password?',
    es: '¿Olvidaste tu contraseña?',
    fr: 'Mot de passe oublié?',
    de: 'Passwort vergessen?'
  },
  'auth.no.account': {
    ru: 'Нет аккаунта?',
    en: 'No account?',
    es: '¿No tienes cuenta?',
    fr: 'Pas de compte?',
    de: 'Kein Konto?'
  },
  'auth.have.account': {
    ru: 'Уже есть аккаунт?',
    en: 'Already have an account?',
    es: '¿Ya tienes cuenta?',
    fr: 'Vous avez déjà un compte?',
    de: 'Haben Sie bereits ein Konto?'
  },

  // Home screen
  'home.jarvis.ai': {
    ru: 'Jarvis AI',
    en: 'Jarvis AI',
    es: 'Jarvis AI',
    fr: 'Jarvis AI',
    de: 'Jarvis AI'
  },
  
  // Welcome sequence
  'welcome.greeting': {
    ru: 'Здравствуйте, Сэр',
    en: 'Hello, Sir',
    es: 'Hola, Señor',
    fr: 'Bonjour, Monsieur',
    de: 'Hallo, mein Herr'
  },
  'welcome.intro': {
    ru: 'Это Jarvis Ai',
    en: 'This is Jarvis Ai',
    es: 'Este es Jarvis Ai',
    fr: 'Voici Jarvis Ai',
    de: 'Das ist Jarvis Ai'
  },
  'welcome.personal.assistant': {
    ru: 'Ваш персональный Ассистент',
    en: 'Your personal Assistant',
    es: 'Su Asistente personal',
    fr: 'Votre Assistant personnel',
    de: 'Ihr persönlicher Assistent'
  },
  'welcome.main.functionality': {
    ru: 'Мой основной функционал - ИИ браузер',
    en: 'My main functionality is AI browser',
    es: 'Mi funcionalidad principal es navegador IA',
    fr: 'Ma fonctionnalité principale est le navigateur IA',
    de: 'Meine Hauptfunktion ist KI-Browser'
  },
  'welcome.waiting.commands.agent': {
    ru: 'Жду ваших команд в режиме Agent',
    en: 'Waiting for your commands in Agent mode',
    es: 'Esperando sus comandos en modo Agent',
    fr: 'J\'attends vos commandes en mode Agent',
    de: 'Warte auf Ihre Befehle im Agent-Modus'
  },
  'welcome.ready.help.ask': {
    ru: 'Готов помочь в разделе Ask',
    en: 'Ready to help in Ask section',
    es: 'Listo para ayudar en la sección Ask',
    fr: 'Prêt à aider dans la section Ask',
    de: 'Bereit zu helfen im Ask-Bereich'
  },
  'home.query.placeholder': {
    ru: 'Спро��и меня о чем угодно...',
    en: 'Ask me anything...',
    es: 'Pregúntame cualquier cosa...',
    fr: 'Demandez-moi n\'importe quoi...',
    de: 'Frag mich alles...'
  },

  // History screen
  'history.title': {
    ru: 'История чатов',
    en: 'Chat History',
    es: 'Historial de Chats',
    fr: 'Historique des Chats',
    de: 'Chat-Verlauf'
  },
  'history.empty': {
    ru: 'История чатов пуста',
    en: 'Chat history is empty',
    es: 'El historial de chats está vacío',
    fr: 'L\'historique des chats est vide',
    de: 'Chat-Verlauf ist leer'
  },
  'history.empty.desc': {
    ru: 'Начните общение с Jarvis AI',
    en: 'Start chatting with Jarvis AI',
    es: 'Empieza a chatear con Jarvis AI',
    fr: 'Commencez à discuter avec Jarvis AI',
    de: 'Beginnen Sie mit Jarvis AI zu chatten'
  },
  'history.search.placeholder': {
    ru: 'Поиск в истории...',
    en: 'Search in history...',
    es: 'Buscar en historial...',
    fr: 'Rechercher dans l\'historique...',
    de: 'In Verlauf suchen...'
  },
  'history.today': {
    ru: 'Сегодня',
    en: 'Today',
    es: 'Hoy',
    fr: 'Aujourd\'hui',
    de: 'Heute'
  },
  'history.yesterday': {
    ru: 'Вчера',
    en: 'Yesterday',
    es: 'Ayer',
    fr: 'Hier',
    de: 'Gestern'
  },
  'history.last.week': {
    ru: 'На прошлой неделе',
    en: 'Last week',
    es: 'La semana pasada',
    fr: 'La semaine dernière',
    de: 'Letzte Woche'
  },
  'history.older': {
    ru: 'Старше',
    en: 'Older',
    es: 'Más antiguo',
    fr: 'Plus ancien',
    de: 'Älter'
  },
  'history.no.results': {
    ru: 'Ничего не найдено',
    en: 'No results found',
    es: 'No se encontraron resultados',
    fr: 'Aucun résultat trouvé',
    de: 'Keine Ergebnisse gefunden'
  },
  'history.try.different.search': {
    ru: 'Попробуйте другой поисковый запрос',
    en: 'Try a different search query',
    es: 'Prueba con una consulta diferente',
    fr: 'Essayez une requête différente',
    de: 'Versuchen Sie eine andere Suchanfrage'
  },
  'history.start.using': {
    ru: 'Начните использовать Jarvis AI',
    en: 'Start using Jarvis AI',
    es: 'Comience a usar Jarvis AI',
    fr: 'Commencez à utiliser Jarvis AI',
    de: 'Beginnen Sie mit Jarvis AI'
  },
  'history.new.chat': {
    ru: 'Новый чат',
    en: 'New Chat',
    es: 'Nuevo Chat',
    fr: 'Nouveau Chat',
    de: 'Neuer Chat'
  },
  'history.go.to.home': {
    ru: 'На главную',
    en: 'Go to Home',
    es: 'Ir a Inicio',
    fr: 'Aller à l\'Accueil',
    de: 'Zur Startseite'
  },
  'history.messages.count': {
    ru: 'сообщений',
    en: 'messages',
    es: 'mensajes',
    fr: 'messages',
    de: 'Nachrichten'
  },
  'history.filter.all.modes': {
    ru: 'Все режимы',
    en: 'All modes',
    es: 'Todos los modos',
    fr: 'Tous les modes',
    de: 'Alle Modi'
  },
  'history.sort.by.date': {
    ru: 'По дате',
    en: 'By Date',
    es: 'Por Fecha',
    fr: 'Par Date',
    de: 'Nach Datum'
  },
  'history.sort.by.title': {
    ru: 'По названию',
    en: 'By Title',
    es: 'Por Título',
    fr: 'Par Titre',
    de: 'Nach Titel'
  },

  // Chat interface
  'chat.file.upload': {
    ru: 'Загрузить файл',
    en: 'Upload file',
    es: 'Subir archivo',
    fr: 'Télécharger un fichier',
    de: 'Datei hochladen'
  },
  'chat.send.message': {
    ru: 'Отправить сообщение',
    en: 'Send message',
    es: 'Enviar mensaje',
    fr: 'Envoyer un message',
    de: 'Nachricht senden'
  },
  'chat.message.placeholder': {
    ru: 'Введите сообщение...',
    en: 'Type a message...',
    es: 'Escribe un mensaje...',
    fr: 'Tapez un message...',
    de: 'Nachricht eingeben...'
  },

  // File upload
  'file.select.from.computer': {
    ru: 'Выбрать с компьютера',
    en: 'Select from computer',
    es: 'Seleccionar de la computadora',
    fr: 'Sélectionner depuis l\'ordinateur',
    de: 'Vom Computer auswählen'
  },
  'file.take.photo': {
    ru: 'Сделать фото',
    en: 'Take photo',
    es: 'Tomar foto',
    fr: 'Prendre une photo',
    de: 'Foto aufnehmen'
  },
  'file.upload.error': {
    ru: 'Ошибка загрузки файла',
    en: 'File upload error',
    es: 'Error al subir archivo',
    fr: 'Erreur de téléchargement de fichier',
    de: 'Datei-Upload-Fehler'
  },

  // Advanced Chat
  'chat.export': {
    ru: 'Экспорт чата',
    en: 'Export chat',
    es: 'Exportar chat',
    fr: 'Exporter le chat',
    de: 'Chat exportieren'
  },
  'chat.clear': {
    ru: 'Очистить чат',
    en: 'Clear chat',
    es: 'Limpiar chat',
    fr: 'Effacer le chat',
    de: 'Chat löschen'
  },
  'chat.start.conversation': {
    ru: 'Начните общение',
    en: 'Start conversation',
    es: 'Iniciar conversación',
    fr: 'Commencer la conversation',
    de: 'Gespräch beginnen'
  },
  'chat.chat.active': {
    ru: 'Чат активен',
    en: 'Chat active',
    es: 'Chat activo',
    fr: 'Chat actif',
    de: 'Chat aktiv'
  },
  'chat.ask.question': {
    ru: 'Задайте любой вопрос и получите развернутый ответ от AI-ассистента',
    en: 'Ask any question and get a detailed answer from the AI assistant',
    es: 'Haz cualquier pregunta y obtén una respuesta detallada del asistente de IA',
    fr: 'Posez n\'importe quelle question et obtenez une réponse détaillée de l\'assistant IA',
    de: 'Stellen Sie jede Frage und erhalten Sie eine detaillierte Antwort vom KI-Assistenten'
  },
  'chat.web.command': {
    ru: 'Дайте команду для работы с веб-страницами или задайте вопрос',
    en: 'Give a command to work with web pages or ask a question',
    es: 'Dé un comando para trabajar con páginas web o haga una pregunta',
    fr: 'Donnez une commande pour travailler avec des pages web ou posez une question',
    de: 'Geben Sie einen Befehl zum Arbeiten mit Webseiten oder stellen Sie eine Frage'
  },
  'chat.ai.assistant': {
    ru: 'AI Ассистент',
    en: 'AI Assistant',
    es: 'Asistente de IA',
    fr: 'Assistant IA',
    de: 'KI-Assistent'
  },
  'chat.agent.j': {
    ru: 'Agent J',
    en: 'Agent J',
    es: 'Agent J',
    fr: 'Agent J',
    de: 'Agent J'
  },
  'chat.messages.count': {
    ru: 'сообщений',
    en: 'messages',
    es: 'mensajes',
    fr: 'messages',
    de: 'Nachrichten'
  },
  'chat.voice.indicator': {
    ru: 'голос',
    en: 'voice',
    es: 'voz',
    fr: 'voix',
    de: 'Stimme'
  },
  'chat.model.agent.desc': {
    ru: 'ИИ браузер ассистент',
    en: 'AI browser assistant',
    es: 'Asistente de navegador IA',
    fr: 'Assistant de navigateur IA',
    de: 'KI-Browser-Assistent'
  },
  'chat.model.ask.desc': {
    ru: 'Спроси что угодно',
    en: 'Ask anything',
    es: 'Pregunta lo que quieras',
    fr: 'Demandez n\'importe quoi',
    de: 'Frag alles'
  },

  // Time formatting
  'time.now': {
    ru: 'сейчас',
    en: 'now',
    es: 'ahora',
    fr: 'maintenant',
    de: 'jetzt'
  },
  'time.minutes.ago': {
    ru: 'м назад',
    en: 'm ago',
    es: 'm atrás',
    fr: 'm il y a',
    de: 'm vor'
  },
  'time.hours.ago': {
    ru: 'ч назад',
    en: 'h ago',
    es: 'h atrás',
    fr: 'h il y a',
    de: 'h vor'
  },

  // ASK Chat specifics
  'ask.thinking': {
    ru: 'Думаю...',
    en: 'Thinking...',
    es: 'Pensando...',
    fr: 'Je réfléchis...',
    de: 'Denke nach...'
  },
  'ask.analyzing': {
    ru: 'Анализирую...',
    en: 'Analyzing...',
    es: 'Analizando...',
    fr: 'Analyse...',
    de: 'Analysiere...'
  },
  'ask.generating': {
    ru: 'Генерирую ответ...',
    en: 'Generating response...',
    es: 'Generando respuesta...',
    fr: 'Génération de la réponse...',
    de: 'Generiere Antwort...'
  },
  'ask.sources': {
    ru: 'Источники',
    en: 'Sources',
    es: 'Fuentes',
    fr: 'Sources',
    de: 'Quellen'
  },
  'ask.related.questions': {
    ru: 'Связанные вопросы',
    en: 'Related questions',
    es: 'Preguntas relacionadas',
    fr: 'Questions connexes',
    de: 'Verwandte Fragen'
  },
  'ask.follow.up': {
    ru: 'Уточнить',
    en: 'Follow up',
    es: 'Hacer seguimiento',
    fr: 'Suivi',
    de: 'Nachfragen'
  },

  // Agent-specific translations
  'agent.browser.actions': {
    ru: 'Действия браузера',
    en: 'Browser actions',
    es: 'Acciones del navegador',
    fr: 'Actions du navigateur',
    de: 'Browser-Aktionen'
  },
  'agent.no.actions': {
    ru: 'Нет действий для отображения',
    en: 'No actions to display',
    es: 'No hay acciones para mostrar',
    fr: 'Aucune action à afficher',
    de: 'Keine Aktionen anzuzeigen'
  },
  'agent.executing.commands': {
    ru: 'Выполняю команды',
    en: 'Executing commands',
    es: 'Ejecutando comandos',
    fr: 'Exécution des commandes',
    de: 'Befehle ausführen'
  },
  'agent.please.wait': {
    ru: 'Пожалуйста, подождите...',
    en: 'Please wait...',
    es: 'Por favor espere...',
    fr: 'Veuillez patienter...',
    de: 'Bitte warten...'
  },
  'agent.status.pending': {
    ru: 'Ожидает',
    en: 'Pending',
    es: 'Pendiente',
    fr: 'En attente',
    de: 'Ausstehend'
  },
  'agent.status.executing': {
    ru: 'Выполняется',
    en: 'Executing',
    es: 'Ejecutando',
    fr: 'En cours',
    de: 'Ausführen'
  },
  'agent.status.completed': {
    ru: 'Завершено',
    en: 'Completed',
    es: 'Completado',
    fr: 'Terminé',
    de: 'Abgeschlossen'
  },
  'agent.status.failed': {
    ru: 'Ошибка',
    en: 'Failed',
    es: 'Falló',
    fr: 'Échoué',
    de: 'Fehlgeschlagen'
  },
  'agent.action.navigation': {
    ru: 'Навигация',
    en: 'Navigation',
    es: 'Navegación',
    fr: 'Navigation',
    de: 'Navigation'
  },
  'agent.action.click': {
    ru: 'Клик',
    en: 'Click',
    es: 'Clic',
    fr: 'Clic',
    de: 'Klick'
  },
  'agent.action.fill': {
    ru: 'З��полнение',
    en: 'Fill',
    es: 'Rellenar',
    fr: 'Remplir',
    de: 'Ausfüllen'
  },
  'agent.action.scroll': {
    ru: 'Прокрутка',
    en: 'Scroll',
    es: 'Desplazar',
    fr: 'Défiler',
    de: 'Scrollen'
  },
  'agent.action.analyze': {
    ru: 'Анализ',
    en: 'Analyze',
    es: 'Analizar',
    fr: 'Analyser',
    de: 'Analysieren'
  },
  'agent.action.extract': {
    ru: 'Извлечение',
    en: 'Extract',
    es: 'Extraer',
    fr: 'Extraire',
    de: 'Extrahieren'
  },
  'agent.action.wait': {
    ru: 'Ожидание',
    en: 'Wait',
    es: 'Esperar',
    fr: 'Attendre',
    de: 'Warten'
  },
  'agent.action.complete': {
    ru: 'Завершение',
    en: 'Complete',
    es: 'Completar',
    fr: 'Terminer',
    de: 'Abschließen'
  },
  'agent.target': {
    ru: 'Цель',
    en: 'Target',
    es: 'Objetivo',
    fr: 'Cible',
    de: 'Ziel'
  },
  'agent.value': {
    ru: 'Значение',
    en: 'Value',
    es: 'Valor',
    fr: 'Valeur',
    de: 'Wert'
  },
  'agent.completed': {
    ru: 'завершено',
    en: 'completed',
    es: 'completado',
    fr: 'terminé',
    de: 'abgeschlossen'
  },
  'agent.failed': {
    ru: 'ошибок',
    en: 'failed',
    es: 'falló',
    fr: 'échoué',
    de: 'fehlgeschlagen'
  },
  'agent.result': {
    ru: 'Результат',
    en: 'Result',
    es: 'Resultado',
    fr: 'Résultat',
    de: 'Ergebnis'
  },
  'agent.view.screenshot': {
    ru: 'Посмотреть скриншот',
    en: 'View screenshot',
    es: 'Ver captura',
    fr: 'Voir capture',
    de: 'Screenshot anzeigen'
  },
  'agent.total.actions': {
    ru: 'Всего действий',
    en: 'Total actions',
    es: 'Total acciones',
    fr: 'Total actions',
    de: 'Gesamtaktionen'
  },
  'agent.give.command.or.ask': {
    ru: 'Дайте команду для автоматизации браузера или задайте вопрос AI-ассистенту',
    en: 'Give a command for browser automation or ask the AI assistant',
    es: 'Dé un comando para automatización del navegador o pregunte al asistente de IA',
    fr: 'Donnez une commande pour l\'automatisation du navigateur ou posez une question à l\'assistant IA',
    de: 'Geben Sie einen Befehl für Browser-Automatisierung oder fragen Sie den KI-Assistenten'
  },
  'agent.analyzing.page': {
    ru: 'Анализирую страницу',
    en: 'Analyzing page',
    es: 'Analizando página',
    fr: 'Analyse de la page',
    de: 'Seite analysieren'
  },
  'agent.extracting.elements': {
    ru: 'Извлекаю элементы',
    en: 'Extracting elements',
    es: 'Extrayendo elementos',
    fr: 'Extraction des éléments',
    de: 'Elemente extrahieren'
  },
  'agent.task.complete': {
    ru: 'Завершение задачи',
    en: 'Task completion',
    es: 'Finalización de tarea',
    fr: 'Achèvement de la tâche',
    de: 'Aufgabe abschließen'
  },
  'agent.processing.command': {
    ru: 'Обрабатываю команду...',
    en: 'Processing command...',
    es: 'Procesando comando...',
    fr: 'Traitement de la commande...',
    de: 'Befehl verarbeiten...'
  },
  'agent.page.analyzed': {
    ru: 'Страница проанализирована',
    en: 'Page analyzed',
    es: 'Página analizada',
    fr: 'Page analysée',
    de: 'Seite analysiert'
  },
  'agent.elements.found': {
    ru: 'Элементы найдены',
    en: 'Elements found',
    es: 'Elementos encontrados',
    fr: 'Éléments trouvés',
    de: 'Elemente gefunden'
  },
  'agent.task.completed': {
    ru: 'Задача выполнена',
    en: 'Task completed',
    es: 'Tarea completada',
    fr: 'Tâche terminée',
    de: 'Aufgabe abgeschlossen'
  },
  'agent.command.completed': {
    ru: 'Команда успешно выполнена!',
    en: 'Command completed successfully!',
    es: '¡Comando completado con éxito!',
    fr: 'Commande terminée avec succès!',
    de: 'Befehl erfolgreich abgeschlossen!'
  },
  'agent.what.else.help': {
    ru: 'Чем еще могу помочь?',
    en: 'What else can I help with?',
    es: '¿En qué más puedo ayudar?',
    fr: 'Que puis-je aider d\'autre?',
    de: 'Womit kann ich sonst noch helfen?'
  },
  'agent.analyze.another.page': {
    ru: 'Проанализировать другую страницу',
    en: 'Analyze another page',
    es: 'Analizar otra página',
    fr: 'Analyser une autre page',
    de: 'Eine andere Seite analysieren'
  },
  'browser.minimize': {
    ru: 'Свернуть',
    en: 'Minimize',
    es: 'Minimizar',
    fr: 'Réduire',
    de: 'Minimieren'
  },
  'browser.maximize': {
    ru: 'Развернуть',
    en: 'Maximize',
    es: 'Maximizar',
    fr: 'Agrandir',
    de: 'Maximieren'
  },

  // Additional missing translations
  'common.or': {
    ru: 'или',
    en: 'or',
    es: 'o',
    fr: 'ou',
    de: 'oder'
  },
  'auth.email.required': {
    ru: 'Email обязателен',
    en: 'Email is required',
    es: 'El email es obligatorio',
    fr: 'L\'email est requis',
    de: 'E-Mail ist erforderlich'
  },
  'auth.email.invalid': {
    ru: 'Неверный формат email',
    en: 'Invalid email format',
    es: 'Formato de email inválido',
    fr: 'Format d\'email invalide',
    de: 'Ungültiges E-Mail-Format'
  },
  'auth.password.required': {
    ru: 'Пароль обязателен',
    en: 'Password is required',
    es: 'La contraseña es obligatoria',
    fr: 'Le mot de passe est requis',
    de: 'Passwort ist erforderlich'
  },
  'auth.password.too.short': {
    ru: 'Пароль слишком короткий',
    en: 'Password is too short',
    es: 'La contraseña es muy corta',
    fr: 'Le mot de passe est trop court',
    de: 'Passwort ist zu kurz'
  },
  'auth.passwords.no.match': {
    ru: 'Пароли не совпадают',
    en: 'Passwords do not match',
    es: 'Las contraseñas no coinciden',
    fr: 'Les mots de passe ne correspondent pas',
    de: 'Passwörter stimmen nicht überein'
  },
  'auth.error.credentials': {
    ru: 'Неверные учетные данные',
    en: 'Invalid credentials',
    es: 'Credenciales inválidas',
    fr: 'Identifiants invalides',
    de: 'Ungültige Anmeldedaten'
  },
  'auth.error.provider': {
    ru: 'Ошибка входа через',
    en: 'Login error with',
    es: 'Error de inicio de sesión con',
    fr: 'Erreur de connexion avec',
    de: 'Anmeldefehler mit'
  },
  'auth.confirm.password.placeholder': {
    ru: 'Подтвердите пароль',
    en: 'Confirm password',
    es: 'Confirmar contraseña',
    fr: 'Confirmer le mot de passe',
    de: 'Passwort bestätigen'
  },
  'auth.signup.desc': {
    ru: 'Создайте новый аккаунт',
    en: 'Create a new account',
    es: 'Crear una nueva cuenta',
    fr: 'Créer un nouveau compte',
    de: 'Neues Konto erstellen'
  },
  'auth.login.desc': {
    ru: 'Войдите в свой аккаунт',
    en: 'Sign in to your account',
    es: 'Inicia sesión en tu cuenta',
    fr: 'Connectez-vous à votre compte',
    de: 'Melden Sie sich in Ihrem Konto an'
  },
  'auth.loading': {
    ru: 'Загрузка...',
    en: 'Loading...',
    es: 'Cargando...',
    fr: 'Chargement...',
    de: 'Laden...'
  },
  'auth.create.account': {
    ru: 'Создать аккаунт',
    en: 'Create account',
    es: 'Crear cuenta',
    fr: 'Créer un compte',
    de: 'Konto erstellen'
  },

  // Home screen
  'home.this': {
    ru: 'это',
    en: 'This',
    es: 'Este',
    fr: 'Ceci',
    de: 'Das'
  },

  // Input placeholders
  'input.placeholder.ai.command': {
    ru: 'AI команда...',
    en: 'AI command...',
    es: 'Comando IA...',
    fr: 'Commande IA...',
    de: 'KI-Befehl...'
  },
  'input.placeholder.search.url': {
    ru: 'Поиск или URL...',
    en: 'Search or URL...',
    es: 'Buscar o URL...',
    fr: 'Recherche ou URL...',
    de: 'Suche oder URL...'
  },
  'input.placeholder.question.ai': {
    ru: 'Вопрос AI...',
    en: 'AI question...',
    es: 'Pregunta IA...',
    fr: 'Question IA...',
    de: 'KI-Frage...'
  },
  'input.placeholder.message.ai': {
    ru: 'Сообщение AI...',
    en: 'AI message...',
    es: 'Mensaje IA...',
    fr: 'Message IA...',
    de: 'KI-Nachricht...'
  },
  'input.placeholder.ai.command.chat': {
    ru: 'AI команда (в чат)...',
    en: 'AI command (to chat)...',
    es: 'Comando IA (al chat)...',
    fr: 'Commande IA (au chat)...',
    de: 'KI-Befehl (zum Chat)...'
  },
  'input.placeholder.default': {
    ru: 'Введите запрос...',
    en: 'Enter query...',
    es: 'Ingrese consulta...',
    fr: 'Entrez la requête...',
    de: 'Anfrage eingeben...'
  },

  // History filters and options
  'history.filter.all.modes': {
    ru: 'Все режимы',
    en: 'All modes',
    es: 'Todos los modos',
    fr: 'Tous les modes',
    de: 'Alle Modi'
  },
  'history.sort.by.date': {
    ru: 'По дате',
    en: 'By date',
    es: 'Por fecha',
    fr: 'Par date',
    de: 'Nach Datum'
  },
  'history.sort.by.title': {
    ru: 'По названию',
    en: 'By title',
    es: 'Por título',
    fr: 'Par titre',
    de: 'Nach Titel'
  },
  'history.no.results': {
    ru: 'Ничего не найдено',
    en: 'Nothing found',
    es: 'No se encontró nada',
    fr: 'Rien trouvé',
    de: 'Nichts gefunden'
  },
  'history.try.different.search': {
    ru: 'Попробуйте изменить поисковый запрос',
    en: 'Try changing the search query',
    es: 'Intenta cambiar la consulta de búsqueda',
    fr: 'Essayez de modifier la requête de recherche',
    de: 'Versuchen Sie, die Suchanfrage zu ändern'
  },
  'history.start.using': {
    ru: 'Начните использовать AI-Jarvis, чтобы создать историю чатов',
    en: 'Start using AI-Jarvis to create chat history',
    es: 'Comienza a usar AI-Jarvis para crear historial de chats',
    fr: 'Commencez à utiliser AI-Jarvis pour créer un historique de chat',
    de: 'Beginnen Sie mit AI-Jarvis, um einen Chat-Verlauf zu erstellen'
  },
  'history.new.chat': {
    ru: 'Новый чат',
    en: 'New chat',
    es: 'Nuevo chat',
    fr: 'Nouveau chat',
    de: 'Neuer Chat'
  },
  'history.go.to.home': {
    ru: 'Перейти на главную',
    en: 'Go to home',
    es: 'Ir al inicio',
    fr: 'Aller à l\'accueil',
    de: 'Zur Startseite'
  },
  'history.messages.count': {
    ru: 'сообщений',
    en: 'messages',
    es: 'mensajes',
    fr: 'messages',
    de: 'Nachrichten'
  },

  // Browser actions
  'browser.minimize': {
    ru: 'Свернуть',
    en: 'Minimize',
    es: 'Minimizar',
    fr: 'Réduire',
    de: 'Minimieren'
  },
  'browser.maximize': {
    ru: 'Развернуть',
    en: 'Maximize',
    es: 'Maximizar',
    fr: 'Agrandir',
    de: 'Maximieren'
  },
  'browser.open.chat': {
    ru: 'Открыть чат',
    en: 'Open chat',
    es: 'Abrir chat',
    fr: 'Ouvrir le chat',
    de: 'Chat öffnen'
  }
};

export function getTranslation(key: string, language: Language): string {
  const translation = translations[key];
  if (!translation) {
    console.warn(`Translation missing for key: ${key}`);
    return key;
  }
  
  return translation[language] || translation.ru || key;
}

export function useTranslation(language: Language) {
  return (key: string) => getTranslation(key, language);
}