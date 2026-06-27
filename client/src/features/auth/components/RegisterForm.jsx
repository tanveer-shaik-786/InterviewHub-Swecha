import { useState, useRef } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Loader2, UserPlus, AlertCircle, FileCheck, AlertTriangle } from 'lucide-react';
import { FormInput, FormCheckbox, FormFileUpload } from '../../../components/ui/FormElements';
import CustomCaptcha from '../../../components/ui/CustomCaptcha';
import { candidateRegisterSchema, hrRegisterSchema, interviewerRegisterSchema } from '../../../utils/validationSchemas';
import { useAuth } from '../../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const getRoleSchema = (role) => {
  if (role === 'hr') return hrRegisterSchema;
  if (role === 'interviewer') return interviewerRegisterSchema;
  return candidateRegisterSchema;
};

export default function RegisterForm({ role }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [globalError, setGlobalError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const captchaRef = useRef(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const isCandidate = role === 'candidate';

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(getRoleSchema(role)),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      captcha: '',
      agreeToTerms: false,
    },
  });

  const resumeValue = watch('resume');

  const onSubmit = async (data) => {
    setGlobalError('');
    if (!captchaRef.current?.validate(data.captcha)) {
      setGlobalError('Invalid CAPTCHA. Please try again.');
      captchaRef.current?.refresh();
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, val]) => {
        if (val instanceof FileList && val.length > 0) {
          formData.append(key, val[0]);
        } else {
          formData.append(key, val);
        }
      });
      formData.append('role', role);
      console.log('Register FormData:', formData);
      await new Promise((r) => setTimeout(r, 1000));
      
      if (!isCandidate) {
        // HR & Interviewer require admin approval
        setIsSuccess(true);
      } else {
        // Mock successful login for Candidate
        login({ 
          email: data.email, 
          role: 'candidate', 
          firstName: data.firstName, 
          lastName: data.lastName 
        }, 'mock-jwt-token-123');
        navigate('/dashboard/candidate');
      }
    } catch (err) {
      console.error(err);
      setGlobalError('Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
      >
        <div className="w-16 h-16 bg-warning-100 dark:bg-warning-500/20 text-warning-600 dark:text-warning-400 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-heading font-bold text-surface-900 dark:text-white mb-2">
          Registration Pending Approval
        </h3>
        <p className="text-surface-600 dark:text-surface-400 max-w-sm mx-auto mb-6">
          Your account requires admin approval before login. You will receive an email once your account is activated.
        </p>
        <Link to="/" className="btn-primary inline-flex">Return to Home</Link>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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

      {/* Notice for roles requiring approval */}
      {!isCandidate && (
        <div className="rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-surface-200 dark:border-surface-700 p-3 flex items-start gap-3">
          <FileCheck className="w-5 h-5 text-surface-500 flex-shrink-0" />
          <p className="text-xs text-surface-600 dark:text-surface-400">
            Your account will require admin approval before you can log in.
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <FormInput label="First name" id="reg-firstName" icon={User} error={errors.firstName?.message} {...register('firstName')} />
        <FormInput label="Last name" id="reg-lastName" error={errors.lastName?.message} {...register('lastName')} />
      </div>

      <FormInput label="Email address" type="email" id="reg-email" icon={Mail} error={errors.email?.message} {...register('email')} />
      
      {isCandidate && (
        <FormFileUpload label="Resume (Optional)" id="reg-resume" helperText="PDF, DOCX up to 5MB" error={errors.resume?.message} value={resumeValue} {...register('resume')} />
      )}

      <div className="grid sm:grid-cols-2 gap-3 pt-2">
        <FormInput label="Password" type="password" id="reg-password" icon={Lock} error={errors.password?.message} {...register('password')} />
        <FormInput label="Confirm password" type="password" id="reg-confirmPassword" icon={Lock} error={errors.confirmPassword?.message} {...register('confirmPassword')} />
      </div>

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

      <FormCheckbox label="I agree to the Terms of Service and Privacy Policy" id="reg-terms" error={errors.agreeToTerms?.message} {...register('agreeToTerms')} />

      <motion.button
        type="submit"
        disabled={isSubmitting}
        className={`w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl text-base font-semibold text-white transition-all duration-300 ${
          isSubmitting ? 'bg-surface-300 dark:bg-surface-700 cursor-not-allowed' : 'bg-gradient-to-r from-primary-500 to-primary-700 shadow-lg hover:shadow-xl hover:-translate-y-0.5'
        }`}
        whileTap={!isSubmitting ? { scale: 0.98 } : {}}
      >
        {isSubmitting ? <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</> : <><UserPlus className="w-5 h-5" /> Create Account</>}
      </motion.button>
    </form>
  );
}
