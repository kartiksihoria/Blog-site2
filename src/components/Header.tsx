'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Search, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === '/';
  const isBlog = pathname.startsWith('/blog');

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--dark)]/90 backdrop-blur-xl border-b border-[var(--border)]">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-14">
          {/* Logo Left */}
          <Link href="/" className="flex items-center gap-1.5 text-[var(--light)] hover:text-[var(--accent)] transition-colors" aria-label="Community Matrimony Home">
            <span className="text-xl font-light tracking-tight">
              Community<span className="text-[var(--accent)] font-normal">Matrimony</span>
            </span>
          </Link>

          {/* Desktop Nav Center */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className={cn(
                'px-2.5 py-1.5 rounded-md font-medium text-xs transition-all',
                isHome
                  ? 'text-[var(--accent)] bg-[var(--accent)]/10'
                  : 'text-[var(--muted-foreground)] hover:text-[var(--light)] hover:bg-[var(--dark-elevated)]'
              )}
            >
              Home
            </Link>

            {/* Matrimony / Blog toggle */}
            <div className="flex items-center gap-2">
              <Link
                href="/browse"
                className={cn(
                  'px-2.5 py-1.5 rounded-md font-medium text-xs transition-all text-[var(--muted-foreground)] hover:text-[var(--light)] hover:bg-[var(--dark-elevated)]',
                  isHome || pathname.startsWith('/browse')
                    ? 'text-[var(--accent)] bg-[var(--accent)]/10'
                  : '')
                }
              >
                Matrimony
              </Link>
              <Link
                href="/blog"
                className={cn(
                  'px-2.5 py-1.5 rounded-md font-medium text-xs transition-all text-[var(--muted-foreground)] hover:text-[var(--light)] hover:bg-[var(--dark-elevated)]',
                  isBlog
                    ? 'text-[var(--accent)] bg-[var(--accent)]/10'
                  : '')
                }
              >
                Blog
              </Link>
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="btn-pill btn-pill-outline py-1.5 px-3 text-xs"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="btn-pill btn-pill-primary py-1.5 px-3 text-xs shadow-md"
              >
                Sign Up Free
              </Link>
            </div>
          </div>

          {/* Mobile Menu */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-[var(--muted-foreground)] hover:text-[var(--light)] hover:bg-[var(--dark-elevated)] transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden py-6 border-t border-[var(--border)] animate-slide-up">
            <div className="space-y-4 px-4">
              {/* Home in Mobile */}
              <Link
                href="/"
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg font-medium text-sm transition-colors',
                  isHome
                    ? 'text-[var(--accent)] bg-[var(--accent)]/10'
                    : 'text-[var(--muted-foreground)] hover:text-[var(--light)] hover:bg-[var(--dark-elevated)]'
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="w-4 h-4">{isHome && <Globe className="w-3 h-3 text-[var(--accent)]" />}</span>
                <span>Home</span>
              </Link>

              {/* Nav Items in Mobile */}
              <Link
                href="/browse"
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg font-medium text-sm transition-colors',
                  pathname.startsWith('/browse')
                    ? 'text-[var(--accent)] bg-[var(--accent)]/10'
                    : 'text-[var(--muted-foreground)] hover:text-[var(--light)] hover:bg-[var(--dark-elevated)]'
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="w-3 h-3">{isMobileMenuOpen || pathname.startsWith('/browse') && <Search className="w-3 h-3 text-[var(--accent)]" />}</span>
                <span>Matrimony</span>
              </Link>

              <Link
                href="/blog"
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg font-medium text-sm transition-colors',
                  isBlog
                    ? 'text-[var(--accent)] bg-[var(--accent)]/10'
                    : 'text-[var(--muted-foreground)] hover:text-[var(--light)] hover:bg-[var(--dark-elevated)]'
                )}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="w-3 h-3">{isBlog && <Globe className="w-3 h-3 text-[var(--accent)]" />}</span>
                <span>Blog</span>
              </Link>

              {/* Auth Buttons in Mobile */}
              <div className="flex flex-col gap-2">
                <Link
                  href="/login"
                  className="btn-pill btn-pill-outline py-2 text-center text-sm"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="btn-pill btn-pill-primary py-2 text-center text-sm shadow-md"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign Up Free
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}