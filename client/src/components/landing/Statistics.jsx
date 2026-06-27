import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

const stats = [
  { value: 500, suffix: '+', label: 'Companies Trust Us', description: 'Across 40+ countries' },
  { value: 2.4, suffix: 'M+', label: 'Interviews Conducted', description: 'And counting daily', decimals: 1 },
  { value: 94, suffix: '%', label: 'Placement Rate', description: 'Industry-leading metric' },
  { value: 12, suffix: 'hrs', label: 'Avg. Time Saved', description: 'Per hire cycle' },
];

function AnimatedCounter({ value, suffix, decimals = 0, inView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const end = value;
    const duration = 2000;
    const startTime = performance.now();

    const step = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (end - start) * eased;
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [value, inView]);

  return (
    <span>
      {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}
      {suffix}
    </span>
  );
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function Statistics() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="statistics"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Gradient background band */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-secondary-500/5 dark:from-primary-500/10 dark:to-secondary-500/10" />
        <div className="orb-primary w-[600px] h-[600px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-15" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-6">
            <TrendingUp className="w-4 h-4 text-success-500" />
            <span className="text-sm font-medium text-surface-600 dark:text-surface-300">Impact at Scale</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-surface-900 dark:text-white text-balance">
            Numbers that speak{' '}
            <span className="gradient-text">for themselves</span>
          </h2>
          <p className="mt-5 text-lg text-surface-500 dark:text-surface-400 leading-relaxed">
            Trusted by leading organizations worldwide to transform their hiring process.
          </p>
        </motion.div>

        {/* Stats grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={cardVariants}
              className="group relative glass-card-hover p-8 text-center"
            >
              {/* Gradient border glow on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary-500/0 to-secondary-500/0 group-hover:from-primary-500/10 group-hover:to-secondary-500/10 transition-all duration-500" />

              <div className="relative">
                <motion.div
                  className="text-4xl sm:text-5xl font-heading font-bold gradient-text mb-2"
                >
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    inView={isInView}
                  />
                </motion.div>
                <h3 className="text-base font-heading font-semibold text-surface-900 dark:text-white mb-1">
                  {stat.label}
                </h3>
                <p className="text-sm text-surface-500 dark:text-surface-400">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust logos strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-20"
        >
          <p className="text-center text-sm font-medium text-surface-400 dark:text-surface-500 mb-8 uppercase tracking-widest">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 opacity-40 dark:opacity-30">
            {['Google', 'Microsoft', 'Amazon', 'Meta', 'Netflix', 'Spotify'].map((name) => (
              <span
                key={name}
                className="text-2xl font-heading font-bold text-surface-400 dark:text-surface-500 select-none"
              >
                {name}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
