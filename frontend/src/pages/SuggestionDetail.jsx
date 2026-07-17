import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  User,
  Calendar,
  IndianRupee,
  Trash2,
  Check,
  X,
  Search,
  Lightbulb,
} from "lucide-react";
import toast from "react-hot-toast";
// Navbar rendered globally in App.jsx
import StatusBadge from "../components/StatusBadge.jsx";
import StatusTracker from "../components/StatusTracker.jsx";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

const ADMIN_ACTIONS = [
  {
    status: "Under Review",
    label: "Mark Under Review",
    icon: Search,
    style: "bg-ntpc-800 hover:bg-ntpc-700 text-white",
  },
  {
    status: "Approved",
    label: "Approve",
    icon: Check,
    style: "bg-success-600 hover:bg-success-500 text-white",
  },
  {
    status: "Rejected",
    label: "Reject",
    icon: X,
    style: "bg-danger-600 hover:bg-danger-500 text-white",
  },
  {
    status: "Implemented",
    label: "Mark Implemented",
    icon: Lightbulb,
    style: "bg-gold-500 hover:bg-gold-600 text-ntpc-900",
  },
];

const SuggestionDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [suggestion, setSuggestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [remark, setRemark] = useState("");
  const [actionLoading, setActionLoading] = useState(null);

  const fetchSuggestion = async () => {
    try {
      const { data } = await api.get(`/suggestions/${id}`);
      setSuggestion(data.suggestion);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not load suggestion.");
      navigate(-1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuggestion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleStatusChange = async (status) => {
    setActionLoading(status);
    try {
      const { data } = await api.patch(`/admin/suggestions/${id}/status`, {
        status,
        remark,
      });
      setSuggestion(data.suggestion);
      setRemark("");
      toast.success(data.message);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update status.");
    } finally {
      setActionLoading(null);
    }
  };

  const handleWithdraw = async () => {
    if (!window.confirm("Withdraw this suggestion? This cannot be undone."))
      return;
    try {
      await api.delete(`/suggestions/${id}`);
      toast.success("Suggestion withdrawn.");
      navigate("/dashboard");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Could not withdraw suggestion.",
      );
    }
  };

  if (loading || !suggestion) {
    return (
      <div className="min-h-screen bg-slate-50">
        <div className="text-center py-24 text-slate-500 text-sm">
          Loading suggestion…
        </div>
      </div>
    );
  }

  const isOwner =
    suggestion.submittedBy?._id === user?.id ||
    suggestion.submittedBy === user?.id;
  const date = new Date(suggestion.createdAt).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-1.5 text-sm text-slate-600 hover:text-ntpc-900 mb-4"
        >
          <ArrowLeft size={15} /> Back
        </button>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-panel-lg overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-slate-100">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <span className="inline-block px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-xs font-bold mb-2">
                  {suggestion.category}
                </span>
                <h1 className="font-display text-2xl font-bold text-ntpc-900">
                  {suggestion.title}
                </h1>
              </div>
              <StatusBadge status={suggestion.status} />
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1">
                <Calendar size={12} /> Submitted {date}
              </span>
              {suggestion.submittedBy?.name && (
                <>
                  <span className="inline-flex items-center gap-1">
                    <User size={12} /> {suggestion.submittedBy.name} (
                    {suggestion.submittedBy.employeeId})
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Building2 size={12} /> {suggestion.submittedBy.department}
                  </span>
                </>
              )}
              {suggestion.estimatedSavings && (
                <span className="inline-flex items-center gap-1">
                  <IndianRupee size={12} /> {suggestion.estimatedSavings}
                </span>
              )}
              <span className="px-2 py-0.5 rounded bg-slate-100 font-bold text-slate-700">
                {suggestion.priority} priority
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8 border-b border-slate-100 bg-slate-50/50">
            <StatusTracker
              status={suggestion.status}
              statusHistory={suggestion.statusHistory}
            />
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <Section
              title="Problem Statement"
              content={suggestion.problemStatement}
            />
            <Section
              title="Proposed Solution"
              content={suggestion.proposedSolution}
            />
            <div className="grid sm:grid-cols-2 gap-6">
              <Section
                title="Expected Impact"
                content={suggestion.expectedImpact}
              />
              <Section
                title="Expected Benefits"
                content={suggestion.expectedBenefits}
              />
            </div>

            {suggestion.adminRemarks && (
              <div className="bg-ntpc-900 rounded-xl p-5">
                <p className="text-xs font-bold text-gold-400 uppercase tracking-wide mb-1.5">
                  Admin Remarks
                </p>
                <p className="text-white/90 text-sm leading-relaxed">
                  {suggestion.adminRemarks}
                </p>
              </div>
            )}

            {suggestion.statusHistory?.length > 0 && (
              <div>
                <p className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-3">
                  Review Timeline
                </p>
                <div className="space-y-3">
                  {[...suggestion.statusHistory].reverse().map((h, idx) => (
                    <div key={idx} className="flex gap-3 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-500 mt-1.5 shrink-0" />
                      <div>
                        <p className="text-ntpc-900">
                          <span className="font-bold">{h.status}</span>
                          {h.changedByName && (
                            <span className="text-slate-600">
                              {" "}
                              · by {h.changedByName}
                            </span>
                          )}
                        </p>
                        {h.remark && (
                          <p className="text-slate-600 text-xs mt-0.5">
                            {h.remark}
                          </p>
                        )}
                        <p className="text-slate-500 text-[11px] mt-0.5">
                          {new Date(h.changedAt).toLocaleString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {isOwner && suggestion.status === "Pending" && (
              <div className="pt-2">
                <button
                  onClick={handleWithdraw}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-danger-600 hover:text-danger-700"
                >
                  <Trash2 size={15} /> Withdraw suggestion
                </button>
              </div>
            )}

            {user?.role === "admin" && (
              <div className="pt-4 border-t border-slate-100">
                <p className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">
                  Review this suggestion
                </p>
                <textarea
                  value={remark}
                  onChange={(e) => setRemark(e.target.value)}
                  placeholder="Add a remark for the employee (optional, recommended for rejections)…"
                  rows={2}
                  className="input resize-none mb-3"
                />
                <div className="flex flex-wrap gap-2">
                  {ADMIN_ACTIONS.filter(
                    (a) => a.status !== suggestion.status,
                  ).map((a) => (
                    <button
                      key={a.status}
                      onClick={() => handleStatusChange(a.status)}
                      disabled={actionLoading !== null}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-bold transition-colors disabled:opacity-50 ${a.style}`}
                    >
                      <a.icon size={14} />{" "}
                      {actionLoading === a.status ? "Updating…" : a.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

const Section = ({ title, content }) => (
  <div>
    <p className="text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
      {title}
    </p>
    <p className="text-slate-900 text-sm leading-relaxed whitespace-pre-wrap">
      {content}
    </p>
  </div>
);

export default SuggestionDetail;
