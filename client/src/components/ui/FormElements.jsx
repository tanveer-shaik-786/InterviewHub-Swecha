import { forwardRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, Eye, EyeOff, FileText, X } from 'lucide-react';

/* ═══════════════════════════════════════════════════════════
   FormInput — Text/Email/Password input
   ═══════════════════════════════════════════════════════════ */
export const FormInput = forwardRef(function FormInput(
  { label, id, type = 'text', icon: Icon, error, className = '', ...props },
  ref
) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400 dark:text-surface-500 pointer-events-none">
            <Icon className="w-[18px] h-[18px]" />
          </div>
        )}
        <input
          ref={ref}
          id={id}
          type={inputType}
          className={`
            w-full rounded-xl border bg-white dark:bg-surface-800/60
            px-4 py-3 text-sm text-surface-900 dark:text-surface-100
            placeholder:text-surface-400 dark:placeholder:text-surface-500
            transition-all duration-200 outline-none
            ${Icon ? 'pl-11' : ''}
            ${isPassword ? 'pr-11' : ''}
            ${
              error
                ? 'border-danger-400 dark:border-danger-500 focus:ring-2 focus:ring-danger-500/20 focus:border-danger-500'
                : 'border-surface-200 dark:border-surface-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 dark:focus:border-primary-400'
            }
          `}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-surface-400 hover:text-surface-600 dark:text-surface-500 dark:hover:text-surface-300 transition-colors"
            tabIndex={-1}
          >
            {showPassword ? <EyeOff className="w-[18px] h-[18px]" /> : <Eye className="w-[18px] h-[18px]" />}
          </button>
        )}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            className="mt-1.5 flex items-center gap-1.5 text-xs text-danger-500"
          >
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
});

/* ═══════════════════════════════════════════════════════════
   FormSelect
   ═══════════════════════════════════════════════════════════ */
export const FormSelect = forwardRef(function FormSelect(
  { label, id, options, placeholder, icon: Icon, error, className = '', ...props },
  ref
) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400 dark:text-surface-500 pointer-events-none">
            <Icon className="w-[18px] h-[18px]" />
          </div>
        )}
        <select
          ref={ref}
          id={id}
          className={`
            w-full rounded-xl border bg-white dark:bg-surface-800/60
            px-4 py-3 text-sm text-surface-900 dark:text-surface-100
            transition-all duration-200 outline-none appearance-none cursor-pointer
            ${Icon ? 'pl-11' : ''}
            ${
              error
                ? 'border-danger-400 dark:border-danger-500 focus:ring-2 focus:ring-danger-500/20 focus:border-danger-500'
                : 'border-surface-200 dark:border-surface-700 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500'
            }
          `}
          {...props}
        >
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-surface-400">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            className="mt-1.5 flex items-center gap-1.5 text-xs text-danger-500"
          >
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
});

/* ═══════════════════════════════════════════════════════════
   FormFileUpload — Drag-and-drop with File Preview Card
   ═══════════════════════════════════════════════════════════ */
export const FormFileUpload = forwardRef(function FormFileUpload(
  { label, id, accept, error, helperText, icon: Icon, onChange, value, className = '', ...props },
  ref
) {
  const [dragOver, setDragOver] = useState(false);
  const file = value?.[0];

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length > 0) {
      const fakeEvent = { target: { files: e.dataTransfer.files } };
      onChange?.(fakeEvent);
    }
  };

  const handleRemove = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Simulate an empty file list event for react-hook-form
    const dt = new DataTransfer();
    onChange?.({ target: { files: dt.files } });
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">
          {label}
        </label>
      )}
      
      {!file ? (
        // Upload Zone
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          className={`
            relative rounded-xl border-2 border-dashed transition-all duration-200 cursor-pointer
            ${dragOver
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-500/10'
              : error
                ? 'border-danger-400 dark:border-danger-500 bg-danger-50/50 dark:bg-danger-500/5'
                : 'border-surface-300 dark:border-surface-600 hover:border-primary-400 dark:hover:border-primary-500 bg-surface-50 dark:bg-surface-800/30'
            }
          `}
        >
          <input
            ref={ref}
            id={id}
            type="file"
            accept={accept || '.jpg,.jpeg,.png,.webp,.pdf'}
            onChange={onChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            {...props}
          />
          <div className="flex flex-col items-center justify-center py-6 px-4 text-center">
            {Icon ? (
              <Icon className="w-8 h-8 mb-3 text-surface-400 dark:text-surface-500" />
            ) : (
              <svg
                className="w-8 h-8 mb-3 text-surface-400 dark:text-surface-500"
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            )}
            <p className="text-sm text-surface-600 dark:text-surface-300">
              <span className="font-semibold text-primary-600 dark:text-primary-400">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-surface-400 dark:text-surface-500 mt-1">
              {helperText || 'PDF, PNG, JPG or WebP (max 5MB)'}
            </p>
          </div>
        </div>
      ) : (
        // Preview Card
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-4 p-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800 shadow-sm"
        >
          <div className="w-10 h-10 rounded-lg bg-primary-50 dark:bg-primary-500/10 flex items-center justify-center flex-shrink-0">
            <FileText className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-surface-900 dark:text-surface-100 truncate">
              {file.name}
            </p>
            <p className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">
              {formatFileSize(file.size)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            className="p-2 rounded-lg text-surface-400 hover:text-danger-500 hover:bg-danger-50 dark:hover:bg-danger-500/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            className="mt-1.5 flex items-center gap-1.5 text-xs text-danger-500"
          >
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
});

/* ═══════════════════════════════════════════════════════════
   FormCheckbox
   ═══════════════════════════════════════════════════════════ */
export const FormCheckbox = forwardRef(function FormCheckbox(
  { label, id, error, className = '', ...props },
  ref
) {
  return (
    <div className={className}>
      <div className="flex items-start gap-3">
        <input
          ref={ref}
          id={id}
          type="checkbox"
          className="mt-0.5 h-4 w-4 rounded border-surface-300 dark:border-surface-600 text-primary-500 focus:ring-primary-500/20 bg-white dark:bg-surface-800 cursor-pointer"
          {...props}
        />
        {label && (
          <label htmlFor={id} className="text-sm text-surface-600 dark:text-surface-400 cursor-pointer select-none">
            {label}
          </label>
        )}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            className="mt-1.5 flex items-center gap-1.5 text-xs text-danger-500"
          >
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
});
