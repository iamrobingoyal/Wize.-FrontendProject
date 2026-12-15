import { useEffect, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { ProgressProvider } from "./state/progress.jsx";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
const Home = lazy(() => import("./pages/Home"));
const Learn = lazy(() => import("./pages/Learn"));
const TopicDetails = lazy(() => import("./pages/TopicDetails"));
const Safety = lazy(() => import("./pages/Safety"));
const Practice = lazy(() => import("./pages/Practice"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Shield = lazy(() => import("./pages/Shield"));
const Recovery = lazy(() => import("./pages/Recovery"));
const Threats = lazy(() => import("./pages/Threats"));
import ProtectedRoute from "./components/ProtectedRoute";

const Advisories = lazy(() => import("./pages/Advisories"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  const { user, setUser, logout } = useAuth();

  return (
    <>
      <ProgressProvider key={user?.id || "guest"} userId={user?.id}>
        <ScrollToTop />
        <a className="skip-link" href="#content">Skip to content</a>
        <Navbar user={user} setUser={logout} />
        <div id="content" tabIndex={-1}>
        <Suspense fallback={<div className="route-loading" role="status">Loading Wize…</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login user={user} setUser={setUser} />} />
          <Route path="/signup" element={<Signup user={user} setUser={setUser} />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/shield" element={<Shield />} />
          <Route path="/practice" element={<ProtectedRoute><Practice /></ProtectedRoute>} />
          <Route path="/practice/:scenarioId" element={<ProtectedRoute><Practice /></ProtectedRoute>} />
          <Route path="/recovery" element={<Recovery />} />
          <Route path="/threats" element={<Threats />} />
          <Route path="/resources"><Route path="updates" element={<Advisories />} /></Route>
          <Route path="/safety" element={<ProtectedRoute><Safety /></ProtectedRoute>} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/learn/:topicId" element={<TopicDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
        </div>
        <Footer />
      </ProgressProvider>
    </>
  );
}
