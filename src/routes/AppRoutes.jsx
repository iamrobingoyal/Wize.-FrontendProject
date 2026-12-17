import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout.jsx';
import { ProtectedRoute } from './ProtectedRoute.jsx';
import { GuestRoute } from './GuestRoute.jsx';
import { LoadingSpinner } from '../components/common/LoadingSpinner.jsx';
import { AccountLayout } from '../components/account/AccountLayout.jsx';

const Home = lazy(() => import('../pages/Home.jsx'));
const Academy = lazy(() => import('../pages/Academy.jsx'));
const AcademyDemo = lazy(() => import('../pages/AcademyDemo.jsx'));
const ModuleDetails = lazy(() => import('../pages/ModuleDetails.jsx'));
const Lesson = lazy(() => import('../pages/Lesson.jsx'));
const Simulation = lazy(() => import('../pages/Simulation.jsx'));
const Shield = lazy(() => import('../pages/Shield.jsx'));
const Help = lazy(() => import('../pages/Help.jsx'));
const Login = lazy(() => import('../pages/Login.jsx'));
const Signup = lazy(() => import('../pages/Signup.jsx'));
const Onboarding = lazy(() => import('../pages/Onboarding.jsx'));
const Account = lazy(() => import('../pages/Account.jsx'));
const AccountHistory = lazy(() => import('../pages/AccountHistory.jsx'));
const AccountSettings = lazy(() => import('../pages/AccountSettings.jsx'));
const NotFound = lazy(() => import('../pages/NotFound.jsx'));

export function AppRoutes() {
  return (
    <MainLayout>
      <Suspense fallback={<LoadingSpinner label="Loading page..." />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/login"
            element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <GuestRoute>
                <Signup />
              </GuestRoute>
            }
          />
          <Route path="/shield" element={<Shield />} />
          <Route path="/help" element={<Help />} />

          <Route path="/academy">
            <Route index element={<Academy />} />
            <Route path="demo" element={<AcademyDemo />} />
            <Route
              path=":moduleId"
              element={
                <ProtectedRoute>
                  <ModuleDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path=":moduleId/lesson/:lessonId"
              element={
                <ProtectedRoute>
                  <Lesson />
                </ProtectedRoute>
              }
            />
            <Route
              path=":moduleId/simulation"
              element={
                <ProtectedRoute>
                  <Simulation />
                </ProtectedRoute>
              }
            />
          </Route>

          <Route
            path="/onboarding"
            element={
              <ProtectedRoute>
                <Onboarding />
              </ProtectedRoute>
            }
          />

          <Route
            path="/account"
            element={
              <ProtectedRoute>
                <AccountLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Account />} />
            <Route path="history" element={<AccountHistory />} />
            <Route path="settings" element={<AccountSettings />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </MainLayout>
  );
}
