import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Users, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";
import NTPCLogo from "../components/NTPCLogo.jsx";

const Login = () => {
  const [role, setRole] = useState("employee");
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login({ ...form, role });
      toast.success(`Welcome back, ${user.name.split(" ")[0]}.`);
      navigate(user.role === "admin" ? "/admin" : "/dashboard");
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Login failed. Please check your credentials.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-dark flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 p-2 bg-white/10 rounded-2xl backdrop-blur-sm border border-gold-400/30">
            <NTPCLogo size={56} />
          </div>
          <h1 className="font-display text-3xl font-bold text-white">
            NTPC Suggestion Portal
          </h1>
          <p className="text-white/60 text-sm mt-2">
            Sign in to your account and manage workplace improvement ideas
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-panel-lg p-6 sm:p-8">
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-lg mb-6">
            <button
              type="button"
              onClick={() => setRole("employee")}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-md text-sm font-bold transition-colors ${
                role === "employee"
                  ? "bg-gold-500 text-ntpc-900 shadow-md"
                  : "text-slate-600"
              }`}
            >
              <Users size={15} /> Employee
            </button>
            <button
              type="button"
              onClick={() => setRole("admin")}
              className={`flex items-center justify-center gap-1.5 py-2 rounded-md text-sm font-bold transition-colors ${
                role === "admin"
                  ? "bg-gold-500 text-ntpc-900 shadow-md"
                  : "text-slate-600"
              }`}
            >
              <ShieldCheck size={15} /> Admin
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Email address
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@ntpc.co.in"
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg border-2 border-slate-200 text-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-400 outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  placeholder="••••••••"
                  className="w-full pl-9 pr-9 py-2.5 rounded-lg border-2 border-slate-200 text-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-400 outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-gold-500 hover:bg-gold-600 text-ntpc-900 text-sm font-bold transition-colors disabled:opacity-60 shadow-md"
            >
              {loading
                ? "Signing in…"
                : `Sign in as ${role === "admin" ? "Admin" : "Employee"}`}
            </button>
          </form>

          <p className="text-center text-sm text-slate-600 mt-6">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-gold-600 font-bold hover:text-gold-700"
            >
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
