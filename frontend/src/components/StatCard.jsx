const StatCard = ({ label, value, icon: Icon, accent = "ntpc" }) => {
  const accentStyles = {
    ntpc: "bg-ntpc-900 text-white",
    gold: "bg-gold-500 text-ntpc-900",
    outline: "bg-white text-slate-900 border border-slate-200",
  };

  return (
    <div className={`rounded-xl p-5 shadow-card ${accentStyles[accent]}`}>
      <div className="flex items-start justify-between">
        <div>
          <p
            className={`text-xs font-bold uppercase tracking-wide ${accent === "outline" ? "text-slate-600" : "text-white/80"}`}
          >
            {label}
          </p>
          <p className="text-3xl font-display font-bold mt-1.5">{value}</p>
        </div>
        {Icon && (
          <span
            className={`p-2 rounded-lg ${accent === "outline" ? "bg-slate-100" : "bg-white/20"}`}
          >
            <Icon size={18} />
          </span>
        )}
      </div>
    </div>
  );
};

export default StatCard;
