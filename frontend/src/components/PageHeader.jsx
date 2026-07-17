import NTPCLogo from "./NTPCLogo.jsx";

const PageHeader = ({ title, subtitle, icon: Icon }) => (
  <div className="mb-8">
    <div className="flex items-start gap-4">
      {Icon ? (
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center shadow-md flex-shrink-0">
          <Icon size={24} className="text-ntpc-900" />
        </div>
      ) : (
        <div className="w-12 h-12 rounded-xl overflow-hidden shadow-md flex-shrink-0 p-1 bg-ntpc-900">
          <NTPCLogo size={44} />
        </div>
      )}
      <div>
        <h1 className="font-display text-3xl font-bold text-ntpc-900">
          {title}
        </h1>
        {subtitle && <p className="text-slate-600 text-sm mt-1">{subtitle}</p>}
      </div>
    </div>
  </div>
);

export default PageHeader;
