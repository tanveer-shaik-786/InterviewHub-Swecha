import { useState, useRef } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Mail, ArrowLeft, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import AuthLayout from '../../../layouts/AuthLayout';
import { FormInput } from '../../../components/ui/FormElements';
import CustomCaptcha from '../../../components/ui/CustomCaptcha';
import { forgotPasswordSchema } from '../../../utils/validationSchemas';

export default function ForgotPasswordPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [globalError, setGlobalError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const captchaRef = useRef(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
      captcha: '',
    },
  });

  const onSubmit = async (data) => {
    setGlobalError('');
    if (!captchaRef.current?.validate(data.captcha)) {
      setGlobalError('Invalid CAPTCHA. Please try again.');
      captchaRef.current?.refresh();
      return;
    }

    setIsSubmitting(true);
    try {
      console.log('Forgot password request:', data);
      await new Promise((r) => setTimeout(r, 1500));
      // Mock Success state
      setIsSuccess(true);
    } catch (err) {
      console.error(err);
      setGlobalError('Failed to process request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <AuthLayout
        title="Check your email"
        subtitle="We've sent password reset instructions to your inbox"
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6 pt-4"
        >
          <div className="w-16 h-16 bg-success-100 dark:bg-success-500/20 text-success-600 dark:text-success-400 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          
          <p className="text-surface-600 dark:text-surface-400">
            If an account exists for that email, you will receive a password reset link shortly.
            Please check your spam folder if you don't see it.
          </p>

          <a
            href="/login"
            className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Login
          </a>
        </motion.div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Forgot Password"
      subtitle="Enter your email to receive a reset link"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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

        <FormInput
          label="Email address"
          id="forgot-email"
          type="email"
          placeholder="you@example.com"
          icon={Mail}
          error={errors.email?.message}
          {...register('email')}
        />

        <Controller
          name="captcha"
          control={control}
          render={({ field }) => (
            <CustomCaptcha
              ref={captchaRef}
              value={field.value}
              onChange={field.onChange}
              error={errors.captcha?.message}
            />
          )}
        />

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
              Sending instructions...
            </>
          ) : (
            'Send Reset Link'
          )}
        </motion.button>

        <div className="text-center mt-6">
          <a
            href="/login"
            className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-surface-600 dark:text-surface-400 hover:text-surface-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Login
          </a>
        </div>
      </form>
    </AuthLayout>
  );
}
