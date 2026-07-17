const STYLES = {
  Pending: "bg-slate-100 text-slate-700 border-slate-200",
  "Under Review": "bg-gold-100 text-gold-700 border-gold-300",
  Approved: "bg-success-50 text-success-600 border-success-200",
  Rejected: "bg-danger-50 text-danger-600 border-danger-200",
  Implemented: "bg-ntpc-900 text-white border-ntpc-900",
};

const StatusBadge = ({ status, className = "" }) => (
  <span
    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${STYLES[status] || STYLES.Pending} ${className}`}
  >
    <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
    {status}
  </span>
);

export default StatusBadge;
