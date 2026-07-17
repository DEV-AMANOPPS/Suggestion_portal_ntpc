import { Link } from "react-router-dom";
import { Lightbulb, ShieldCheck, TrendingUp, ArrowRight } from "lucide-react";
import logoImg from "../assets/ntpc_image.jpg";

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-dark text-white">
      {/* Header */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg overflow-hidden shadow-md bg-white/5 flex items-center justify-center glass">
            <img
              src={logoImg}
              alt="NTPC"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col leading-tight">
            <span className="font-display font-bold text-white text-sm">
              NTPC
            </span>
            <span className="text-gold-400 font-semibold text-[10px]">
              Suggestion Portal
            </span>
          </div>
        </div>

        <nav className="flex items-center gap-3">
          <Link
            to="/login"
            className="text-sm font-medium text-white/80 hover:text-gold-400 transition-colors"
          >
            Sign In
          </Link>

          <Link
            to="/register"
            className="text-sm font-bold bg-gold-500 hover:bg-gold-600 text-ntpc-900 px-4 py-2 rounded-lg transition-colors shadow-md"
          >
            Register
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-20">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left Side */}
          <div className="text-left">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-ntpc-800 text-gold-400 text-xs font-bold mb-6 border border-gold-400/30">
              🚀 NTPC Suggestion Management System
            </span>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6">
              Empower Ideas. Accelerate Improvements.
            </h1>

            <p className="text-white/70 max-w-2xl text-lg mb-6">
              Collect, review, and implement employee suggestions with a secure,
              transparent, and efficient workflow designed for NTPC operations.
            </p>

            <div className="flex flex-wrap gap-3 items-center">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-600 text-ntpc-900 px-6 py-3 rounded-xl text-sm font-bold transition-all shadow-lg"
              >
                Get Started
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/login"
                className="px-5 py-3 rounded-xl text-sm font-bold border-2 border-white/20 text-white/80 hover:bg-white/5 transition-colors"
              >
                Sign In
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              <div className="bg-white/5 rounded-xl p-4 glass">
                <p className="text-2xl font-bold text-white">1.2k+</p>
                <p className="text-xs text-white/60">Ideas Submitted</p>
              </div>

              <div className="bg-white/5 rounded-xl p-4 glass">
                <p className="text-2xl font-bold text-white">87%</p>
                <p className="text-xs text-white/60">Action Rate</p>
              </div>

              <div className="bg-white/5 rounded-xl p-4 glass">
                <p className="text-2xl font-bold text-white">80+</p>
                <p className="text-xs text-white/60">Implemented</p>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-md rounded-2xl p-8 bg-white/5 border border-white/10 shadow-xl glass">
              <div className="w-36 h-36 mx-auto mb-6 rounded-2xl overflow-hidden bg-white flex items-center justify-center">
                <img
                  src={logoImg}
                  alt="NTPC"
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-center text-white/70">
                Trusted, transparent, and auditable suggestion tracking for
                employees, departments, and administrators.
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mt-20">
          <h2 className="font-display text-3xl font-bold text-center mb-10">
            Core Features
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard
              icon={Lightbulb}
              title="Submit Suggestions"
              desc="Employees can submit detailed improvement ideas with expected benefits and implementation plans."
            />

            <FeatureCard
              icon={ShieldCheck}
              title="Transparent Review"
              desc="Suggestions move through Admin and HOD approval with complete tracking and remarks."
            />

            <FeatureCard
              icon={TrendingUp}
              title="Track Progress"
              desc="Monitor the complete lifecycle of your suggestion from submission to implementation."
            />
          </div>
        </section>
      </main>
    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, desc }) => {
  return (
    <div className="bg-white/5 border border-gold-400/20 rounded-xl p-6 hover:bg-white/10 hover:border-gold-500 transition-all duration-300">
      <div className="w-10 h-10 rounded-lg bg-gold-500/20 flex items-center justify-center mb-4">
        <Icon className="text-gold-400" size={20} />
      </div>

      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>

      <p className="text-white/70 text-sm leading-relaxed">{desc}</p>
    </div>
  );
};

export default Landing;
