import { motion } from 'framer-motion';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-surface-50 dark:bg-surface-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[20%] left-[20%] w-[50vw] h-[50vw] rounded-full mix-blend-multiply filter blur-[100px] opacity-10 dark:opacity-5 bg-danger-400 dark:bg-danger-600" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="max-w-md w-full bg-white/80 dark:bg-surface-900/80 backdrop-blur-xl border border-white/20 dark:border-surface-700 p-8 rounded-3xl shadow-2xl relative z-10 text-center"
      >
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          className="w-20 h-20 bg-danger-50 dark:bg-danger-500/10 text-danger-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner"
        >
          <ShieldAlert className="w-10 h-10" />
        </motion.div>
        
        <h1 className="text-3xl font-heading font-bold text-surface-900 dark:text-white mb-3 tracking-tight">
          Access Denied
        </h1>
        <p className="text-surface-500 dark:text-surface-400 mb-8 leading-relaxed">
          You do not have permission to view this page. Please log in with an account that has the required privileges.
        </p>

        <Link 
          to="/dashboard"
          className="btn-primary inline-flex items-center justify-center w-full group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
          Return to Dashboard
        </Link>
      </motion.div>
    </div>
  );
}
