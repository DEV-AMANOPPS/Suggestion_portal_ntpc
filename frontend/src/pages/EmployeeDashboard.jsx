import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PlusCircle, Inbox, Search, Check, X, Clock } from "lucide-react";
import toast from "react-hot-toast";

import PageHeader from "../components/PageHeader.jsx";
import StatCard from "../components/StatCard.jsx";
import SuggestionCard from "../components/SuggestionCard.jsx";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

const FILTERS = [
  "All",
  "Pending",
  "Under Review",
  "Approved",
  "Rejected",
  "Implemented",
];

const EmployeeDashboard = () => {
  const { user } = useAuth();

  const [suggestions, setSuggestions] = useState([]);
  const [stats, setStats] = useState({});
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  const fetchData = async (status) => {
    setLoading(true);

    try {
      const { data } = await api.get("/suggestions/mine", {
        params: {
          status: status === "All" ? "" : status,
        },
      });

      setSuggestions(data.suggestions || []);

      const statMap = {};
      (data.stats || []).forEach((item) => {
        statMap[item._id] = item.count;
      });

      setStats(statMap);
    } catch (err) {
      console.error(err);
      toast.error("Could not load your suggestions.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(filter);
  }, [filter]);

  const total = Object.values(stats).reduce((sum, value) => sum + value, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <PageHeader
          title={`Welcome back, ${user?.name?.split(" ")[0] || "Employee"}`}
          subtitle="Track your submitted improvement suggestions and their review status"
          icon={Inbox}
        />

        <div className="flex justify-end mb-6">
          <Link
            to="/submit"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-black font-semibold transition"
          >
            <PlusCircle size={18} />
            New Suggestion
          </Link>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            label="Total Submitted"
            value={total}
            icon={Inbox}
            accent="ntpc"
          />

          <StatCard
            label="Pending Review"
            value={(stats["Pending"] || 0) + (stats["Under Review"] || 0)}
            icon={Clock}
            accent="outline"
          />

          <StatCard
            label="Approved"
            value={(stats["Approved"] || 0) + (stats["Implemented"] || 0)}
            icon={Check}
            accent="gold"
          />

          <StatCard
            label="Rejected"
            value={stats["Rejected"] || 0}
            icon={X}
            accent="outline"
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 overflow-x-auto mb-6 pb-2">
          {FILTERS.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                filter === item
                  ? "bg-blue-900 text-white"
                  : "bg-white border hover:bg-slate-100"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Suggestions */}
        {loading ? (
          <div className="text-center py-16 text-gray-500">
            Loading suggestions...
          </div>
        ) : suggestions.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border p-12 text-center">
            <Search className="mx-auto text-gray-400 mb-4" size={40} />

            <h3 className="text-lg font-semibold mb-2">No suggestions found</h3>

            <p className="text-gray-500 mb-6">
              Start by submitting your first suggestion.
            </p>

            <Link
              to="/submit"
              className="inline-flex items-center gap-2 px-5 py-3 bg-yellow-500 hover:bg-yellow-600 rounded-lg font-semibold"
            >
              <PlusCircle size={18} />
              Submit Suggestion
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {suggestions.map((suggestion) => (
              <SuggestionCard
                key={suggestion._id}
                suggestion={suggestion}
                linkBase="/suggestions"
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default EmployeeDashboard;
