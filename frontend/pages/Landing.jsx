import { Link } from "react-router-dom";
import {
  TrendingUp, PieChart, Target, ShieldCheck, ArrowRight,
  UserPlus, Receipt, LineChart, Star,
} from "lucide-react";
import Logo from "../components/Logo";

const features = [
  {
    icon: TrendingUp,
    title: "Track every rupee",
    desc: "Log income and expenses in seconds and see exactly where your money goes.",
  },
  {
    icon: PieChart,
    title: "Visual insights",
    desc: "Category breakdowns and monthly trends, powered by real-time charts.",
  },
  {
    icon: Target,
    title: "Smart budgets",
    desc: "Set monthly limits per category and get visual alerts before you overspend.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by design",
    desc: "Your data is protected with encrypted passwords and token-based auth.",
  },
];

const steps = [
  { icon: UserPlus, title: "Create your account", desc: "Sign up in under a minute — no credit card, no clutter." },
  { icon: Receipt, title: "Log your transactions", desc: "Add income and expenses as they happen, tag them by category." },
  { icon: LineChart, title: "See where you stand", desc: "Watch your dashboard update live with charts, trends, and budgets." },
];

const stats = [
  { value: "100%", label: "Free to use" },
  { value: "3 min", label: "Setup time" },
  { value: "24/7", label: "Access anywhere" },
];

const Landing = () => {
  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Header */}
      <header className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between relative z-20">
        <Logo />
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/login"
            className="px-4 py-2 text-sm font-medium text-ink-800 hover:text-primary-600 transition-colors"
          >
            Log In
          </Link>
          <Link
            to="/register"
            className="px-4 sm:px-5 py-2 text-sm font-semibold text-white bg-ink-900 hover:bg-ink-800 rounded-full transition-colors"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-20 pb-16 sm:pb-24 text-center">
        {/* decorative floating blobs */}
        <div className="absolute -top-10 left-1/4 w-72 h-72 bg-primary-200/40 rounded-full blur-3xl animate-blob pointer-events-none" />
        <div
          className="absolute top-20 right-1/4 w-64 h-64 bg-primary-100/60 rounded-full blur-3xl animate-blob pointer-events-none"
          style={{ animationDelay: "2s" }}
        />

        <span className="relative inline-block px-4 py-1.5 rounded-full bg-primary-50 text-primary-700 text-xs sm:text-sm font-semibold mb-6 animate-fadeInUp">
          Personal Finance, Simplified
        </span>
        <h1 className="relative font-heading text-4xl sm:text-6xl font-extrabold text-ink-900 leading-tight tracking-tight animate-fadeInUp delay-100">
          Take control of
          <br />
          your <span className="text-primary-600">money</span>, effortlessly
        </h1>
        <p className="relative mt-5 text-base sm:text-lg text-gray-500 max-w-xl mx-auto animate-fadeInUp delay-200">
          PennyWise helps you track spending, set budgets, and understand your
          finances with clean, real-time visuals — no spreadsheets required.
        </p>
        <div className="relative mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fadeInUp delay-300">
          <Link
            to="/register"
            className="w-full sm:w-auto px-7 py-3 rounded-full bg-brand-gradient text-white font-semibold shadow-lg shadow-primary-500/25 hover:opacity-90 hover:scale-105 transition-all flex items-center justify-center gap-2"
          >
            Start Tracking Free <ArrowRight size={18} />
          </Link>
          <Link
            to="/login"
            className="w-full sm:w-auto px-7 py-3 rounded-full border border-gray-200 text-ink-800 font-semibold hover:bg-gray-50 hover:scale-105 transition-all"
          >
            I already have an account
          </Link>
        </div>

        {/* Stats strip */}
        <div className="relative flex items-center justify-center gap-8 sm:gap-14 mt-10 animate-fadeInUp delay-400">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-heading text-xl sm:text-2xl font-bold text-primary-600">{s.value}</p>
              <p className="text-xs text-gray-400">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Preview card mockup */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 -mt-4 mb-20 animate-fadeInUp delay-500">
        <div className="bg-white rounded-3xl shadow-2xl shadow-gray-200 border border-gray-100 p-4 sm:p-6 hover:shadow-primary-100 transition-shadow">
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {[
              { label: "Balance", value: "₹42,500", color: "text-primary-600" },
              { label: "Income", value: "₹68,000", color: "text-green-600" },
              { label: "Expense", value: "₹25,500", color: "text-red-500" },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-gray-50 rounded-2xl p-3 sm:p-4 text-center hover:bg-primary-50/50 transition-colors"
              >
                <p className="text-[10px] sm:text-xs text-gray-400 font-medium">{s.label}</p>
                <p className={`text-sm sm:text-xl font-bold mt-1 ${s.color}`}>{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink-900 text-center mb-3">
          How PennyWise works
        </h2>
        <p className="text-center text-gray-500 mb-10 sm:mb-14">Three steps to financial clarity</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 relative">
          <div className="hidden sm:block absolute top-7 left-[16.6%] right-[16.6%] h-0.5 bg-gradient-to-r from-primary-200 via-primary-400 to-primary-200" />
          {steps.map((s, i) => (
            <div key={s.title} className="relative text-center">
              <div className="relative z-10 w-14 h-14 mx-auto rounded-2xl bg-brand-gradient flex items-center justify-center shadow-lg shadow-primary-500/25 mb-4">
                <s.icon size={24} className="text-white" />
              </div>
              <span className="text-xs font-bold text-primary-500">STEP {i + 1}</span>
              <h3 className="font-heading font-semibold text-ink-900 mt-1 mb-1.5">{s.title}</h3>
              <p className="text-sm text-gray-500 max-w-xs mx-auto leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink-900 text-center mb-10 sm:mb-14">
            Everything you need to stay on top of your money
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-xl hover:shadow-primary-100 hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center mb-4">
                  <f.icon size={22} className="text-primary-600" />
                </div>
                <h3 className="font-heading font-semibold text-ink-900 mb-1.5">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote / social proof */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
        <div className="flex justify-center gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
          ))}
        </div>
        <p className="font-heading text-xl sm:text-2xl font-medium text-ink-900 leading-snug">
          "I finally understand where my stipend disappears every month."
        </p>
        <p className="text-sm text-gray-400 mt-3">— Every PennyWise user, probably</p>
      </section>

      {/* CTA */}
      <section className="relative max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
        <div className="absolute inset-0 -z-10 bg-brand-gradient opacity-5 rounded-3xl mx-4" />
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink-900 mb-4">
          Ready to get smarter with your money?
        </h2>
        <p className="text-gray-500 mb-7">It takes less than a minute to get started.</p>
        <Link
          to="/register"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-brand-gradient text-white font-semibold shadow-lg shadow-primary-500/25 hover:opacity-90 hover:scale-105 transition-all"
        >
          Create Free Account <ArrowRight size={18} />
        </Link>
      </section>

      <footer className="border-t border-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <Logo size="sm" />
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} PennyWise. Built with the MERN stack.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;