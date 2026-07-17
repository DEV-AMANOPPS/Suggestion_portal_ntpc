import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Zap,
  LogOut,
  LayoutDashboard,
  PlusCircle,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import NTPCLogo from "./NTPCLogo.jsx";
import logoImg from "../assets/ntpc_image.jpg";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully.");
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-ntpc-900 to-ntpc-800 text-white border-b border-gold-400/20 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link
          to={user ? (user.role === "admin" ? "/admin" : "/dashboard") : "/"}
          className="flex items-center gap-2.5"
        >
          <div className="w-10 h-10 rounded-lg overflow-hidden shadow-md bg-white/5 flex items-center justify-center">
            <img
              src={logoImg}
              alt="NTPC"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display font-bold text-white text-sm">
              NTPC
            </span>
            <span className="text-gold-400 font-semibold text-[10px]">
              Suggestion Portal
            </span>
          </div>
        </Link>

        {user && (
          <nav className="hidden md:flex items-center gap-1">
            {user.role === "employee" && (
              <>
                <Link
                  to="/dashboard"
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive("/dashboard")
                      ? "bg-gold-500 text-ntpc-900 font-semibold"
                      : "text-white/70 hover:text-white hover:bg-ntpc-700"
                  }`}
                >
                  <LayoutDashboard size={16} /> My Dashboard
                </Link>
                <Link
                  to="/submit"
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive("/submit")
                      ? "bg-gold-500 text-ntpc-900 font-semibold"
                      : "text-white/70 hover:text-white hover:bg-ntpc-700"
                  }`}
                >
                  <PlusCircle size={16} /> New Suggestion
                </Link>
              </>
            )}
            {user.role === "admin" && (
              <Link
                to="/admin"
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive("/admin")
                    ? "bg-gold-500 text-ntpc-900 font-semibold"
                    : "text-white/70 hover:text-white hover:bg-ntpc-700"
                }`}
              >
                <ShieldCheck size={16} /> Admin Dashboard
              </Link>
            )}
          </nav>
        )}

        {user && (
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right leading-tight">
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-[11px] text-gold-300">
                {user.employeeId} ·{" "}
                {user.role === "admin" ? "Administrator" : user.department}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium text-white/80 hover:text-white hover:bg-ntpc-700 transition-colors"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
