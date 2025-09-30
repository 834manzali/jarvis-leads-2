// Core application types
export type AppMode = 'leadgen';

export type Screen = 'landing' | 'auth' | 'home' | 'dashboard' | 'leadgen' | 'balance' | 'admin' | 'projects' | 'wallet' | 'partners';

export type AuthProvider = 'email' | 'google' | 'apple';

export type VoiceState = 'idle' | 'listening' | 'processing';

export type Theme = 'light' | 'dark';

export type Language = 'en' | 'ru' | 'es' | 'fr' | 'de';

// User and Auth types
export interface User {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  subscription?: SubscriptionPlan;
  affiliateCode?: string;
  createdAt: Date;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  error?: string;
}

// Quick Actions types
export interface QuickAction {
  id: string;
  title: string;
  description?: string;
  command: string;
  icon: string;
  isCustom: boolean;
  category?: string;
}

// File types
export interface MessageFile {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  preview?: string;
}

// Content grouping types (like Perplexity)
export interface ContentGroup {
  id: string;
  type: 'text' | 'heading' | 'list' | 'code' | 'files' | 'images' | 'link';
  content?: string;
  level?: 1 | 2 | 3; // For headings
  language?: string; // For code blocks
  items?: string[]; // For lists
  files?: MessageFile[]; // For file groups
  images?: MessageFile[]; // For image groups
  url?: string; // For links
  title?: string; // For links
  description?: string; // For links
}

// Chat and History types
export interface ChatMessage {
  id: string;
  content: string;
  timestamp: Date;
  role: 'user' | 'assistant';
  type: 'text' | 'voice';
  isRead?: boolean;
  files?: MessageFile[];
  contentGroups?: ContentGroup[];
  sources?: Array<{ title: string; url: string; favicon?: string }>;
  relatedQuestions?: string[];
  // Agent-specific fields
  agentActions?: AgentAction[];
  agentExecuting?: boolean;
  executionProgress?: number;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  mode: AppMode;
  createdAt: Date;
  updatedAt: Date;
}

// Browser tab types
export interface BrowserTab {
  id: string;
  url: string;
  title: string;
  favicon?: string;
  loading: boolean;
  canGoBack: boolean;
  canGoForward: boolean;
  history: string[];
  historyIndex: number;
  mode: AppMode;
  createdAt: Date;
  updatedAt: Date;
}

// Browser types
export interface BrowserState {
  tabs: BrowserTab[];
  activeTabId?: string;
  favorites: string[];
  currentAction?: AIAction;
}

export interface AIAction {
  id: string;
  type: 'analyzing' | 'highlighting' | 'clicking' | 'scrolling' | 'extracting';
  description: string;
  progress: number;
  target?: string;
}

// Agent action types for detailed browser automation
export interface AgentAction {
  id: string;
  type: 'navigation' | 'click' | 'fill' | 'scroll' | 'analyze' | 'extract' | 'wait' | 'complete';
  description: string;
  target?: string;
  value?: string;
  status: 'pending' | 'executing' | 'completed' | 'failed';
  progress?: number;
  timestamp: Date;
  result?: string;
  screenshot?: string;
}

// Settings types
export interface AppSettings {
  theme: Theme;
  language: Language;
  voiceEnabled: boolean;
  notifications: boolean;
  affiliateCode?: string;
  subscription?: SubscriptionPlan;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  period: 'monthly' | 'yearly';
  features: string[];
  active: boolean;
}

// Application State
export interface AppState {
  currentScreen: Screen;
  currentMode: AppMode;
  voiceState: VoiceState;
  auth: AuthState;
  settings: AppSettings;
  quickActions: QuickAction[];
  chatSessions: ChatSession[];
  currentSession?: ChatSession;
  browser: BrowserState;
  loading: boolean;
  error?: string;
  isFirstLaunch: boolean;
}

// Events and Actions
export type AppEvent = 
  | { type: 'NAVIGATE_TO_SCREEN'; screen: Screen }
  | { type: 'SWITCH_MODE'; mode: AppMode }
  | { type: 'SET_MODE'; mode: AppMode }
  | { type: 'ACTIVATE_VOICE' }
  | { type: 'DEACTIVATE_VOICE' }
  | { type: 'LOGIN'; provider: AuthProvider; credentials?: any }
  | { type: 'LOGOUT' }
  | { type: 'ADD_QUICK_ACTION'; action: Omit<QuickAction, 'id'> }
  | { type: 'REMOVE_QUICK_ACTION'; actionId: string }
  | { type: 'EXECUTE_QUICK_ACTION'; actionId: string }
  | { type: 'SEND_MESSAGE'; content: string; messageType: 'text' | 'voice'; role?: 'user' | 'assistant'; files?: MessageFile[]; contentGroups?: ContentGroup[]; sources?: Array<{ title: string; url: string; favicon?: string }>; relatedQuestions?: string[]; agentActions?: AgentAction[]; agentExecuting?: boolean; executionProgress?: number }
  | { type: 'UPDATE_SETTINGS'; settings: Partial<AppSettings> }
  | { type: 'NAVIGATE_BROWSER'; url: string }
  | { type: 'BROWSER_ACTION'; action: string }
  | { type: 'SET_LOADING'; loading: boolean }
  | { type: 'SET_ERROR'; error: string }
  | { type: 'SET_CURRENT_SESSION'; session: ChatSession }
  | { type: 'DELETE_SESSION'; sessionId: string }
  | { type: 'MARK_LAUNCH_COMPLETE' }
  | { type: 'MARK_MESSAGES_READ'; sessionId: string }
  // Browser tab events
  | { type: 'CREATE_TAB'; mode: AppMode; url?: string }
  | { type: 'CLOSE_TAB'; tabId: string }
  | { type: 'SWITCH_TAB'; tabId: string }
  | { type: 'UPDATE_TAB'; tabId: string; updates: Partial<Pick<BrowserTab, 'url' | 'title' | 'favicon' | 'loading' | 'canGoBack' | 'canGoForward'>> }
  | { type: 'NAVIGATE_TAB'; tabId: string; url: string };

// Project types for LeadGen
export interface Project {
  id: string;
  name: string;
  status: 'active' | 'paused' | 'stopped';
  dailyLimit: number;
  identifications: number;
  sources: number;
  createdAt: Date;
  updatedAt: Date;
}

// Balance and tokens system
export interface BalanceState {
  tokens: number;
  identifications: number;
  pendingPurchases: PurchaseOrder[];
}

export interface PurchaseOrder {
  id: string;
  type: 'tokens' | 'identifications';
  amount: number;
  totalCost: number;
  discount?: number;
  status: 'pending' | 'completed' | 'failed';
  createdAt: Date;
}