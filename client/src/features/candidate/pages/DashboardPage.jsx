import { motion } from 'framer-motion';
import { Briefcase, Calendar, Award } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();

  const stats = [
    { label: 'Applied Jobs', value: '0', icon: Briefcase, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-500/10' },
    { label: 'Upcoming Interviews', value: '0', icon: Calendar, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-500/10' },
    { label: 'Offers', value: '0', icon: Award, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-500/10' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 pb-10">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-surface-900 dark:text-white">
          Hey, {user?.firstName || 'Candidate'} 👋
        </h1>
        <p className="mt-2 text-surface-500 dark:text-surface-400">
          Welcome to your candidate dashboard.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6 flex items-center gap-4 group"
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color} transition-transform duration-300`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-surface-500 dark:text-surface-400">{stat.label}</p>
              <p className="text-2xl font-heading font-bold text-surface-900 dark:text-white">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Recent Applications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6 sm:p-8 flex flex-col"
        >
          <h2 className="text-lg font-heading font-bold text-surface-900 dark:text-white mb-6">Recent Applications</h2>
          <div className="flex-1 flex items-center justify-center min-h-[200px] border-2 border-dashed border-surface-200 dark:border-surface-700 rounded-xl bg-surface-50/50 dark:bg-surface-800/30">
            <p className="text-surface-500 dark:text-surface-400 text-sm">No applications yet.</p>
          </div>
        </motion.div>

        {/* Upcoming Interviews */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6 sm:p-8 flex flex-col"
        >
          <h2 className="text-lg font-heading font-bold text-surface-900 dark:text-white mb-6">Upcoming Interviews</h2>
          <div className="flex-1 flex items-center justify-center min-h-[200px] border-2 border-dashed border-surface-200 dark:border-surface-700 rounded-xl bg-surface-50/50 dark:bg-surface-800/30">
            <p className="text-surface-500 dark:text-surface-400 text-sm">No interviews scheduled.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
