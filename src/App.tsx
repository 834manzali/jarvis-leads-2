import { useEffect, useState, Suspense, lazy } from 'react';
import { AppProvider, useAppStore } from './store/appStore';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LoadingFallback } from './components/LoadingFallback';

import { useAudio } from './services/audioService';
import { withTimeout, DEFAULT_TIMEOUTS } from './services/timeoutService';
import { useTranslation } from './services/localization';
import { SimpleToaster } from './components/SimpleToaster';

// Lazy load heavy components to prevent initial load timeouts
const AuthScreen = lazy(() => import('./screens/AuthScreen').then(module => ({ default: module.AuthScreen })));
const DashboardScreen = lazy(() => import('./screens/DashboardScreen').then(module => ({ default: module.DashboardScreen })));
const LeadGenScreen = lazy(() => import('./screens/LeadGenScreen').then(module => ({ default: module.LeadGenScreen })));
const BalanceScreen = lazy(() => import('./screens/BalanceScreen').then(module => ({ default: module.BalanceScreen })));
const LandingScreen = lazy(() => import('./screens/LandingScreen').then(module => ({ default: module.LandingScreen })));
const AdminScreen = lazy(() => import('./screens/AdminScreen').then(module => ({ default: module.AdminScreen })));
const ProjectsScreen = lazy(() => import('./screens/ProjectsScreen').then(module => ({ default: module.ProjectsScreen })));
const WalletScreen = lazy(() => import('./screens/WalletScreen').then(module => ({ default: module.WalletScreen })));
const PartnersScreen = lazy(() => import('./screens/PartnersScreen').then(module => ({ default: module.PartnersScreen })));
const LeadGenOnboarding = lazy(() => import('./components/LeadGenOnboarding').then(module => ({ default: module.LeadGenOnboarding })));

function AppContent() {
  const { currentScreen, auth, settings, isFirstLaunch, markLaunchComplete } = useAppStore();
  const { playSound } = useAudio();
  const [hasPlayedWelcome, setHasPlayedWelcome] = useState(false);

  const t = useTranslation(settings.language);

  // Apply theme on app load and when settings change
  useEffect(() => {
    try {
      // Apply theme based on settings
      if (settings.theme === 'light') {
        document.documentElement.classList.remove('dark');
      } else {
        // Default dark theme as per design requirements
        document.documentElement.classList.add('dark');
      }
    } catch (error) {
      console.warn('Theme application failed:', error);
    }
  }, [settings.theme]);



  // Play welcome sound with proper timeout handling
  useEffect(() => {
    // Only play welcome sound once per session when user reaches home screen
    if (auth.isAuthenticated && currentScreen === 'home' && !hasPlayedWelcome) {
      let timeoutId: NodeJS.Timeout;
      
      const playWelcomeSound = async () => {
        try {
          console.log('Playing welcome sound for authenticated user on home screen');
          // Use timeout protection for welcome sound
          await withTimeout(
            playSound('app_welcome'), 
            { timeout: DEFAULT_TIMEOUTS.AUDIO, message: 'Welcome sound timeout' }
          );
          setHasPlayedWelcome(true);
        } catch (error) {
          console.warn('Welcome sound failed:', error);
          setHasPlayedWelcome(true); // Prevent retry loops
        }
      };

      // Delay the sound with timeout protection
      timeoutId = setTimeout(playWelcomeSound, 1500);
      
      return () => {
        if (timeoutId) {
          clearTimeout(timeoutId);
        }
      };
    }
  }, [auth.isAuthenticated, currentScreen, playSound, hasPlayedWelcome]);



  // Render current screen based on authentication and navigation state
  const renderCurrentScreen = () => {
    try {
      // If not authenticated, show landing page by default
      if (!auth.isAuthenticated && currentScreen !== 'auth') {
        return (
          <Suspense fallback={<LoadingFallback message="Загрузка..." />}>
            <LandingScreen />
          </Suspense>
        );
      }

      // Show auth screen only when explicitly navigated to
      if (!auth.isAuthenticated && currentScreen === 'auth') {
        return (
          <Suspense fallback={<LoadingFallback message={t('loading.auth')} />}>
            <AuthScreen />
          </Suspense>
        );
      }

      // Render based on current screen with timeout protection
      switch (currentScreen) {
        case 'home':
          return (
            <Suspense fallback={<LoadingFallback message={t('loading.home')} />}>
              <DashboardScreen />
            </Suspense>
          );
        case 'dashboard':
          return (
            <Suspense fallback={<LoadingFallback message="Загрузка панели управления..." />}>
              <DashboardScreen />
            </Suspense>
          );
        case 'leadgen':
          return (
            <Suspense fallback={<LoadingFallback message="Загрузка LeadGen..." />}>
              <LeadGenScreen />
            </Suspense>
          );
        case 'balance':
          return (
            <Suspense fallback={<LoadingFallback message="Загрузка баланса..." />}>
              <BalanceScreen />
            </Suspense>
          );
        case 'auth':
          return (
            <Suspense fallback={<LoadingFallback message={t('loading.auth')} />}>
              <AuthScreen />
            </Suspense>
          );
        case 'admin':
          return (
            <Suspense fallback={<LoadingFallback message="Загрузка админ панели..." />}>
              <AdminScreen />
            </Suspense>
          );
        case 'projects':
          return (
            <Suspense fallback={<LoadingFallback message="Загрузка проектов..." />}>
              <ProjectsScreen />
            </Suspense>
          );
        case 'wallet':
          return (
            <Suspense fallback={<LoadingFallback message="Загрузка кошелька..." />}>
              <WalletScreen />
            </Suspense>
          );
        case 'partners':
          return (
            <Suspense fallback={<LoadingFallback message="Загрузка партнерской программы..." />}>
              <PartnersScreen />
            </Suspense>
          );
        default:
          return (
            <Suspense fallback={<LoadingFallback message="Загрузка панели управления..." />}>
              <DashboardScreen />
            </Suspense>
          );
      }
    } catch (error) {
      console.error('Screen rendering error:', error);
      // Fallback to dashboard screen on error
      return (
        <Suspense fallback={<LoadingFallback message={t('loading.recovery')} />}>
          <DashboardScreen />
        </Suspense>
      );
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {renderCurrentScreen()}
      
      {/* LeadGen Onboarding - показывается поверх любого экрана для авторизованных пользователей */}
      {auth.isAuthenticated && (
        <Suspense fallback={null}>
          <LeadGenOnboarding onComplete={() => {
            console.log('LeadGen onboarding завершен');
            // После завершения просто остаемся на текущем экране
          }} />
        </Suspense>
      )}
      
      <SimpleToaster />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </ErrorBoundary>
  );
}