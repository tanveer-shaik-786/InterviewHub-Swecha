import { motion } from 'framer-motion';
import {
  Briefcase, Users, Calendar, BarChart3,
  ClipboardCheck, Shield, FileText, Bell,
  Star, Zap,
} from 'lucide-react';

const features = [
  {
    icon: Briefcase,
    title: 'Job Management',
    description: 'Create, publish, and manage job postings with rich descriptions, skill tags, and automated expiry.',
    gradient: 'from-blue-500 to-cyan-500',
    shadow: 'shadow-blue-500/20',
  },
  {
    icon: Users,
    title: 'Candidate Pipeline',
    description: 'Track candidates through a visual Kanban pipeline — from application to offer with drag-and-drop ease.',
    gradient: 'from-primary-500 to-primary-700',
    shadow: 'shadow-primary-500/20',
  },
  {
    icon: Calendar,
    title: 'Interview Scheduling',
    description: 'Schedule interviews with calendar sync, automated reminders, and timezone-aware coordination.',
    gradient: 'from-secondary-500 to-purple-700',
    shadow: 'shadow-secondary-500/20',
  },
  {
    icon: ClipboardCheck,
    title: 'Structured Feedback',
    description: 'Collect standardized interviewer feedback with customizable scorecards and recommendations.',
    gradient: 'from-emerald-500 to-green-700',
    shadow: 'shadow-emerald-500/20',
  },
  {
    icon: FileText,
    title: 'Offer Management',
    description: 'Generate offer letters, track responses, and manage the complete offer lifecycle in one place.',
    gradient: 'from-amber-500 to-orange-600',
    shadow: 'shadow-amber-500/20',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reports',
    description: 'Track hiring funnel metrics, time-to-hire, diversity ratios, and department-level performance.',
    gradient: 'from-pink-500 to-rose-600',
    shadow: 'shadow-pink-500/20',
  },
  {
    icon: Shield,
    title: 'Role-Based Access',
    description: 'Fine-grained RBAC for candidates, HR managers, interviewers, and admins — each with tailored views.',
    gradient: 'from-indigo-500 to-violet-600',
    shadow: 'shadow-indigo-500/20',
  },
  {
    icon: Bell,
    title: 'Smart Notifications',
    description: 'Real-time in-app and email notifications for every stage — never miss a scheduling update or feedback.',
    gradient: 'from-teal-500 to-cyan-600',
    shadow: 'shadow-teal-500/20',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb-primary w-[500px] h-[500px] top-0 right-0 opacity-10" />
        <div className="orb-secondary w-[400px] h-[400px] bottom-0 left-0 opacity-10" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 sm:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6"
          >
            <Zap className="w-4 h-4 text-warning-500" />
            <span className="text-sm font-medium text-surface-600 dark:text-surface-300">Powerful Features</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-surface-900 dark:text-white text-balance">
            Everything you need to{' '}
            <span className="gradient-text">hire at scale</span>
          </h2>
          <p className="mt-5 text-lg text-surface-500 dark:text-surface-400 leading-relaxed">
            From sourcing to signing, InterviewHub gives your team the tools to
            streamline every step of the recruitment process.
          </p>
        </motion.div>

        {/* Feature cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              className="group glass-card-hover p-6"
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} ${feature.shadow} shadow-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-heading font-semibold text-surface-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-surface-500 dark:text-surface-400 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover accent line */}
              <div className={`mt-5 h-0.5 w-0 group-hover:w-full rounded-full bg-gradient-to-r ${feature.gradient} transition-all duration-500`} />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 glass-card px-6 py-3 rounded-full">
            <Star className="w-5 h-5 text-warning-500 fill-warning-500" />
            <span className="text-sm font-medium text-surface-600 dark:text-surface-300">
              Plus document verification, resume parsing, and more
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
