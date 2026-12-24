'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

type SignUpStep = 'credentials' | 'otp' | 'profile-for';

export default function SignUpPage() {
  const router = useRouter();
  const [step, setStep] = useState<SignUpStep>('credentials');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    otp: '',
    profileFor: 'self',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpTimer, setOtpTimer] = useState(60);

  const validateCredentials = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\+]?[0-9\s\-\(\)]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Enter a valid phone number';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateOtp = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.otp.trim()) {
      newErrors.otp = 'OTP is required';
    } else if (formData.otp.length !== 6) {
      newErrors.otp = 'Enter the 6-digit OTP';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCredentials()) return;

    setIsLoading(true);
    setErrors({});

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // In real app: await sendOtp(formData.phone, formData.email)
    setOtpSent(true);
    setStep('otp');
    setIsLoading(false);
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateOtp()) return;

    setIsLoading(true);
    setErrors({});

    // Simulate OTP verification
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // In real app: await verifyOtp(formData.phone, formData.otp)
    // On success:
    localStorage.setItem('user_phone', formData.phone);
    localStorage.setItem('user_email', formData.email);
    setStep('profile-for');
    setIsLoading(false);
  };

  const handleResendOtp = () => {
    setOtpTimer(60);
    setOtpSent(false);
    // In real app: await sendOtp(formData.phone, formData.email)
    setOtpSent(true);
  };

  const handleProfileForSubmit = (profileFor: string) => {
    setFormData((prev) => ({ ...prev, profileFor }));
    // Redirect to full profile creation with preselected profileFor
    router.push(`/register?profileFor=${profileFor}`);
  };

  // OTP Timer
  useState(() => {
    if (otpSent && otpTimer > 0) {
      const timer = setInterval(() => {
        setOtpTimer((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  });

  const progressSteps = [
    { id: 'credentials', label: 'Account' },
    { id: 'otp', label: 'Verify' },
    { id: 'profile-for', label: 'Profile' },
  ];

  return (
    <div className="min-h-screen bg-[var(--dark)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {progressSteps.map((s, i) => (
              <div key={s.id} className="flex flex-col items-center">
                <div
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all',
                    step === s.id
                      ? 'bg-[var(--accent)] text-[var(--dark)] ring-4 ring-[var(--accent)]/20'
                      : progressSteps.findIndex((ps) => ps.id === step) > i
                      ? 'bg-[var(--accent)] text-[var(--dark)]'
                      : 'bg-[var(--dark-elevated)] text-[var(--muted-foreground)] border border-[var(--border)]'
                  )}
                >
                  {progressSteps.findIndex((ps) => ps.id === step) > i && step !== s.id ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    i + 1
                  )}
                </div>
                <span className={cn('text-xs mt-1 font-medium', step === s.id ? 'text-[var(--accent)]' : 'text-[var(--muted-foreground)]')}>
                  {s.label}
                </span>
              </div>
            ))}
            <div className="hidden w-full h-0.5 bg-[var(--border)]" />
          </div>
        </div>

        {/* Card */}
        <div className="glass-card rounded-2xl p-8">
          {/* Back to Home */}
          <Link href="/" className="inline-flex items-center gap-1 text-sm text-[var(--muted-foreground)] hover:text-[var(--accent)] transition-colors mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>

          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-light tracking-tight text-[var(--light)] mb-2">
              {step === 'credentials' && 'Create Your Account'}
              {step === 'otp' && 'Verify Your Phone'}
              {step === 'profile-for' && 'Who is this profile for?'}
            </h1>
            <p className="text-[var(--muted-foreground)]">
              {step === 'credentials' && 'Enter your details to get started'}
              {step === 'otp' && `We've sent a 6-digit OTP to ${formData.phone}`}
              {step === 'profile-for' && 'Select who you are creating this profile for'}
            </p>
          </div>

          {/* Step: Credentials */}
          {step === 'credentials' && (
            <form onSubmit={handleCredentialsSubmit} className="space-y-5">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[var(--light)] mb-1.5">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="you@example.com"
                  className={cn(
                    'w-full px-4 py-3 rounded-lg bg-[var(--dark-elevated)] border text-[var(--light)] placeholder-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-colors',
                    errors.email ? 'border-red-500' : 'border-[var(--border)]'
                  )}
                  disabled={isLoading}
                />
                {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-[var(--light)] mb-1.5">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                  placeholder="+91 98765 43210"
                  className={cn(
                    'w-full px-4 py-3 rounded-lg bg-[var(--dark-elevated)] border text-[var(--light)] placeholder-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-colors',
                    errors.phone ? 'border-red-500' : 'border-[var(--border)]'
                  )}
                  disabled={isLoading}
                />
                {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone}</p>}
                <p className="text-xs text-[var(--muted-foreground)] mt-1">We'll send an OTP for verification</p>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-[var(--light)] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={formData.password}
                    onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
                    placeholder="At least 8 characters"
                    className={cn(
                      'w-full px-4 py-3 rounded-lg bg-[var(--dark-elevated)] border text-[var(--light)] placeholder-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-colors pr-12',
                      errors.password ? 'border-red-500' : 'border-[var(--border)]'
                    )}
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] hover:text-[var(--light)]"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password}</p>}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-[var(--light)] mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                    placeholder="Confirm your password"
                    className={cn(
                      'w-full px-4 py-3 rounded-lg bg-[var(--dark-elevated)] border text-[var(--light)] placeholder-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-colors pr-12',
                      errors.confirmPassword ? 'border-red-500' : 'border-[var(--border)]'
                    )}
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] hover:text-[var(--light)]"
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.confirmPassword && <p className="text-red-400 text-sm mt-1">{errors.confirmPassword}</p>}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={cn(
                  'w-full py-3.5 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2',
                  isLoading
                    ? 'bg-[var(--accent)]/50 text-[var(--dark)]/70 cursor-not-allowed'
                    : 'bg-[var(--accent)] text-[var(--dark)] hover:bg-[var(--accent-muted)]'
                )}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  'Continue'
                )}
              </button>
            </form>
          )}

          {/* Step: OTP */}
          {step === 'otp' && (
            <form onSubmit={handleOtpSubmit} className="space-y-5">
              <div>
                <label htmlFor="otp" className="block text-sm font-medium text-[var(--light)] mb-1.5">
                  Enter 6-Digit OTP
                </label>
                <input
                  id="otp"
                  type="text"
                  autoComplete="one-time-code"
                  value={formData.otp}
                  onChange={(e) => setFormData((prev) => ({ ...prev, otp: e.target.value.slice(0, 6) }))}
                  placeholder="123456"
                  maxLength={6}
                  className={cn(
                    'w-full px-4 py-3 rounded-lg bg-[var(--dark-elevated)] border text-[var(--light)] placeholder-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-colors text-center text-2xl tracking-widest font-mono',
                    errors.otp ? 'border-red-500' : 'border-[var(--border)]'
                  )}
                  disabled={isLoading}
                />
                {errors.otp && <p className="text-red-400 text-sm mt-1">{errors.otp}</p>}
              </div>

              <button
                type="submit"
                disabled={isLoading || formData.otp.length !== 6}
                className={cn(
                  'w-full py-3.5 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2',
                  isLoading || formData.otp.length !== 6
                    ? 'bg-[var(--accent)]/50 text-[var(--dark)]/70 cursor-not-allowed'
                    : 'bg-[var(--accent)] text-[var(--dark)] hover:bg-[var(--accent-muted)]'
                )}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  'Verify & Continue'
                )}
              </button>

              <div className="flex items-center justify-center gap-4 text-sm text-[var(--muted-foreground)]">
                <span>Resend OTP in {otpTimer}s</span>
                {otpTimer === 0 && (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    className="text-[var(--accent)] hover:underline font-medium"
                  >
                    Resend
                  </button>
                )}
              </div>
            </form>
          )}

          {/* Step: Profile For */}
          {step === 'profile-for' && (
            <div className="space-y-4">
              {[
                { value: 'self', label: 'Myself', icon: '👤', desc: 'I am looking for my life partner' },
                { value: 'son', label: 'My Son', icon: '👨', desc: 'I am a parent creating for my son' },
                { value: 'daughter', label: 'My Daughter', icon: '👩', desc: 'I am a parent creating for my daughter' },
                { value: 'brother', label: 'My Brother', icon: '👨', desc: 'I am creating for my brother' },
                { value: 'sister', label: 'My Sister', icon: '👩', desc: 'I am creating for my sister' },
                { value: 'relative', label: 'Relative / Friend', icon: '👥', desc: 'I am creating for someone else' },
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleProfileForSubmit(option.value)}
                  disabled={isLoading}
                  className={cn(
                    'w-full p-4 rounded-xl border-2 text-left transition-all flex items-center gap-4',
                    formData.profileFor === option.value
                      ? 'border-[var(--accent)] bg-[var(--accent)]/5'
                      : 'border-[var(--border)] hover:border-[var(--accent)]/50 hover:bg-[var(--dark-elevated)]'
                  )}
                >
                  <span className="text-3xl" aria-hidden="true">{option.icon}</span>
                  <div className="flex-1">
                    <p className="font-semibold text-[var(--light)]">{option.label}</p>
                    <p className="text-sm text-[var(--muted-foreground)]">{option.desc}</p>
                  </div>
                  {formData.profileFor === option.value && (
                    <CheckCircle className="w-6 h-6 text-[var(--accent)]" />
                  )}
                </button>
              ))}
            </div>
          )}

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-sm text-[var(--muted-foreground)]">
              Already have an account?{' '}
              <Link href="/login" className="text-[var(--accent)] hover:underline font-medium">
                Login
              </Link>
            </p>
            <p className="text-xs text-[var(--muted-foreground)]/70 mt-3">
              By continuing, you agree to our{' '}
              <Link href="/terms" className="underline hover:text-[var(--accent)]">Terms of Service</Link>
              {' '}and{' '}
              <Link href="/privacy" className="underline hover:text-[var(--accent)]">Privacy Policy</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}