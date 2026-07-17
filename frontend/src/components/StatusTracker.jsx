import { Check, X, Zap, Search, Clock } from "lucide-react";

const FLOW = ["Pending", "Under Review", "Approved", "Implemented"];

const ICONS = {
  Pending: Clock,
  "Under Review": Search,
  Approved: Check,
  Implemented: Zap,
  Rejected: X,
};

// A horizontal "transmission line" of pylons that lights up gold as the
// suggestion progresses — Pending -> Under Review -> Approved -> Implemented.
// If Rejected, the line terminates in red at whatever stage it was rejected.
const StatusTracker = ({ status, statusHistory = [] }) => {
  const isRejected = status === "Rejected";

  const rejectedAtIndex = (() => {
    if (!isRejected) return -1;
    const priorStatuses = statusHistory.map((h) => h.status);
    if (priorStatuses.includes("Under Review")) return 1;
    return 0;
  })();

  const currentIndex = isRejected ? rejectedAtIndex : FLOW.indexOf(status);
  const nodes = isRejected
    ? [...FLOW.slice(0, rejectedAtIndex + 1), "Rejected"]
    : FLOW;
  const activeCount = isRejected ? nodes.length - 1 : currentIndex;
  const fillPercent =
    nodes.length > 1 ? (activeCount / (nodes.length - 1)) * 100 : 0;

  return (
    <div
      className="pylon-track pt-1 pb-2"
      role="list"
      aria-label="Suggestion status progress"
    >
      <div className="pylon-fill" style={{ width: `${fillPercent}%` }} />
      <div className="relative z-10 flex justify-between">
        {nodes.map((node, idx) => {
          const Icon = ICONS[node];
          const isDone = isRejected ? idx < nodes.length : idx < currentIndex;
          const isCurrent = isRejected
            ? node === "Rejected"
            : idx === currentIndex;
          const isRejectedNode = node === "Rejected";

          let circleClasses =
            "bg-white border-2 border-slate-200 text-slate-400";
          if (isRejectedNode) {
            circleClasses = "bg-danger-600 border-danger-600 text-white";
          } else if (isDone || isCurrent) {
            circleClasses = "bg-gold-500 border-gold-500 text-ntpc-900";
          }

          return (
            <div
              key={node}
              className="flex flex-col items-center gap-2 w-16"
              role="listitem"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${circleClasses}`}
              >
                <Icon size={15} strokeWidth={2.5} />
              </div>
              <span
                className={`text-[10px] font-bold text-center leading-tight ${
                  isRejectedNode
                    ? "text-danger-600"
                    : isDone || isCurrent
                      ? "text-ntpc-900"
                      : "text-slate-400"
                }`}
              >
                {node}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StatusTracker;
