import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, Loader2, AlertCircle } from 'lucide-react';
import AuthLayout from '../../../layouts/AuthLayout';
import { FormInput, FormCheckbox } from '../../../components/ui/FormElements';
import CustomCaptcha from '../../../components/ui/CustomCaptcha';
import { loginSchema } from '../../../utils/validationSchemas';
import { useAuth } from '../../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [globalError, setGlobalError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
      captcha: '',
    },
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setGlobalError('');
    try {
      // Mock API Call
      console.log('Login data:', data);
      await new Promise((r) => setTimeout(r, 1500));
      
      // Mock failure for demonstration if email is wrong
      if (data.email === 'error@example.com') {
        throw new Error('Invalid email or password');
      }

      // Mock successful login detecting role based on email prefix
      let role = 'candidate';
      if (data.email.startsWith('hr@')) role = 'hr';
      if (data.email.startsWith('int@')) role = 'interviewer';
      if (data.email.startsWith('admin@')) role = 'admin';

      login({ email: data.email, role, firstName: 'User' }, 'mock-jwt-token-123');
      navigate(`/dashboard/${role}`);

    } catch (err) {
      console.error(err);
      setGlobalError(err.message || 'An error occurred during login.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your account to continue"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Global Error Banner */}
        {globalError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 rounded-xl bg-danger-50 dark:bg-danger-500/10 border border-danger-200 dark:border-danger-500/20 flex items-start gap-2.5"
          >
            <AlertCircle className="w-5 h-5 text-danger-500 flex-shrink-0" />
            <p className="text-sm font-medium text-danger-800 dark:text-danger-300">
              {globalError}
            </p>
          </motion.div>
        )}

        {/* Email */}
        <FormInput
          label="Email address"
          id="login-email"
          type="email"
          placeholder="you@example.com"
          icon={Mail}
          error={errors.email?.message}
          {...register('email')}
        />

        {/* Password */}
        <FormInput
          label="Password"
          id="login-password"
          type="password"
          placeholder="Enter your password"
          icon={Lock}
          error={errors.password?.message}
          {...register('password')}
        />

        {/* Remember me + Forgot */}
        <div className="flex items-center justify-between">
          <FormCheckbox
            label="Remember me"
            id="login-remember"
            {...register('rememberMe')}
          />
          <a
            href="/forgot-password"
            className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
          >
            Forgot password?
          </a>
        </div>

        {/* Custom CAPTCHA */}
        <Controller
          name="captcha"
          control={control}
          render={({ field }) => (
            <CustomCaptcha
              value={field.value}
              onChange={field.onChange}
              error={errors.captcha?.message}
            />
          )}
        />

        {/* Submit */}
        <motion.button
          type="submit"
          disabled={isSubmitting}
          className={`
            w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl
            text-base font-semibold text-white transition-all duration-300
            ${
              isSubmitting
                ? 'bg-surface-300 dark:bg-surface-700 cursor-not-allowed'
                : 'bg-gradient-to-r from-primary-500 to-primary-700 shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5 active:translate-y-0'
            }
          `}
          whileTap={!isSubmitting ? { scale: 0.98 } : {}}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              <LogIn className="w-5 h-5" />
              Sign In
            </>
          )}
        </motion.button>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-surface-200 dark:border-surface-700" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-surface-50 dark:bg-surface-950 px-3 text-surface-400 dark:text-surface-500">
              or continue with
            </span>
          </div>
        </div>

        {/* Social login buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            className="flex items-center justify-center gap-2 py-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800/60 text-sm font-medium text-surface-700 dark:text-surface-200 hover:bg-surface-50 dark:hover:bg-surface-700 transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Google
          </button>
          <button
            type="button"
            className="flex items-center justify-center gap-2 py-3 rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-800/60 text-sm font-medium text-surface-700 dark:text-surface-200 hover:bg-surface-50 dark:hover:bg-surface-700 transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub
          </button>
        </div>

        {/* Register link */}
        <p className="text-center text-sm text-surface-500 dark:text-surface-400 mt-6">
          Don't have an account?{' '}
          <a
            href="/register"
            className="font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
          >
            Create one now
          </a>
        </p>
      </form>
    </AuthLayout>
  );
}
