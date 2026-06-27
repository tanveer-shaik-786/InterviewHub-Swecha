import { motion } from 'framer-motion';
import {
  ArrowRight, Play, Sparkles, Users, Calendar, BarChart3, Compass
} from 'lucide-react';
import { Link } from 'react-router-dom';

const floatingCards = [
  { icon: Users, label: '2,400+ Candidates', color: 'from-primary-500 to-blue-600', delay: 0, x: -40, y: 20 },
  { icon: Calendar, label: '180 Interviews/mo', color: 'from-secondary-500 to-purple-600', delay: 0.3, x: 40, y: -10 },
  { icon: BarChart3, label: '94% Hire Rate', color: 'from-success-500 to-emerald-600', delay: 0.6, x: -20, y: 60 },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="orb-primary w-[600px] h-[600px] -top-40 -left-40 animate-float" />
        <div className="orb-secondary w-[500px] h-[500px] top-1/3 -right-40 animate-float-slow" />
        <div className="orb-pink w-[400px] h-[400px] -bottom-20 left-1/3 animate-float-slower" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage: 'linear-gradient(to right, #64748b 1px, transparent 1px), linear-gradient(to bottom, #64748b 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column — Copy */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8"
            >
              <Sparkles className="w-4 h-4 text-warning-500" />
              <span className="text-sm font-medium text-surface-600 dark:text-surface-300">
                Trusted by 500+ companies worldwide
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold leading-[1.1] tracking-tight text-balance"
            >
              Your Complete{' '}
              <span className="gradient-text">Interview Management</span>{' '}
              Platform
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-6 text-lg sm:text-xl text-surface-500 dark:text-surface-400 leading-relaxed max-w-xl"
            >
              The all-in-one platform that streamlines your hiring pipeline — from
              posting jobs to extending offers. Manage candidates, schedule
              interviews, and track analytics in one beautiful dashboard.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/register"
                  className="btn-primary text-base inline-flex !px-8 !py-4"
                >
                  Start Your Journey
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/jobs"
                  className="btn-secondary text-base inline-flex !px-8 !py-4"
                >
                  <Compass className="w-5 h-5 text-primary-500" />
                  Explore Opportunities
                </Link>
              </motion.div>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-12 flex items-center gap-4"
            >
              {/* Stacked avatars */}
              <div className="flex -space-x-3">
                {[
                  'bg-gradient-to-br from-blue-400 to-blue-600',
                  'bg-gradient-to-br from-purple-400 to-purple-600',
                  'bg-gradient-to-br from-pink-400 to-pink-600',
                  'bg-gradient-to-br from-amber-400 to-amber-600',
                  'bg-gradient-to-br from-emerald-400 to-emerald-600',
                ].map((bg, i) => (
                  <div
                    key={i}
                    className={`w-10 h-10 rounded-full ${bg} border-2 border-white dark:border-surface-900 flex items-center justify-center text-white text-xs font-bold`}
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-warning-500 fill-warning-500" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-surface-500 dark:text-surface-400">
                  <strong className="text-surface-900 dark:text-white">4.9/5</strong> from 2,000+ reviews
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right column — Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative hidden lg:block"
          >
            {/* Main Dashboard Card */}
            <div className="relative">
              <motion.div
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="glass-card p-6 rounded-3xl"
              >
                {/* Mini dashboard header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-heading font-semibold text-surface-900 dark:text-white">Hiring Pipeline</h3>
                    <p className="text-sm text-surface-500 dark:text-surface-400">June 2026</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-danger-500" />
                    <div className="w-3 h-3 rounded-full bg-warning-500" />
                    <div className="w-3 h-3 rounded-full bg-success-500" />
                  </div>
                </div>

                {/* Mini chart bars */}
                <div className="flex items-end gap-3 h-40 mb-6">
                  {[65, 85, 55, 90, 70, 95, 75, 88, 60, 78, 92, 68].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: 0.8 + i * 0.05, duration: 0.6, ease: 'easeOut' }}
                      className={`flex-1 rounded-lg ${
                        i === 5
                          ? 'bg-gradient-to-t from-primary-500 to-secondary-500 shadow-lg shadow-primary-500/20'
                          : 'bg-surface-200 dark:bg-surface-700'
                      }`}
                    />
                  ))}
                </div>

                {/* Mini stats row */}
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Open Roles', value: '24', change: '+12%' },
                    { label: 'In Pipeline', value: '156', change: '+8%' },
                    { label: 'Offers Sent', value: '18', change: '+24%' },
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.2 + i * 0.1 }}
                      className="bg-surface-50 dark:bg-surface-800/50 rounded-xl p-3"
                    >
                      <p className="text-xs text-surface-500 dark:text-surface-400">{stat.label}</p>
                      <div className="flex items-baseline gap-2 mt-1">
                        <span className="text-xl font-heading font-bold text-surface-900 dark:text-white">{stat.value}</span>
                        <span className="text-xs font-semibold text-success-500">{stat.change}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Floating metric cards */}
              {floatingCards.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + card.delay, type: 'spring', stiffness: 200 }}
                  className="absolute glass-card px-4 py-3 flex items-center gap-3"
                  style={{
                    top: i === 0 ? '-10px' : i === 1 ? '30%' : 'auto',
                    bottom: i === 2 ? '-10px' : 'auto',
                    left: i === 0 ? '-30px' : 'auto',
                    right: i === 1 ? '-40px' : i === 2 ? '20px' : 'auto',
                  }}
                >
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                    <card.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-semibold text-surface-700 dark:text-surface-200 whitespace-nowrap">
                    {card.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-surface-50 dark:from-surface-950 to-transparent pointer-events-none" />
    </section>
  );
}
