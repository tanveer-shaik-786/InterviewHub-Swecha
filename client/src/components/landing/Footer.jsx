import { motion } from 'framer-motion';
import {
  Briefcase, Github, Twitter, Linkedin, Mail,
  ArrowRight,
} from 'lucide-react';

const footerLinks = {
  Product: [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#' },
    { label: 'Integrations', href: '#' },
    { label: 'Changelog', href: '#' },
    { label: 'API Docs', href: '#' },
  ],
  Company: [
    { label: 'About', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
    { label: 'Contact', href: '#' },
  ],
  Resources: [
    { label: 'Help Center', href: '#' },
    { label: 'Community', href: '#' },
    { label: 'Guides', href: '#' },
    { label: 'Webinars', href: '#' },
    { label: 'Status', href: '#' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'GDPR', href: '#' },
  ],
};

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Mail, href: '#', label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="relative bg-surface-900 dark:bg-surface-950 text-white overflow-hidden">
      {/* CTA Banner */}
      <div className="relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="orb-primary w-[600px] h-[600px] -top-60 left-1/4 opacity-20" />
          <div className="orb-secondary w-[400px] h-[400px] -top-40 right-1/4 opacity-15" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card !bg-white/5 !border-white/10 rounded-3xl p-8 sm:p-12 text-center"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-balance">
              Ready to transform your{' '}
              <span className="gradient-text">hiring process</span>?
            </h2>
            <p className="mt-4 text-lg text-surface-300 max-w-2xl mx-auto">
              Join 500+ companies that have already streamlined their recruitment with InterviewHub.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <motion.a
                href="#"
                className="btn-primary text-base !px-8 !py-4"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                className="btn-secondary !bg-white/10 !text-white !border-white/20 hover:!bg-white/20 text-base !px-8 !py-4"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Schedule a Demo
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 pb-12 border-b border-surface-700/50">
          {/* Brand column */}
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-heading font-bold text-white">
                Interview<span className="text-primary-400">Hub</span>
              </span>
            </a>
            <p className="text-sm text-surface-400 leading-relaxed max-w-xs mb-6">
              The modern interview management platform that streamlines your
              entire hiring process from start to finish.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className="w-9 h-9 rounded-lg bg-surface-800 hover:bg-surface-700 flex items-center justify-center text-surface-400 hover:text-white transition-all duration-200"
                >
                  <link.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-heading font-semibold text-white mb-4">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-surface-400 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-surface-500">
            © {new Date().getFullYear()} InterviewHub. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-sm text-surface-500">
            Crafted with
            <span className="text-danger-500 mx-1">♥</span>
            for better hiring
          </div>
        </div>
      </div>
    </footer>
  );
}
