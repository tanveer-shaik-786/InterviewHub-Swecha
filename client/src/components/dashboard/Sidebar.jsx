import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Briefcase } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { navigationConfig } from '../../config/navigation';
import { LayoutDashboard } from 'lucide-react';

export default function Sidebar({ isOpen, setIsOpen }) {
  const { user } = useAuth();
  const location = useLocation();

  const role = (user?.role || 'candidate').toLowerCase();
  const navItems = navigationConfig?.[role] || navigationConfig?.['candidate'] || [];

  return (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-surface-900/60 backdrop-blur-md lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Container - Premium Glassmorphism */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50 w-72 
          bg-white/40 dark:bg-surface-950/40 backdrop-blur-2xl
          border-r border-white/20 dark:border-white/5
          flex flex-col transition-transform duration-300 ease-in-out lg:transform-none
          shadow-[4px_0_24px_-12px_rgba(0,0,0,0.1)] dark:shadow-[4px_0_24px_-12px_rgba(0,0,0,0.5)]
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo Header */}
        <div className="h-20 flex items-center justify-between px-6 flex-shrink-0">
          <NavLink to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-600 to-primary-400 flex items-center justify-center shadow-lg shadow-primary-500/30 group-hover:shadow-primary-500/50 transition-all duration-300 group-hover:scale-105">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-heading font-bold text-surface-900 dark:text-white tracking-tight">
              Interview<span className="text-primary-600 dark:text-primary-500">Hub</span>
            </span>
          </NavLink>

          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-2 -mr-2 text-surface-500 hover:text-surface-900 dark:text-surface-400 dark:hover:text-white rounded-lg transition-colors bg-white/50 dark:bg-surface-800/50 hover:bg-white dark:hover:bg-surface-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1 custom-scrollbar">
          <div className="mb-6 px-3">
            <p className="text-[11px] font-bold text-surface-400 dark:text-surface-500 uppercase tracking-widest">
              {role} Dashboard
            </p>
          </div>

          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item?.icon || LayoutDashboard;
              const isActive = location.pathname === item.href ||
                (item.href !== '/dashboard' && location.pathname.startsWith(item.href));

              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive: isExactActive }) => `
                    group relative flex items-center gap-3.5 px-3 py-3 rounded-xl font-medium transition-all duration-300 ease-out overflow-hidden
                    ${isActive
                      ? 'text-primary-700 dark:text-primary-300'
                      : 'text-surface-600 dark:text-surface-400 hover:text-surface-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-surface-800/50'
                    }
                  `}
                >
                  {/* Active Background Pill */}
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active-pill"
                      className="absolute inset-0 bg-primary-50 dark:bg-primary-500/10 border border-primary-100 dark:border-primary-500/20 rounded-xl"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}

                  {/* Icon */}
                  <div className={`relative z-10 p-1 rounded-lg transition-colors duration-300 ${isActive ? 'bg-primary-100 dark:bg-primary-500/20 text-primary-600 dark:text-primary-400' : 'text-surface-400 dark:text-surface-500 group-hover:text-surface-600 dark:group-hover:text-surface-300'
                    }`}>
                    <Icon className="w-[18px] h-[18px]" strokeWidth={2.5} />
                  </div>

                  {/* Label */}
                  <span className="relative z-10 text-[14px]">
                    {item.name}
                  </span>
                </NavLink>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
}
