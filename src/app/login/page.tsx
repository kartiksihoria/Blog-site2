'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Shield, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<'member' | 'admin'>('member');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (role === 'admin') {
      if (email.trim() === 'admin@communitymatrimony.com' && password === 'admin123') {
        localStorage.setItem('user_role', 'admin');
        localStorage.setItem('user_email', email);
        router.push('/admin/dashboard');
      } else {
        setError('Invalid admin credentials. Use admin@communitymatrimony.com / admin123');
      }
    } else {
      // Member login - accept any credentials for demo
      localStorage.setItem('user_role', 'member');
      localStorage.setItem('user_email', email);
      if (rememberMe) {
        localStorage.setItem('remember_login', 'true');
      } else {
        localStorage.removeItem('remember_login');
      }
      router.push('/browse');
    }

    setIsLoading(false);
  };

  return (
    <main className="min-h-screen bg-[var(--dark)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Back to Home */}
        <Link href="/" className="inline-flex items-center gap-1 text-sm text-[var(--muted-foreground)] hover:text-[var(--accent)] transition-colors mb-6">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </Link>

        {/* Card */}
        <div className="glass-card rounded-2xl p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 text-2xl font-light tracking-tight text-[var(--light)]">
              Community<span className="text-[var(--accent)] font-normal">Matrimony</span>
            </Link>
          </div>

          {/* Role Selector Tabs */}
          <div className="flex gap-2 mb-6 bg-[var(--dark-elevated)] rounded-lg p-1" role="tablist">
            <button
              role="tab"
              aria-selected={role === 'member'}
              onClick={() => { setRole('member'); setError(''); }}
              className={cn(
                'flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-all',
                role === 'member'
                  ? 'bg-[var(--accent)] text-[var(--dark)] shadow-md'
                  : 'text-[var(--muted-foreground)] hover:text-[var(--light)]'
              )}
            >
              <User className="w-4 h-4" />
              Member
            </button>
            <button
              role="tab"
              aria-selected={role === 'admin'}
              onClick={() => { setRole('admin'); setError(''); }}
              className={cn(
                'flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-sm font-medium transition-all',
                role === 'admin'
                  ? 'bg-[var(--accent)] text-[var(--dark)] shadow-md'
                  : 'text-[var(--muted-foreground)] hover:text-[var(--light)]'
              )}
            >
              <Shield className="w-4 h-4" />
              Admin
            </button>
          </div>

          {/* Title */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-light tracking-tight text-[var(--light)] mb-1">
              {role === 'admin' ? 'Administrator Sign In' : 'Welcome Back'}
            </h1>
            <p className="text-[var(--muted-foreground)]">
              {role === 'admin'
                ? 'Access the admin dashboard'
                : 'Sign in to your account to continue'}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-5 rounded-lg bg-red-500/15 border border-red-500/30 p-3 flex items-center gap-2 text-red-400 text-sm">
              <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 10-2 0v6a1 1 0 102 0V5z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[var(--light)] mb-1.5">
                {role === 'admin' ? 'Admin Email' : 'Email Address'}
              </label>
              <input
                id="email"
                type="email"
                autoComplete={role === 'admin' ? 'off' : 'email'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={role === 'admin' ? 'admin@communitymatrimony.com' : 'you@example.com'}
                className="w-full px-4 py-3 rounded-lg bg-[var(--dark-elevated)] border text-[var(--light)] placeholder-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-colors border-[var(--border)]"
                disabled={isLoading}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-[var(--light)] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 rounded-lg bg-[var(--dark-elevated)] border text-[var(--light)] placeholder-[var(--muted-foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-colors pr-12 border-[var(--border)]"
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
            </div>

            {role === 'member' && (
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-[var(--border)] text-[var(--accent)] focus:ring-[var(--accent)]"
                  />
                  <span className="text-sm text-[var(--muted-foreground)]">Remember me</span>
                </label>
                <Link href="/forgot-password" className="text-sm text-[var(--accent)] hover:underline">
                  Forgot password?
                </Link>
              </div>
            )}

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
                  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Signing in...
                </>
              ) : (
                role === 'admin' ? 'Admin Sign In' : 'Sign In'
              )}
            </button>
          </form>

          {/* Demo Credentials Hint */}
          <div className="mt-6 p-3 rounded-lg bg-[var(--dark-elevated)] border border-[var(--border)]">
            <p className="text-xs font-medium text-[var(--muted-foreground)] mb-1">Demo Credentials:</p>
            <p className="text-xs text-[var(--muted-foreground)] font-mono">
              {role === 'admin'
                ? 'Email: admin@communitymatrimony.com\nPassword: admin123'
                : 'Any email/password works for member demo'}
            </p>
          </div>

          {/* Divider */}
          <div className="my-6 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[var(--border)]" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-[var(--dark)] text-[var(--muted-foreground)]">Or continue with</span>
            </div>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3">
            <button type="button" className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--dark-elevated)] text-[var(--light)] text-sm font-medium hover:bg-[var(--dark-muted)] transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.046V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook
            </button>
            <button type="button" className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--dark-elevated)] text-[var(--light)] text-sm font-medium hover:bg-[var(--dark-muted)] transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              Twitter
            </button>
          </div>

          {/* Switch Role Footer */}
          <div className="mt-8 text-center">
            <p className="text-sm text-[var(--muted-foreground)]">
              {role === 'member' ? (
                <>
                  New here?{' '}
                  <Link href="/signup" className="text-[var(--accent)] hover:underline font-medium">
                    Create an account
                  </Link>
                </>
              ) : (
                <Link href="/signup" className="text-[var(--accent)] hover:underline font-medium">
                  Create member account
                </Link>
              )}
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
    </main>
  );
}