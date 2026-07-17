import { Link } from "react-router-dom";
import { Calendar, Building2, User, ArrowUpRight } from "lucide-react";
import StatusBadge from "./StatusBadge.jsx";

const PRIORITY_DOT = {
  Low: "bg-slate-300",
  Medium: "bg-gold-400",
  High: "bg-warning-500",
  Critical: "bg-danger-600",
};

const SuggestionCard = ({ suggestion, linkBase, showSubmitter = false }) => {
  const date = new Date(suggestion.createdAt).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <Link
      to={`${linkBase}/${suggestion._id}`}
      className="group block bg-white rounded-xl border border-slate-200 p-5 hover:border-gold-400/50 hover:shadow-panel-lg transition-all"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${PRIORITY_DOT[suggestion.priority]}`}
            title={`${suggestion.priority} priority`}
          />
          <h3 className="font-display font-bold text-ntpc-900 truncate group-hover:text-gold-600 transition-colors">
            {suggestion.title}
          </h3>
        </div>
        <ArrowUpRight
          size={16}
          className="text-slate-300 group-hover:text-gold-500 transition-colors shrink-0"
        />
      </div>

      <p className="text-sm text-slate-600 mt-2 line-clamp-2">
        {suggestion.problemStatement}
      </p>

      <div className="flex items-center flex-wrap gap-x-4 gap-y-2 mt-4 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1">
          <Calendar size={12} /> {date}
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
          {suggestion.category}
        </span>
        {showSubmitter && suggestion.submittedBy && (
          <>
            <span className="inline-flex items-center gap-1">
              <User size={12} /> {suggestion.submittedBy.name}
            </span>
            <span className="inline-flex items-center gap-1">
              <Building2 size={12} /> {suggestion.submittedBy.department}
            </span>
          </>
        )}
        <StatusBadge status={suggestion.status} className="ml-auto" />
      </div>
    </Link>
  );
};

export default SuggestionCard;
