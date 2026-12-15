import { useAuth } from "../context/AuthContext";
import AuthGate from "./AuthGate";

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <AuthGate />;
  return children;
}
