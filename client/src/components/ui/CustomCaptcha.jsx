import { useState, useEffect, forwardRef, useImperativeHandle } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, AlertCircle } from 'lucide-react';
import { FormInput } from './FormElements';

const generateCaptchaString = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Excluded confusing chars like I, 1, O, 0
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

const CustomCaptcha = forwardRef(({ error, onChange, value, className = '' }, ref) => {
  const [captchaText, setCaptchaText] = useState('');
  const [isRotating, setIsRotating] = useState(false);

  const refreshCaptcha = () => {
    setIsRotating(true);
    setCaptchaText(generateCaptchaString());
    if (onChange) onChange(''); // Clear input on refresh
    setTimeout(() => setIsRotating(false), 500);
  };

  useEffect(() => {
    refreshCaptcha();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useImperativeHandle(ref, () => ({
    refresh: refreshCaptcha,
    validate: (input) => input === captchaText,
  }));

  // Generate a random rotation and scale for each character to make it look like a CAPTCHA
  const renderCaptchaChars = () => {
    return captchaText.split('').map((char, i) => {
      const rotate = Math.floor(Math.random() * 40) - 20; // -20 to 20 degrees
      const scale = 0.9 + Math.random() * 0.3; // 0.9 to 1.2
      const x = Math.floor(Math.random() * 4) - 2; // -2 to 2 px
      const y = Math.floor(Math.random() * 6) - 3; // -3 to 3 px
      return (
        <span
          key={i}
          className="inline-block mx-0.5 text-2xl font-bold font-mono tracking-wider text-surface-800 dark:text-surface-100 select-none"
          style={{
            transform: `rotate(${rotate}deg) scale(${scale}) translate(${x}px, ${y}px)`,
          }}
        >
          {char}
        </span>
      );
    });
  };

  return (
    <div className={`space-y-3 ${className}`}>
      <label className="block text-sm font-medium text-surface-700 dark:text-surface-300">
        Security Verification
      </label>
      
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        {/* CAPTCHA Display Card */}
        <div className="relative flex items-center justify-between gap-4 p-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800/60 shadow-sm overflow-hidden min-w-[200px]">
          {/* Noise/Pattern background */}
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
              backgroundSize: '8px 8px',
            }}
          />
          
          <div className="relative z-10 flex items-center justify-center flex-1 px-4 py-2 bg-surface-100 dark:bg-surface-900 rounded-lg overflow-hidden">
            {/* Strikethrough lines to make it harder for OCR (but readable for humans) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
              <div className="w-full h-px bg-surface-900 dark:bg-white transform rotate-3" />
              <div className="w-full h-px bg-surface-900 dark:bg-white transform -rotate-2 absolute" />
            </div>
            
            <div className="flex items-center justify-center filter drop-shadow-sm">
              {renderCaptchaChars()}
            </div>
          </div>

          <button
            type="button"
            onClick={refreshCaptcha}
            className="relative z-10 p-2 rounded-lg text-surface-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:text-primary-400 dark:hover:bg-primary-500/10 transition-colors"
            title="Refresh CAPTCHA"
          >
            <motion.div animate={{ rotate: isRotating ? 360 : 0 }} transition={{ duration: 0.5 }}>
              <RefreshCw className="w-5 h-5" />
            </motion.div>
          </button>
        </div>

        {/* Input Field */}
        <div className="flex-1 w-full relative">
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange?.(e.target.value.toUpperCase())}
            placeholder="Enter characters"
            className={`
              w-full rounded-xl border bg-white dark:bg-surface-800/60
              px-4 py-3.5 text-sm font-mono uppercase tracking-widest text-surface-900 dark:text-surface-100
              placeholder:text-surface-400 dark:placeholder:text-surface-500
              transition-all duration-200 outline-none
              ${
                error
                  ? 'border-danger-400 dark:border-danger-500 focus:ring-2 focus:ring-danger-500/20 focus:border-danger-500'
                  : 'border-surface-200 dark:border-surface-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500'
              }
            `}
            maxLength={6}
          />
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            className="flex items-center gap-1.5 text-xs text-danger-500"
          >
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
});

export default CustomCaptcha;
