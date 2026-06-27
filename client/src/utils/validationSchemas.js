import { z } from 'zod';

/* ── Shared field helpers ────────────────────────────────── */

const emailField = z
  .string()
  .min(1, 'Email is required')
  .email('Please enter a valid email address');

const passwordField = z
  .string()
  .min(1, 'Password is required')
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character');

const nameField = (label) =>
  z.string().min(1, `${label} is required`).min(2, `${label} must be at least 2 characters`);

const phoneField = z
  .string()
  .min(1, 'Phone number is required')
  .regex(/^\+?[1-9]\d{6,14}$/, 'Please enter a valid phone number');

const captchaField = z
  .string()
  .min(1, 'CAPTCHA is required')
  .length(6, 'CAPTCHA must be exactly 6 characters');

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_DOC_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];

const fileField = (label) =>
  z
    .any()
    .refine((files) => files?.length > 0, `${label} is required`)
    .refine(
      (files) => files?.[0]?.size <= MAX_FILE_SIZE,
      'File size must be less than 5MB'
    )
    .refine(
      (files) => ACCEPTED_DOC_TYPES.includes(files?.[0]?.type),
      'Only JPEG, PNG, WebP, and PDF files are accepted'
    );

/* ── Login Schema ────────────────────────────────────────── */

export const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, 'Password is required'),
  rememberMe: z.boolean().optional(),
  captcha: captchaField,
});

/* ── Password Recovery Schemas ───────────────────────────── */

export const forgotPasswordSchema = z.object({
  email: emailField,
  captcha: captchaField,
});

export const resetPasswordSchema = z
  .object({
    password: passwordField,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

/* ── Candidate Registration ──────────────────────────────── */

export const candidateRegisterSchema = z
  .object({
    firstName: nameField('First name'),
    lastName: nameField('Last name'),
    email: emailField,
    password: passwordField,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    resume: z.any().optional(), // Optional resume upload for Candidate
    captcha: captchaField,
    agreeToTerms: z
      .boolean()
      .refine((val) => val === true, 'You must agree to the terms and conditions'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

/* ── HR Registration ─────────────────────────────────────── */

export const hrRegisterSchema = z
  .object({
    firstName: nameField('First name'),
    lastName: nameField('Last name'),
    email: emailField,
    password: passwordField,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    captcha: captchaField,
    agreeToTerms: z
      .boolean()
      .refine((val) => val === true, 'You must agree to the terms and conditions'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

/* ── Interviewer Registration ────────────────────────────── */

export const interviewerRegisterSchema = z
  .object({
    firstName: nameField('First name'),
    lastName: nameField('Last name'),
    email: emailField,
    password: passwordField,
    confirmPassword: z.string().min(1, 'Please confirm your password'),
    captcha: captchaField,
    agreeToTerms: z
      .boolean()
      .refine((val) => val === true, 'You must agree to the terms and conditions'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });
