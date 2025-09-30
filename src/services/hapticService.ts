/**
 * Apple-style haptic feedback service
 * Provides consistent haptic patterns across the app
 */

export type HapticPattern = 
  | 'light'      // Light tap (30ms)
  | 'medium'     // Medium tap (50ms) 
  | 'heavy'      // Heavy tap (100ms)
  | 'success'    // Success pattern
  | 'warning'    // Warning pattern
  | 'error'      // Error pattern
  | 'selection'  // Selection feedback
  | 'impact'     // Impact feedback
  | 'notification' // Notification pattern
  | 'shake'      // Shake detection response
  | 'voice_start' // Voice activation
  | 'voice_end'   // Voice deactivation

class HapticService {
  private isSupported: boolean;

  constructor() {
    this.isSupported = 'vibrate' in navigator;
  }

  /**
   * Check if haptic feedback is supported
   */
  get supported(): boolean {
    return this.isSupported;
  }

  /**
   * Trigger haptic feedback with specified pattern
   */
  trigger(pattern: HapticPattern): void {
    if (!this.isSupported) return;

    const patterns: Record<HapticPattern, number | number[]> = {
      light: 30,
      medium: 50,
      heavy: 100,
      success: [50, 50, 100],
      warning: [100, 100, 100],
      error: [200, 100, 200],
      selection: 15,
      impact: [30, 30],
      notification: [50, 100, 50, 100, 150],
      shake: [50, 100, 50],
      voice_start: [30, 50, 100],
      voice_end: [100, 50, 30]
    };

    const vibrationPattern = patterns[pattern];
    
    try {
      navigator.vibrate(vibrationPattern);
    } catch (error) {
      console.warn('Haptic feedback failed:', error);
    }
  }

  /**
   * Cancel any ongoing vibration
   */
  cancel(): void {
    if (this.isSupported) {
      navigator.vibrate(0);
    }
  }

  /**
   * Custom vibration pattern
   */
  custom(pattern: number | number[]): void {
    if (!this.isSupported) return;
    
    try {
      navigator.vibrate(pattern);
    } catch (error) {
      console.warn('Custom haptic pattern failed:', error);
    }
  }

  /**
   * Contextual feedback based on UI interaction
   */
  buttonPress(): void {
    this.trigger('light');
  }

  buttonSecondary(): void {
    this.trigger('selection');
  }

  toggleOn(): void {
    this.trigger('medium');
  }

  toggleOff(): void {
    this.trigger('light');
  }

  modalOpen(): void {
    this.trigger('medium');
  }

  modalClose(): void {
    this.trigger('light');
  }

  tabSwitch(): void {
    this.trigger('selection');
  }

  aiActivated(): void {
    this.trigger('voice_start');
  }

  aiDeactivated(): void {
    this.trigger('voice_end');
  }

  agentAction(): void {
    this.trigger('impact');
  }

  errorOccurred(): void {
    this.trigger('error');
  }

  taskCompleted(): void {
    this.trigger('success');
  }

  warningAlert(): void {
    this.trigger('warning');
  }
}

export const hapticService = new HapticService();

/**
 * React hook for haptic feedback
 */
import { useCallback } from 'react';

export function useHaptic() {
  const trigger = useCallback((pattern: HapticPattern) => {
    hapticService.trigger(pattern);
  }, []);

  const buttonPress = useCallback(() => {
    hapticService.buttonPress();
  }, []);

  const buttonSecondary = useCallback(() => {
    hapticService.buttonSecondary();
  }, []);

  const toggleOn = useCallback(() => {
    hapticService.toggleOn();
  }, []);

  const toggleOff = useCallback(() => {
    hapticService.toggleOff();
  }, []);

  const modalOpen = useCallback(() => {
    hapticService.modalOpen();
  }, []);

  const modalClose = useCallback(() => {
    hapticService.modalClose();
  }, []);

  const tabSwitch = useCallback(() => {
    hapticService.tabSwitch();
  }, []);

  const aiActivated = useCallback(() => {
    hapticService.aiActivated();
  }, []);

  const aiDeactivated = useCallback(() => {
    hapticService.aiDeactivated();
  }, []);

  return {
    trigger,
    buttonPress,
    buttonSecondary,
    toggleOn,
    toggleOff,
    modalOpen,
    modalClose,
    tabSwitch,
    aiActivated,
    aiDeactivated,
    supported: hapticService.supported
  };
}