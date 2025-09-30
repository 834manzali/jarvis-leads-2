/**
 * Timeout Service for AI-Jarvis
 * Provides utilities to prevent operations from hanging
 */

export interface TimeoutConfig {
  timeout: number;
  message?: string;
}

/**
 * Wraps a promise with timeout protection
 */
export function withTimeout<T>(
  promise: Promise<T>, 
  config: TimeoutConfig
): Promise<T> {
  const { timeout, message = 'Operation timeout' } = config;
  
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => {
      reject(new Error(message));
    }, timeout);
  });
  
  return Promise.race([promise, timeoutPromise]);
}

/**
 * Creates a safe async operation that won't hang
 */
export function createSafeOperation<T>(
  operation: () => Promise<T>,
  config: TimeoutConfig
): () => Promise<T | null> {
  return async () => {
    try {
      return await withTimeout(operation(), config);
    } catch (error) {
      console.warn(`Safe operation failed: ${error.message}`);
      return null;
    }
  };
}

/**
 * Default timeout configurations
 */
export const DEFAULT_TIMEOUTS = {
  AUDIO: 5000,        // 5 seconds for audio operations
  NETWORK: 10000,     // 10 seconds for network requests  
  WEBVIEW: 30000,     // 30 seconds for webview loading
  AI_RESPONSE: 15000, // 15 seconds for AI operations
  FILE_UPLOAD: 60000, // 60 seconds for file operations
} as const;

/**
 * Creates timeout-protected version of async functions
 */
export function protectAsync<T extends (...args: any[]) => Promise<any>>(
  fn: T,
  timeout: number,
  errorMessage?: string
): T {
  return (async (...args: any[]) => {
    try {
      return await withTimeout(fn(...args), { 
        timeout, 
        message: errorMessage || `${fn.name} timeout after ${timeout}ms` 
      });
    } catch (error) {
      console.warn(`Protected function ${fn.name} failed:`, error);
      throw error;
    }
  }) as T;
}