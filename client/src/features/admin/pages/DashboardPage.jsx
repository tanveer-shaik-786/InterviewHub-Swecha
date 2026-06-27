import { motion } from 'framer-motion';
import { UserCheck, Users } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

export default function AdminDashboardPage() {
  const { user } = useAuth();

  const stats = [
    { label: 'Pending HR Approvals', value: '0', icon: UserCheck, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-500/10' },
    { label: 'Pending Interviewer Approvals', value: '0', icon: UserCheck, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-500/10' },
    { label: 'Total Users', value: '0', icon: Users, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 pb-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-surface-900 dark:text-white">
          Hey, {user?.firstName || 'Admin'} 👋
        </h1>
        <p className="mt-2 text-surface-500 dark:text-surface-400">
          Welcome to your admin workspace.
        </p>
      </motion.div>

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
    </div>
  );
}
