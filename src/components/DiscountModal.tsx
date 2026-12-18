import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, Leaf, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';
import { isValidEmail } from '../utils/calculators';

interface DiscountModalProps {
  open: boolean;
  onClose: () => void;
}

export function DiscountModal({ open, onClose }: DiscountModalProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-[#2A2723]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="discount-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md rounded-[18px] bg-[#F6F5F0] p-6 sm:p-8 shadow-2xl border border-[#3E2F23]/10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close offer popup"
          className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-[#78726A] hover:text-[#3E2F23] hover:bg-[#E8EBE0] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4C9A2A] mb-2">
              <Leaf className="w-4 h-4" aria-hidden="true" />
              <span>New Client Welcome Offer</span>
            </p>
            <h2 id="discount-modal-title" className="text-2xl sm:text-3xl font-semibold text-[#3E2F23] leading-tight">
              Get 10% Off Your First Service
            </h2>
            <p className="mt-3 text-sm text-[#78726A] leading-relaxed">
              Enter your email to claim a 10% voucher toward your first lawn care visit, spring cleanup, or mulch installation in {SITE_CONFIG.cityState}.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3" noValidate>
              <div>
                <label htmlFor="discount-email" className="block text-sm font-medium text-[#3E2F23] mb-1">
                  Email address
                </label>
                <input
                  id="discount-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full rounded-[12px] border border-[#3E2F23]/20 bg-white px-4 py-3 text-sm text-[#2A2723] placeholder:text-[#78726A]/70 focus:border-[#4C9A2A] focus:outline-none focus:ring-2 focus:ring-[#4C9A2A]/20"
                />
                {error && (
                  <p className="mt-1.5 text-xs font-medium text-[#9A2A2A]" role="alert">
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-6 py-3 text-sm font-semibold text-white transition-colors"
              >
                Claim 10% Off Voucher
              </button>
              <p className="text-[11px] text-[#78726A] leading-snug">
                {SITE_CONFIG.notices.formPrivacy}
              </p>
            </form>
          </div>
        ) : (
          <div className="text-center py-4">
            <CheckCircle2 className="w-12 h-12 text-[#4C9A2A] mx-auto mb-3" />
            <h2 id="discount-modal-title" className="text-2xl font-semibold text-[#3E2F23]">
              Offer Saved for This Visit
            </h2>
            <p className="mt-2 text-sm text-[#78726A] leading-relaxed">
              We recorded <span className="font-medium text-[#3E2F23]">{email}</span> in this session. Mention code{' '}
              <span className="font-semibold text-[#3E2F23] bg-[#F7E8B5] px-2 py-0.5 rounded">SPRING10</span>{' '}
              when requesting your free on-site estimate.
            </p>
            <p className="mt-2 text-xs text-[#78726A]">
              Note: No email was sent from this preview site because no backend mail server is connected.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-[#3E2F23] hover:bg-[#2B2018] px-6 py-2.5 text-sm font-medium text-[#F6F5F0] transition-colors"
            >
              Back to Website
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
