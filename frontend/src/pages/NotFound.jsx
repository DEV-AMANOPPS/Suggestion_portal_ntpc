import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
    <div className="text-center">
      <p className="font-display text-6xl font-bold text-ntpc-900/10">404</p>
      <h1 className="font-display text-xl font-bold text-ntpc-900 mt-2">
        Page not found
      </h1>
      <p className="text-slate-600 text-sm mt-1.5 mb-6">
        The page you're looking for doesn't exist.
      </p>
      <Link
        to="/"
        className="inline-flex px-4 py-2 rounded-lg bg-gold-500 hover:bg-gold-600 text-ntpc-900 text-sm font-bold transition-colors shadow-md"
      >
        Go home
      </Link>
    </div>
  </div>
);

export default NotFound;
