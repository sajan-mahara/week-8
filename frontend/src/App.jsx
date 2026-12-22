import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
export default function App() {
  const { user, checkingAuth } = useAuth();
  if (checkingAuth) return <div className="center-screen">Preparing your workspace…</div>;
  return <Routes><Route path="/login" element={user?<Navigate to="/" replace/>:<AuthPage mode="login"/>}/><Route path="/signup" element={user?<Navigate to="/" replace/>:<AuthPage mode="signup"/>}/><Route element={<ProtectedRoute/>}><Route path="/" element={<Dashboard/>}/></Route><Route path="*" element={<Navigate to="/" replace/>}/></Routes>;
}
