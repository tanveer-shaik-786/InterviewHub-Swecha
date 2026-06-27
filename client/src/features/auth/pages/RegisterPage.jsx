import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserCircle, Building2, ClipboardCheck, ArrowLeft } from 'lucide-react';
import AuthLayout from '../../../layouts/AuthLayout';
import RegisterForm from '../components/RegisterForm';

const roles = [
  {
    id: 'candidate',
    label: 'Candidate',
    description: 'Find your dream job and apply',
    icon: UserCircle,
    gradient: 'from-blue-500 to-cyan-500',
    shadow: 'shadow-blue-500/20',
    note: 'Email verification required',
  },
  {
    id: 'hr',
    label: 'HR Professional',
    description: 'Post jobs and manage hiring',
    icon: Building2,
    gradient: 'from-secondary-500 to-purple-600',
    shadow: 'shadow-secondary-500/20',
    note: 'Requires admin approval',
  },
  {
    id: 'interviewer',
    label: 'Interviewer',
    description: 'Conduct interviews and give feedback',
    icon: ClipboardCheck,
    gradient: 'from-emerald-500 to-green-600',
    shadow: 'shadow-emerald-500/20',
    note: 'Requires admin approval',
  },
];



const titles = {
  candidate: 'Create your account',
  hr: 'Register as HR Professional',
  interviewer: 'Register as Interviewer',
};

const subtitles = {
  candidate: 'Start your job search journey',
  hr: 'Set up your recruitment workspace',
  interviewer: 'Join the interview panel',
};

export default function RegisterPage() {
  const [selectedRole, setSelectedRole] = useState(null);

  return (
    <AuthLayout
      title={selectedRole ? titles[selectedRole] : 'Create an account'}
      subtitle={selectedRole ? subtitles[selectedRole] : 'Choose how you want to use InterviewHub'}
    >
      <AnimatePresence mode="wait">
        {!selectedRole ? (
          /* ── Role Selection ─────────────────────── */
          <motion.div
            key="role-select"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            {roles.map((role, i) => (
              <motion.button
                key={role.id}
                type="button"
                onClick={() => setSelectedRole(role.id)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group w-full flex items-start gap-4 p-5 rounded-2xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800/50 hover:border-primary-300 dark:hover:border-primary-600 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 text-left"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${role.gradient} ${role.shadow} shadow-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  <role.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-heading font-semibold text-surface-900 dark:text-white">
                      {role.label}
                    </h3>
                    <svg
                      className="w-5 h-5 text-surface-400 group-hover:text-primary-500 group-hover:translate-x-1 transition-all duration-200"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <p className="text-sm text-surface-500 dark:text-surface-400 mt-0.5">
                    {role.description}
                  </p>
                  <span className="inline-block mt-2 text-xs font-medium text-surface-400 dark:text-surface-500 bg-surface-100 dark:bg-surface-700/50 px-2.5 py-1 rounded-full">
                    {role.note}
                  </span>
                </div>
              </motion.button>
            ))}

            {/* Login link */}
            <p className="text-center text-sm text-surface-500 dark:text-surface-400 pt-4">
              Already have an account?{' '}
              <a
                href="/login"
                className="font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
              >
                Sign in
              </a>
            </p>
          </motion.div>
        ) : (
          /* ── Registration Form ──────────────────── */
          <motion.div
            key={`form-${selectedRole}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Back button */}
            <motion.button
              type="button"
              onClick={() => setSelectedRole(null)}
              className="flex items-center gap-2 text-sm font-medium text-surface-500 dark:text-surface-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors mb-6 group"
              whileHover={{ x: -3 }}
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              Change role
            </motion.button>

            <RegisterForm role={selectedRole} />
          </motion.div>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
}
