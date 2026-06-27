import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'VP of Talent Acquisition',
    company: 'TechCorp Inc.',
    avatar: 'SC',
    avatarGradient: 'from-blue-400 to-cyan-500',
    rating: 5,
    text: "InterviewHub completely transformed our hiring process. We went from spreadsheets and email chains to a streamlined pipeline that cut our time-to-hire by 40%. The candidate experience improved dramatically too.",
  },
  {
    id: 2,
    name: 'Marcus Rodriguez',
    role: 'Head of HR',
    company: 'StartupXYZ',
    avatar: 'MR',
    avatarGradient: 'from-purple-400 to-pink-500',
    rating: 5,
    text: "The analytics dashboard alone is worth it. Being able to see our hiring funnel metrics in real-time has helped us identify bottlenecks we didn't even know existed. Our offer acceptance rate jumped from 72% to 91%.",
  },
  {
    id: 3,
    name: 'Priya Sharma',
    role: 'Engineering Manager',
    company: 'DataFlow Labs',
    avatar: 'PS',
    avatarGradient: 'from-amber-400 to-orange-500',
    rating: 5,
    text: "As an interviewer, I love how structured the feedback system is. The scorecard templates and collaborative evaluation make it easy to provide thoughtful, consistent assessments. No more post-interview chaos.",
  },
  {
    id: 4,
    name: 'James Wilson',
    role: 'Recruitment Director',
    company: 'Global Dynamics',
    avatar: 'JW',
    avatarGradient: 'from-emerald-400 to-teal-500',
    rating: 5,
    text: "We manage hiring across 12 offices worldwide. InterviewHub's role-based access and notification system keeps everyone aligned without the overhead. It's the most intuitive ATS I've ever used.",
  },
  {
    id: 5,
    name: 'Emily Nakamura',
    role: 'Software Developer',
    company: 'Candidate',
    avatar: 'EN',
    avatarGradient: 'from-pink-400 to-rose-500',
    rating: 5,
    text: "From a candidate's perspective, this platform is refreshingly transparent. I could track my application status in real-time, schedule interviews at times that worked for me, and receive offers digitally. 10/10 experience.",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  // Show 3 cards on desktop, centered on activeIndex
  const getVisibleIndices = () => {
    const total = testimonials.length;
    return [
      (activeIndex - 1 + total) % total,
      activeIndex,
      (activeIndex + 1) % total,
    ];
  };

  const visibleIndices = getVisibleIndices();

  return (
    <section id="testimonials" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb-secondary w-[500px] h-[500px] -top-40 right-0 opacity-10" />
        <div className="orb-primary w-[400px] h-[400px] bottom-0 -left-40 opacity-10" />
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
            <Quote className="w-4 h-4 text-secondary-500" />
            <span className="text-sm font-medium text-surface-600 dark:text-surface-300">What People Say</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-surface-900 dark:text-white text-balance">
            Loved by teams{' '}
            <span className="gradient-text">everywhere</span>
          </h2>
          <p className="mt-5 text-lg text-surface-500 dark:text-surface-400 leading-relaxed">
            Join thousands of HR professionals, interviewers, and candidates who
            trust InterviewHub every day.
          </p>
        </motion.div>

        {/* Testimonial Cards — Desktop carousel */}
        <div className="hidden md:block">
          <div className="flex items-center justify-center gap-6 px-4">
            {visibleIndices.map((index, position) => {
              const t = testimonials[index];
              const isCenter = position === 1;

              return (
                <motion.div
                  key={t.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{
                    opacity: isCenter ? 1 : 0.6,
                    scale: isCenter ? 1 : 0.9,
                    y: isCenter ? 0 : 10,
                  }}
                  transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className={`glass-card p-8 flex-1 max-w-md transition-all duration-300 ${
                    isCenter
                      ? 'ring-1 ring-primary-500/20 shadow-glass-lg'
                      : 'cursor-pointer'
                  }`}
                  onClick={() => !isCenter && setActiveIndex(index)}
                >
                  {/* Quote icon */}
                  <Quote className="w-8 h-8 text-primary-500/20 dark:text-primary-400/20 mb-4" />

                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-warning-500 fill-warning-500" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-surface-700 dark:text-surface-300 leading-relaxed mb-6 text-sm sm:text-base">
                    "{t.text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-4 border-t border-surface-200 dark:border-surface-700">
                    <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.avatarGradient} flex items-center justify-center text-white text-sm font-bold`}>
                      {t.avatar}
                    </div>
                    <div>
                      <h4 className="text-sm font-heading font-semibold text-surface-900 dark:text-white">
                        {t.name}
                      </h4>
                      <p className="text-xs text-surface-500 dark:text-surface-400">
                        {t.role} · {t.company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile — single card carousel */}
        <div className="md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4 }}
              className="glass-card p-6"
            >
              <Quote className="w-8 h-8 text-primary-500/20 dark:text-primary-400/20 mb-3" />

              <div className="flex gap-1 mb-3">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-warning-500 fill-warning-500" />
                ))}
              </div>

              <p className="text-surface-700 dark:text-surface-300 leading-relaxed mb-5 text-sm">
                "{testimonials[activeIndex].text}"
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-surface-200 dark:border-surface-700">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonials[activeIndex].avatarGradient} flex items-center justify-center text-white text-sm font-bold`}>
                  {testimonials[activeIndex].avatar}
                </div>
                <div>
                  <h4 className="text-sm font-heading font-semibold text-surface-900 dark:text-white">
                    {testimonials[activeIndex].name}
                  </h4>
                  <p className="text-xs text-surface-500 dark:text-surface-400">
                    {testimonials[activeIndex].role} · {testimonials[activeIndex].company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation controls */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <motion.button
            onClick={prev}
            className="w-11 h-11 rounded-full glass-card flex items-center justify-center text-surface-600 dark:text-surface-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === activeIndex
                    ? 'w-8 bg-gradient-to-r from-primary-500 to-secondary-500'
                    : 'w-2 bg-surface-300 dark:bg-surface-600 hover:bg-surface-400'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <motion.button
            onClick={next}
            className="w-11 h-11 rounded-full glass-card flex items-center justify-center text-surface-600 dark:text-surface-300 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
