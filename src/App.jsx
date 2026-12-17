import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ErrorBoundary } from './components/common/ErrorBoundary.jsx';
import { ToastProvider } from './components/common/ToastContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { AccessibilityProvider } from './context/AccessibilityContext.jsx';
import { AssistantProvider } from './context/AssistantContext.jsx';
import { useAuth } from './hooks/useAuth.js';
import { AppRoutes } from './routes/AppRoutes.jsx';

function AppProvidersBridge({ children }) {
  const { user } = useAuth();
  return (
    <AccessibilityProvider activeUserId={user?.userId || null}>
      <AssistantProvider>
        <ToastProvider>{children}</ToastProvider>
      </AssistantProvider>
    </AccessibilityProvider>
  );
}

export function App({ RouterComponent = BrowserRouter }) {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <AuthProvider>
          <AppProvidersBridge>
            <RouterComponent>
              <AppRoutes />
            </RouterComponent>
          </AppProvidersBridge>
        </AuthProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default App;
