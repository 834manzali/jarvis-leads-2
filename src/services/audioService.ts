/**
 * Audio Service for AI-Jarvis
 * Provides realistic voice interaction sounds and system feedback
 */

export type SoundType = 
  | 'voice_activate'    // Voice activation sound
  | 'voice_deactivate'  // Voice deactivation sound
  | 'listening_pulse'   // Continuous listening pulse
  | 'thinking'          // AI processing sound
  | 'success'           // Task completion
  | 'error'             // Error notification
  | 'notification'      // General notification
  | 'button_press'      // UI interaction (Quick Actions)
  | 'mode_switch'       // Mode switching
  | 'shake_detected'    // Shake activation
  | 'ai_response'       // AI starting response
  | 'toggle_click'      // Toggle/settings switch sound (mechanical keyboard click)
  | 'bubble_pop'        // Model switching (bubble wrap pop)
  | 'profile_popup'     // Profile/settings button (ASMR pop up)
  | 'app_welcome'       // First app launch welcome sound

class AudioService {
  private audioContext: AudioContext | null = null;
  private isEnabled: boolean = true;
  private volume: number = 0.2; // Уменьшена громкость для более деликатного звучания

  constructor() {
    this.initAudioContext();
  }

  private initAudioContext() {
    try {
      // Add timeout protection for audio context initialization
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.audioContext = new AudioContextClass();
        
        // Set up error handling
        if (this.audioContext) {
          this.audioContext.addEventListener?.('statechange', () => {
            console.log('Audio context state:', this.audioContext?.state);
          });
        }
      }
    } catch (error) {
      console.warn('Audio context initialization failed:', error);
      this.audioContext = null;
    }
  }

  /**
   * Enable/disable audio feedback
   */
  setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
  }

  /**
   * Set master volume (0-1)
   */
  setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  /**
   * Create realistic ASMR sounds using noise and filtering
   */
  private createRealisticSound(config: {
    type: 'click' | 'pop' | 'bubble' | 'whoosh';
    duration: number;
    volume: number;
  }): Promise<void> {
    return new Promise((resolve) => {
      if (!this.audioContext || !this.isEnabled) {
        resolve();
        return;
      }

      try {
        const now = this.audioContext.currentTime;
        const bufferSize = this.audioContext.sampleRate * config.duration;
        const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const data = buffer.getChannelData(0);

        // Generate realistic sound patterns
        switch (config.type) {
          case 'click': // Mechanical keyboard click
            for (let i = 0; i < bufferSize; i++) {
              const t = i / this.audioContext.sampleRate;
              // Sharp attack, quick decay - like mechanical switch
              const envelope = Math.exp(-t * 100) * Math.max(0, 1 - t * 20);
              const noise = (Math.random() - 0.5) * 0.3;
              const click = Math.sin(t * Math.PI * 2 * 2000) * envelope * 0.4;
              data[i] = (noise + click) * envelope * config.volume;
            }
            break;

          case 'pop': // ASMR pop-up sound  
            for (let i = 0; i < bufferSize; i++) {
              const t = i / this.audioContext.sampleRate;
              // Bubble-like resonance
              const envelope = Math.exp(-t * 15) * Math.sin(t * Math.PI * 8);
              const bubble = Math.sin(t * Math.PI * 2 * 300) * envelope;
              const harmonics = Math.sin(t * Math.PI * 2 * 600) * envelope * 0.3;
              data[i] = (bubble + harmonics) * config.volume;
            }
            break;

          case 'bubble': // Bubble wrap pop
            for (let i = 0; i < bufferSize; i++) {
              const t = i / this.audioContext.sampleRate;
              // Quick burst with harmonic content
              const envelope = Math.exp(-t * 30) * (1 - Math.exp(-t * 200));
              const fundamental = Math.sin(t * Math.PI * 2 * 150);
              const harmonic2 = Math.sin(t * Math.PI * 2 * 300) * 0.4;
              const harmonic3 = Math.sin(t * Math.PI * 2 * 450) * 0.2;
              const noise = (Math.random() - 0.5) * 0.1 * envelope;
              data[i] = (fundamental + harmonic2 + harmonic3 + noise) * envelope * config.volume;
            }
            break;

          case 'whoosh': // Soft transition sound
            for (let i = 0; i < bufferSize; i++) {
              const t = i / this.audioContext.sampleRate;
              const envelope = Math.sin(t * Math.PI / config.duration);
              const freq = 200 + Math.sin(t * Math.PI * 4) * 100;
              const wave = Math.sin(t * Math.PI * 2 * freq);
              data[i] = wave * envelope * config.volume * 0.3;
            }
            break;
        }

        const source = this.audioContext.createBufferSource();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();

        source.buffer = buffer;
        source.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        // Gentle lowpass filter for warmth
        filter.type = 'lowpass';
        filter.frequency.value = 4000;
        filter.Q.value = 0.7;

        gainNode.gain.value = this.volume * config.volume;

        source.start(now);
        source.onended = () => resolve();
      } catch (error) {
        console.warn('Realistic sound creation failed:', error);
        resolve();
      }
    });
  }

  /**
   * Create oscillator tone (for simple sounds)
   */
  private createTone(frequency: number, duration: number, type: OscillatorType = 'sine', volumeMultiplier: number = 1): Promise<void> {
    return new Promise((resolve) => {
      if (!this.audioContext || !this.isEnabled) {
        resolve();
        return;
      }

      try {
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        const filter = this.audioContext.createBiquadFilter();

        oscillator.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.type = type;
        oscillator.frequency.value = frequency;

        // Soft lowpass filter for warmth
        filter.type = 'lowpass';
        filter.frequency.value = frequency * 2;
        filter.Q.value = 1;

        // Very smooth ASMR-style envelope
        const now = this.audioContext.currentTime;
        const attackTime = Math.min(duration * 0.3, 0.05);
        const releaseTime = Math.min(duration * 0.4, 0.1);
        const sustainTime = duration - attackTime - releaseTime;

        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.exponentialRampToValueAtTime(this.volume * 0.06 * volumeMultiplier, now + attackTime);
        gainNode.gain.setValueAtTime(this.volume * 0.06 * volumeMultiplier, now + attackTime + sustainTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

        oscillator.start(now);
        oscillator.stop(now + duration);

        oscillator.onended = () => resolve();
      } catch (error) {
        console.warn('Audio tone creation failed:', error);
        resolve();
      }
    });
  }

  /**
   * Create complex sound with multiple tones and volume control
   */
  private async createComplexSound(tones: Array<{ freq: number; duration: number; type?: OscillatorType; delay?: number; volume?: number }>) {
    if (!this.isEnabled || !this.audioContext) return;

    try {
      const promises = tones.map((tone, index) => {
        return new Promise<void>((resolve, reject) => {
          const timeoutId = setTimeout(async () => {
            try {
              await this.createTone(tone.freq, tone.duration, tone.type || 'sine', tone.volume || 1);
              resolve();
            } catch (error) {
              console.warn('Tone creation failed:', error);
              resolve(); // Don't fail the entire sound
            }
          }, tone.delay || 0);

          // Add timeout protection for individual tones
          setTimeout(() => {
            clearTimeout(timeoutId);
            resolve();
          }, (tone.delay || 0) + (tone.duration * 1000) + 1000);
        });
      });

      // Add overall timeout protection
      await Promise.race([
        Promise.all(promises),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Complex sound timeout')), 10000)
        )
      ]);
    } catch (error) {
      console.warn('Complex sound creation failed:', error);
    }
  }

  /**
   * Play system sound by type with timeout protection
   */
  async playSound(type: SoundType): Promise<void> {
    if (!this.isEnabled || !this.audioContext) return;

    // Add timeout wrapper to prevent hanging
    const playWithTimeout = async () => {
      // Resume audio context if suspended (required for mobile)
      if (this.audioContext && this.audioContext.state === 'suspended') {
        try {
          await this.audioContext.resume();
        } catch (error) {
          console.warn('Failed to resume audio context:', error);
          return;
        }
      }
    };

    // Execute with timeout protection
    try {
      await Promise.race([
        playWithTimeout(),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Audio context resume timeout')), 5000)
        )
      ]);
    } catch (error) {
      console.warn('Audio context setup failed:', error);
      return;
    }

    if (!this.audioContext) return;

    switch (type) {
      case 'voice_activate':
        // Короткий теплый восходящий тон - быстрое пробуждение
        await this.createComplexSound([
          { freq: 300, duration: 0.12, type: 'sine', volume: 0.7 },
          { freq: 450, duration: 0.15, type: 'sine', delay: 80, volume: 0.8 }
        ]);
        break;

      case 'voice_deactivate':
        // Короткий мягкий нисходящий тон - быстрое расслабление  
        await this.createComplexSound([
          { freq: 450, duration: 0.12, type: 'sine', volume: 0.7 },
          { freq: 300, duration: 0.15, type: 'sine', delay: 80, volume: 0.5 }
        ]);
        break;

      case 'listening_pulse':
        // Очень деликатный пульс - как тихое дыхание
        await this.createTone(300, 0.15, 'sine', 0.3);
        break;

      case 'thinking':
        // Мягкое размышление - низкие теплые тона
        await this.createComplexSound([
          { freq: 200, duration: 0.4, type: 'sine', volume: 0.4 },
          { freq: 250, duration: 0.4, type: 'sine', delay: 200, volume: 0.5 },
          { freq: 180, duration: 0.4, type: 'sine', delay: 400, volume: 0.3 }
        ]);
        break;

      case 'success':
        // Нежный успешный аккорд - теплые гармонии
        await this.createComplexSound([
          { freq: 261, duration: 0.5, type: 'sine', volume: 0.6 }, // C4
          { freq: 329, duration: 0.5, type: 'sine', volume: 0.5 }, // E4
          { freq: 392, duration: 0.5, type: 'sine', volume: 0.4 }  // G4
        ]);
        break;

      case 'error':
        // Мягкое предупреждение - не резкое, но заметное
        await this.createComplexSound([
          { freq: 150, duration: 0.3, type: 'sine', volume: 0.5 },
          { freq: 140, duration: 0.3, type: 'sine', delay: 150, volume: 0.4 }
        ]);
        break;

      case 'notification':
        // Деликатное уведомление - как тихий звонок
        await this.createComplexSound([
          { freq: 440, duration: 0.12, type: 'sine', volume: 0.4 },
          { freq: 550, duration: 0.18, type: 'sine', delay: 120, volume: 0.3 }
        ]);
        break;

      case 'button_press':
        // ASMR Pop Up звук для быстрых действий
        await this.createRealisticSound({
          type: 'pop',
          duration: 0.15,
          volume: 0.6
        });
        break;

      case 'mode_switch':
        // Плавное переключение - как перелив воды
        await this.createRealisticSound({
          type: 'whoosh',
          duration: 0.3,
          volume: 0.5
        });
        break;

      case 'shake_detected':
        // Приятное подтверждение встряхивания
        await this.createComplexSound([
          { freq: 300, duration: 0.12, type: 'sine', volume: 0.6 },
          { freq: 400, duration: 0.12, type: 'sine', delay: 80, volume: 0.7 },
          { freq: 500, duration: 0.15, type: 'sine', delay: 160, volume: 0.5 }
        ]);
        break;

      case 'ai_response':
        // AI начинает говорить - теплое приветствие
        await this.createComplexSound([
          { freq: 220, duration: 0.25, type: 'sine', volume: 0.5 },
          { freq: 280, duration: 0.25, type: 'sine', delay: 150, volume: 0.6 }
        ]);
        break;

      case 'toggle_click':
        // Звук механической клавиатуры (тихий) для настроек
        await this.createRealisticSound({
          type: 'click',
          duration: 0.08,
          volume: 0.4
        });
        break;

      case 'bubble_pop':
        // Звук пузырчатой пленки для переключения моделей
        await this.createRealisticSound({
          type: 'bubble',
          duration: 0.12,
          volume: 0.5
        });
        break;

      case 'profile_popup':
        // ASMR Pop Up для профиля и настроек
        await this.createRealisticSound({
          type: 'pop',
          duration: 0.18,
          volume: 0.7
        });
        break;

      case 'app_welcome':
        // Фирменный звук входа - ангельское футуристичное пение
        await this.createComplexSound([
          // Основная мелодия - как хор ангелов
          { freq: 220, duration: 0.8, type: 'sine', volume: 0.4 }, // A3
          { freq: 330, duration: 0.8, type: 'sine', delay: 200, volume: 0.5 }, // E4
          { freq: 440, duration: 0.8, type: 'sine', delay: 400, volume: 0.6 }, // A4
          { freq: 660, duration: 0.8, type: 'sine', delay: 600, volume: 0.4 }, // E5
          
          // Гармонии - футуристичные обертоны
          { freq: 275, duration: 0.6, type: 'sine', delay: 300, volume: 0.3 }, // C#4
          { freq: 495, duration: 0.6, type: 'sine', delay: 500, volume: 0.3 }, // B4
          { freq: 880, duration: 0.6, type: 'sine', delay: 700, volume: 0.2 }, // A5
          
          // Мягкие басовые тона для глубины
          { freq: 110, duration: 1.2, type: 'sine', volume: 0.2 }, // A2
          { freq: 165, duration: 1.2, type: 'sine', delay: 100, volume: 0.15 }, // E3
          
          // Тонкие высокие призвуки для магии
          { freq: 1320, duration: 0.4, type: 'sine', delay: 800, volume: 0.1 }, // E6
          { freq: 1760, duration: 0.3, type: 'sine', delay: 900, volume: 0.08 } // A6
        ]);
        break;

      default:
        console.warn('Unknown sound type:', type);
    }
  }

  /**
   * Create ambient AI sound (looping) - ASMR style
   */
  async startAmbientSound(): Promise<() => void> {
    if (!this.audioContext || !this.isEnabled) {
      return () => {};
    }

    const oscillator1 = this.audioContext.createOscillator();
    const oscillator2 = this.audioContext.createOscillator();
    const oscillator3 = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    const filter = this.audioContext.createBiquadFilter();

    oscillator1.connect(filter);
    oscillator2.connect(filter);
    oscillator3.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    // Очень низкие, теплые частоты для ASMR эффекта
    oscillator1.type = 'sine';
    oscillator1.frequency.value = 120; // Глубокий басовый тон
    oscillator2.type = 'sine';
    oscillator2.frequency.value = 180; // Средний тон
    oscillator3.type = 'sine';
    oscillator3.frequency.value = 240; // Верхний тон

    filter.type = 'lowpass';
    filter.frequency.value = 800; // Еще более мягкая фильтрация
    filter.Q.value = 0.5;

    gainNode.gain.value = this.volume * 0.03; // Еще тише для ASMR эффекта

    oscillator1.start();
    oscillator2.start();
    oscillator3.start();

    // Stop function
    return () => {
      try {
        oscillator1.stop();
        oscillator2.stop();
        oscillator3.stop();
      } catch (error) {
        // Oscillators already stopped
      }
    };
  }

  /**
   * Dispose resources
   */
  dispose() {
    if (this.audioContext && this.audioContext.state !== 'closed') {
      this.audioContext.close();
    }
  }
}

export const audioService = new AudioService();

/**
 * React hook for audio feedback
 */
import { useCallback } from 'react';

export function useAudio() {
  const playSound = useCallback((type: SoundType) => {
    audioService.playSound(type);
  }, []);

  const setEnabled = useCallback((enabled: boolean) => {
    audioService.setEnabled(enabled);
  }, []);

  const setVolume = useCallback((volume: number) => {
    audioService.setVolume(volume);
  }, []);

  return {
    playSound,
    setEnabled,
    setVolume
  };
}