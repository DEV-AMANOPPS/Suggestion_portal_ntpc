import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Users, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";
import NTPCLogo from "../components/NTPCLogo.jsx";

const DEPARTMENTS = [
  "Operations & Maintenance",
  "Electrical",
  "Mechanical",
  "Civil",
  "IT & Digital Systems",
  "Human Resources",
  "Finance",
  "Environment & Safety",
  "Projects",
  "Other",
];

const initialForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  employeeId: "",
  department: "",
  designation: "",
  plant: "",
  adminInviteCode: "",
};

const Register = () => {
  const [role, setRole] = useState("employee");
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    if (form.password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);
    try {
      const { confirmPassword, ...payload } = form;
      const user = await register({ ...payload, role });
      toast.success(
        `Welcome to NTPC Suggestion Portal, ${user.name.split(" ")[0]}.`,
      );
      navigate(user.role === "admin" ? "/admin" : "/dashboard");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Registration failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-dark flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl">
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-4 p-2 bg-white/10 rounded-2xl backdrop-blur-sm border border-gold-400/30">
            <NTPCLogo size={56} />
          </div>
          <h1 className="font-display text-3xl font-bold text-white">
            Join NTPC Portal
          </h1>
          <p className="text-white/60 text-sm mt-2">
            Create an account to start contributing your ideas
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
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Full name" required>
                <input
                  required
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Aman Chaurasia"
                  className="input"
                />
              </Field>
              <Field label="Employee ID" required>
                <input
                  required
                  value={form.employeeId}
                  onChange={update("employeeId")}
                  placeholder="NTPC-00123"
                  className="input"
                />
              </Field>
            </div>

            <Field label="Email address" required>
              <input
                type="email"
                required
                value={form.email}
                onChange={update("email")}
                placeholder="you@ntpc.co.in"
                className="input"
              />
            </Field>

            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Department" required>
                <select
                  required
                  value={form.department}
                  onChange={update("department")}
                  className="input"
                >
                  <option value="">Select department</option>
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Plant / Station">
                <input
                  value={form.plant}
                  onChange={update("plant")}
                  placeholder="e.g. Dadri, Rihand"
                  className="input"
                />
              </Field>
            </div>

            <Field label="Designation">
              <input
                value={form.designation}
                onChange={update("designation")}
                placeholder="e.g. Senior Engineer"
                className="input"
              />
            </Field>

            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Password" required>
                <input
                  type="password"
                  required
                  value={form.password}
                  onChange={update("password")}
                  placeholder="Min. 8 characters"
                  className="input"
                />
              </Field>
              <Field label="Confirm password" required>
                <input
                  type="password"
                  required
                  value={form.confirmPassword}
                  onChange={update("confirmPassword")}
                  placeholder="Re-enter password"
                  className="input"
                />
              </Field>
            </div>

            {role === "admin" && (
              <Field label="Admin invite code" required>
                <input
                  required
                  value={form.adminInviteCode}
                  onChange={update("adminInviteCode")}
                  placeholder="Provided by IT administration"
                  className="input"
                />
              </Field>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-gold-500 hover:bg-gold-600 text-ntpc-900 text-sm font-bold transition-colors disabled:opacity-60 shadow-md"
            >
              {loading
                ? "Creating account…"
                : `Register as ${role === "admin" ? "Admin" : "Employee"}`}
            </button>
          </form>

          <p className="text-center text-sm text-slate-600 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-gold-600 font-bold hover:text-gold-700"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

const Field = ({ label, required, children }) => (
  <div>
    <label className="block text-xs font-bold text-slate-700 mb-1.5">
      {label} {required && <span className="text-gold-600">*</span>}
    </label>
    {children}
  </div>
);

export default Register;
