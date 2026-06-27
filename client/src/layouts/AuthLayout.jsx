import { motion } from 'framer-motion';
import { Briefcase, Sparkles, Shield, Users, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';

const highlights = [
  { icon: Users, text: '2,400+ candidates managed' },
  { icon: Shield, text: 'Enterprise-grade security' },
  { icon: BarChart3, text: 'Real-time analytics' },
];

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen flex bg-surface-50 dark:bg-surface-950">
      {/* ── Left Branding Panel (hidden on mobile) ─────────── */}
      <div className="hidden lg:flex lg:w-[480px] xl:w-[540px] relative overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-secondary-600 to-pink-600" />

        {/* Pattern overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Floating orbs */}
        <div className="absolute w-72 h-72 rounded-full bg-white/10 blur-3xl -top-20 -left-20 animate-float" />
        <div className="absolute w-96 h-96 rounded-full bg-white/5 blur-3xl bottom-0 right-0 animate-float-slow" />
        <div className="absolute w-48 h-48 rounded-full bg-pink-500/20 blur-3xl top-1/2 left-1/3 animate-float-slower" />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-10 xl:p-14 w-full">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Link
              to="/"
              className="flex items-center gap-2.5"
            >
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/20">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-heading font-bold text-white">
                InterviewHub
              </span>
            </Link>
          </motion.div>

          {/* Center content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-6">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span className="text-xs font-medium text-white/80">
                  Trusted by 500+ companies
                </span>
              </div>

              <h1 className="text-3xl xl:text-4xl font-heading font-bold text-white leading-tight text-balance">
                Streamline your entire hiring process in one place
              </h1>

              <p className="mt-4 text-base text-white/60 leading-relaxed max-w-sm">
                From job posting to offer letter — manage candidates,
                schedule interviews, and track analytics seamlessly.
              </p>
            </motion.div>

            {/* Feature highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-8 space-y-3"
            >
              {highlights.map((item, i) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-white/80" />
                  </div>
                  <span className="text-sm text-white/70">{item.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Bottom quote */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/10"
          >
            <p className="text-sm text-white/80 italic leading-relaxed">
              "InterviewHub cut our time-to-hire by 40% and dramatically improved
              our candidate experience."
            </p>
            <div className="mt-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-xs font-bold">
                SC
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Sarah Chen</p>
                <p className="text-xs text-white/50">VP of Talent, TechCorp</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Right Form Panel ──────────────────────────────── */}
      <div className="flex-1 flex items-start lg:items-center justify-center overflow-y-auto">
        <div className="w-full max-w-lg px-5 sm:px-8 py-8 sm:py-12">
          {/* Mobile logo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-8"
          >
            <Link
              to="/"
              className="flex lg:hidden items-center gap-2.5"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center shadow-lg shadow-primary-500/25">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-heading font-bold text-surface-900 dark:text-white">
                Interview<span className="gradient-text">Hub</span>
              </span>
            </Link>
          </motion.div>

          {/* Page title */}
          {(title || subtitle) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-8"
            >
              {title && (
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-surface-900 dark:text-white">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-2 text-sm text-surface-500 dark:text-surface-400">
                  {subtitle}
                </p>
              )}
            </motion.div>
          )}

          {/* Form content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
