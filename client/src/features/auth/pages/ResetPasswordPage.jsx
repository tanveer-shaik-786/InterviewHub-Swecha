import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Lock, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import AuthLayout from '../../../layouts/AuthLayout';
import { FormInput } from '../../../components/ui/FormElements';
import { resetPasswordSchema } from '../../../utils/validationSchemas';
import { useNavigate } from 'react-router-dom';

export default function ResetPasswordPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [globalError, setGlobalError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setGlobalError('');
    try {
      // Mock API call to reset password (using a token from URL params usually)
      console.log('Reset password data:', data);
      await new Promise((r) => setTimeout(r, 1500));
      
      setIsSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (err) {
      console.error(err);
      setGlobalError('Failed to reset password. The link may be expired.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <AuthLayout
        title="Password Reset Successful"
        subtitle="You can now log in with your new password"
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
            Redirecting you to login...
          </p>

          <a
            href="/login"
            className="btn-primary inline-flex mt-4"
          >
            Go to Login
          </a>
        </motion.div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Create New Password"
      subtitle="Your new password must be different from previously used passwords"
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
          label="New Password"
          id="reset-password"
          type="password"
          placeholder="Min 8 chars, uppercase, number, special"
          icon={Lock}
          error={errors.password?.message}
          {...register('password')}
        />

        <FormInput
          label="Confirm New Password"
          id="reset-confirmPassword"
          type="password"
          placeholder="Re-enter your password"
          icon={Lock}
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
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
              Resetting password...
            </>
          ) : (
            'Reset Password'
          )}
        </motion.button>
      </form>
    </AuthLayout>
  );
}
