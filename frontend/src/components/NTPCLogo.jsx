// Professional NTPC Logo Component
const NTPCLogo = ({ size = 40, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Background circle */}
    <defs>
      <linearGradient id="ntpcGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#003d66" />
        <stop offset="100%" stopColor="#0066b3" />
      </linearGradient>
    </defs>

    {/* Main circle background */}
    <circle cx="50" cy="50" r="48" fill="url(#ntpcGradient)" />

    {/* Outer ring */}
    <circle
      cx="50"
      cy="50"
      r="48"
      fill="none"
      stroke="#ffb81c"
      strokeWidth="2"
    />

    {/* Power symbol - stylized transmission tower/power generation */}
    {/* Left pylon */}
    <path d="M 35 65 L 30 45 L 35 35 L 40 45 Z" fill="#ffb81c" opacity="0.9" />

    {/* Center pylon */}
    <path d="M 50 70 L 42 40 L 50 25 L 58 40 Z" fill="#ffb81c" />

    {/* Right pylon */}
    <path d="M 65 65 L 60 45 L 65 35 L 70 45 Z" fill="#ffb81c" opacity="0.9" />

    {/* Power lines connecting pylons */}
    <line x1="35" y1="45" x2="50" y2="40" stroke="#ffb81c" strokeWidth="1.5" />
    <line x1="50" y1="40" x2="65" y2="45" stroke="#ffb81c" strokeWidth="1.5" />

    {/* Horizontal line at base */}
    <line x1="30" y1="65" x2="70" y2="65" stroke="#ffb81c" strokeWidth="2" />

    {/* Circular wave/energy symbol */}
    <circle
      cx="50"
      cy="50"
      r="20"
      fill="none"
      stroke="#ffb81c"
      strokeWidth="1"
      opacity="0.6"
    />
    <circle
      cx="50"
      cy="50"
      r="28"
      fill="none"
      stroke="#ffb81c"
      strokeWidth="1"
      opacity="0.4"
    />
  </svg>
);

export default NTPCLogo;
