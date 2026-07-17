import { useEffect, useState } from "react";
import {
  Inbox,
  Search as SearchIcon,
  Clock,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";
// Navbar rendered globally in App.jsx
import PageHeader from "../components/PageHeader.jsx";
import StatCard from "../components/StatCard.jsx";
import SuggestionCard from "../components/SuggestionCard.jsx";
import api from "../api/axios.js";

const STATUS_FILTERS = [
  "All",
  "Pending",
  "Under Review",
  "Approved",
  "Rejected",
  "Implemented",
];
const CATEGORY_FILTERS = [
  "All",
  "Safety",
  "Cost Reduction",
  "Process Improvement",
  "Environment",
  "Quality",
  "Technology & Automation",
  "Employee Welfare",
  "Other",
];

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [status, setStatus] = useState("All");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const { data } = await api.get("/admin/stats");
      setStats(data);
    } catch {
      toast.error("Could not load dashboard stats.");
    }
  };

  const fetchSuggestions = async (page = 1) => {
    setLoading(true);
    try {
      const { data } = await api.get("/admin/suggestions", {
        params: { status, category, search, page, limit: 9 },
      });
      setSuggestions(data.suggestions);
      setPagination(data.pagination);
    } catch {
      toast.error("Could not load suggestions.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => fetchSuggestions(1), search ? 400 : 0);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, category, search]);

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <PageHeader
          title="Admin Review Dashboard"
          subtitle="Review, approve, and track employee suggestions across all departments"
          icon={ShieldCheck}
        />

        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            <StatCard
              label="Total Suggestions"
              value={stats.total}
              icon={Inbox}
              accent="ntpc"
            />
            <StatCard
              label="Pending"
              value={stats.statusCounts.Pending}
              icon={Clock}
              accent="outline"
            />
            <StatCard
              label="Under Review"
              value={stats.statusCounts["Under Review"]}
              icon={SearchIcon}
              accent="outline"
            />
            <StatCard
              label="Approved"
              value={
                stats.statusCounts.Approved + stats.statusCounts.Implemented
              }
              icon={Check}
              accent="gold"
            />
            <StatCard
              label="Rejected"
              value={stats.statusCounts.Rejected}
              icon={X}
              accent="outline"
            />
          </div>
        )}

        <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6">
          <div className="grid sm:grid-cols-[1fr_auto_auto] gap-3">
            <div className="relative">
              <SearchIcon
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title or problem statement…"
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 text-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-400 outline-none"
              />
            </div>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-200 text-sm"
            >
              {STATUS_FILTERS.map((s) => (
                <option key={s} value={s}>
                  {s === "All" ? "All statuses" : s}
                </option>
              ))}
            </select>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-200 text-sm"
            >
              {CATEGORY_FILTERS.map((c) => (
                <option key={c} value={c}>
                  {c === "All" ? "All categories" : c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 text-slate-500 text-sm">
            Loading suggestions…
          </div>
        ) : suggestions.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-slate-200">
            <SearchIcon size={28} className="mx-auto text-slate-300 mb-3" />
            <p className="text-ntpc-900 font-bold">
              No suggestions match these filters
            </p>
            <p className="text-slate-600 text-sm mt-1">
              Try adjusting your search or filters.
            </p>
          </div>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {suggestions.map((s) => (
                <SuggestionCard
                  key={s._id}
                  suggestion={s}
                  linkBase="/suggestions"
                  showSubmitter
                />
              ))}
            </div>

            {pagination.pages > 1 && (
              <div className="flex items-center justify-center gap-3 mt-8">
                <button
                  disabled={pagination.page <= 1}
                  onClick={() => fetchSuggestions(pagination.page - 1)}
                  className="p-2 rounded-lg border border-slate-200 disabled:opacity-30 hover:bg-slate-100"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="text-sm text-slate-600">
                  Page {pagination.page} of {pagination.pages}
                </span>
                <button
                  disabled={pagination.page >= pagination.pages}
                  onClick={() => fetchSuggestions(pagination.page + 1)}
                  className="p-2 rounded-lg border border-slate-200 disabled:opacity-30 hover:bg-slate-100"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
