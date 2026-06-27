import { useState, useRef, useEffect } from 'react';
import { Menu, Bell, Search, Moon, Sun, User as UserIcon, Settings, LogOut, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

export default function Header({ onMenuClick }) {
  const { darkMode, toggleDarkMode } = useTheme();
  const { user, logout } = useAuth();
  
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const notifications = [
    { id: 1, text: 'New application received for Frontend Engineer', time: '5m ago', unread: true },
    { id: 2, text: 'Interview scheduled with Alex Johnson', time: '2h ago', unread: true },
    { id: 3, text: 'System update completed', time: '1d ago', unread: false },
  ];

  return (
    <header className="h-20 flex items-center justify-between px-4 sm:px-6 lg:px-8 bg-white/40 dark:bg-surface-950/40 backdrop-blur-2xl border-b border-white/20 dark:border-white/5 sticky top-0 z-30 flex-shrink-0">
      
      {/* Left section: Mobile menu & Global Search */}
      <div className="flex items-center gap-4 flex-1">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 -ml-2 text-surface-500 hover:text-surface-900 dark:text-surface-400 dark:hover:text-white rounded-xl transition-colors bg-white/50 dark:bg-surface-800/50"
        >
          <Menu className="w-6 h-6" />
        </button>
        
        <div className="hidden sm:flex items-center max-w-md w-full relative group">
          <Search className="w-4 h-4 text-surface-400 absolute left-4 pointer-events-none group-focus-within:text-primary-500 transition-colors" />
          <input 
            type="text" 
            placeholder="Search candidates, jobs, interviews... (Press '/')" 
            className="w-full bg-white/50 dark:bg-surface-900/50 border border-surface-200/50 dark:border-surface-700/50 focus:border-primary-500/50 focus:bg-white dark:focus:bg-surface-800 rounded-2xl py-2.5 pl-11 pr-4 text-sm text-surface-900 dark:text-white placeholder:text-surface-400 transition-all outline-none focus:ring-4 focus:ring-primary-500/10 shadow-sm"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 pointer-events-none">
            <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-medium text-surface-400 bg-surface-100 dark:bg-surface-800 rounded-md border border-surface-200 dark:border-surface-700">Ctrl</kbd>
            <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-medium text-surface-400 bg-surface-100 dark:bg-surface-800 rounded-md border border-surface-200 dark:border-surface-700">K</kbd>
          </div>
        </div>
      </div>

      {/* Right section: Actions & Profile */}
      <div className="flex items-center gap-2 sm:gap-4">
        
        {/* Notification Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
            className={`p-2.5 rounded-xl transition-all relative border
              ${showNotifications ? 'bg-white dark:bg-surface-800 border-surface-200 dark:border-surface-700 shadow-sm' : 'bg-white/50 dark:bg-surface-900/50 border-transparent hover:bg-white dark:hover:bg-surface-800 hover:border-surface-200 dark:hover:border-surface-700'}
            `}
          >
            <Bell className={`w-5 h-5 ${showNotifications ? 'text-primary-600 dark:text-primary-400' : 'text-surface-500 dark:text-surface-400'}`} />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-danger-500 rounded-full shadow-[0_0_0_2px_rgba(255,255,255,0.8)] dark:shadow-[0_0_0_2px_rgba(15,23,42,0.8)]" />
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-3 w-80 bg-white/90 dark:bg-surface-900/90 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-2xl shadow-2xl shadow-surface-900/10 dark:shadow-black/50 overflow-hidden z-50 origin-top-right"
              >
                <div className="p-4 border-b border-surface-200/50 dark:border-surface-700/50 flex items-center justify-between">
                  <h3 className="font-semibold text-surface-900 dark:text-white">Notifications</h3>
                  <button className="text-xs font-medium text-primary-600 dark:text-primary-400 hover:underline">
                    Mark all as read
                  </button>
                </div>
                <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
                  {notifications.map((notif) => (
                    <div key={notif.id} className={`p-4 border-b border-surface-100/50 dark:border-surface-800/50 hover:bg-surface-50/80 dark:hover:bg-surface-800/80 transition-colors cursor-pointer flex gap-3 ${notif.unread ? 'bg-primary-50/50 dark:bg-primary-500/5' : ''}`}>
                      <div className={`w-2 h-2 mt-1.5 rounded-full flex-shrink-0 ${notif.unread ? 'bg-primary-500' : 'bg-transparent'}`} />
                      <div>
                        <p className={`text-sm ${notif.unread ? 'text-surface-900 dark:text-white font-medium' : 'text-surface-600 dark:text-surface-300'}`}>
                          {notif.text}
                        </p>
                        <p className="text-xs text-surface-400 mt-1">{notif.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 text-center border-t border-surface-200/50 dark:border-surface-700/50 bg-surface-50/50 dark:bg-surface-900/50">
                  <button className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 transition-colors">
                    View all notifications
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
            className="flex items-center gap-3 pl-2 sm:pl-3 p-1 rounded-full border border-transparent hover:border-surface-200 dark:hover:border-surface-700 bg-white/30 dark:bg-surface-900/30 hover:bg-white/80 dark:hover:bg-surface-800/80 transition-all focus:outline-none focus:ring-2 focus:ring-primary-500/20"
          >
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-surface-900 dark:text-white leading-none mb-1">
                {user?.firstName || 'User'}
              </p>
              <p className="text-[11px] font-medium text-surface-500 capitalize leading-none">{user?.role || 'Guest'}</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary-500 to-secondary-500 shadow-sm flex items-center justify-center text-white">
              <UserIcon className="w-4 h-4" strokeWidth={2.5} />
            </div>
          </button>

          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-3 w-64 bg-white/90 dark:bg-surface-900/90 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-2xl shadow-2xl shadow-surface-900/10 dark:shadow-black/50 overflow-hidden z-50 origin-top-right p-2"
              >
                <div className="px-3 py-3 border-b border-surface-200/50 dark:border-surface-700/50 mb-2 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary-500 to-secondary-500 flex items-center justify-center text-white shadow-sm shrink-0">
                    <UserIcon className="w-5 h-5" />
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-sm font-semibold text-surface-900 dark:text-white truncate">
                      {user?.firstName || 'User'} {user?.lastName || ''}
                    </p>
                    <p className="text-xs text-surface-500 truncate">{user?.email || 'user@example.com'}</p>
                  </div>
                </div>

                <Link 
                  to="/dashboard/profile"
                  className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-surface-700 dark:text-surface-200 hover:bg-surface-100/80 dark:hover:bg-surface-800 rounded-xl transition-colors"
                >
                  <UserIcon className="w-4 h-4 text-surface-400" />
                  My Profile
                </Link>
                <Link 
                  to="/dashboard/settings"
                  className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-surface-700 dark:text-surface-200 hover:bg-surface-100/80 dark:hover:bg-surface-800 rounded-xl transition-colors"
                >
                  <Settings className="w-4 h-4 text-surface-400" />
                  Account Settings
                </Link>
                
                <button
                  onClick={toggleDarkMode}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-surface-700 dark:text-surface-200 hover:bg-surface-100/80 dark:hover:bg-surface-800 rounded-xl transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {darkMode ? <Moon className="w-4 h-4 text-surface-400" /> : <Sun className="w-4 h-4 text-surface-400" />}
                    Appearance
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-surface-400 bg-surface-100 dark:bg-surface-800 px-2 py-0.5 rounded-full">
                    {darkMode ? 'Dark' : 'Light'}
                  </span>
                </button>
                
                <div className="h-px bg-surface-200/50 dark:bg-surface-700/50 my-2 mx-2" />
                
                <button 
                  onClick={logout}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-danger-600 dark:text-danger-400 hover:bg-danger-50 dark:hover:bg-danger-500/10 rounded-xl transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </header>
  );
}
