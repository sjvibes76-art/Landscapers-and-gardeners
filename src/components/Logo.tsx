import { SITE_CONFIG } from '../data/siteData';

/**
 * Reusable SVG Logo Component for Alder & Stone Landscapes.
 *
 * HOW TO SWAP WITH YOUR OWN LOGO FILE:
 * Replace the <svg> block below with:
 *   <img src="/path-to-your-logo.png" alt={SITE_CONFIG.businessName} className="h-10 w-auto object-contain" />
 * Use variant="dark" on dark bark-brown backgrounds (footer) and variant="light" on light backgrounds (header).
 */

interface LogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export function Logo({ variant = 'light', compact = false, className = '' }: LogoProps) {
  const isDark = variant === 'dark';
  const shieldFill = isDark ? '#F6F5F0' : '#3E2F23';
  const stemStroke = isDark ? '#3E2F23' : '#F6F5F0';
  const primaryText = isDark ? 'text-[#F6F5F0]' : 'text-[#3E2F23]';

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-9 h-9 shrink-0"
      >
        <rect x="4" y="4" width="56" height="56" rx="18" fill={shieldFill} />
        <path d="M32 49V31" stroke={stemStroke} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M32 33C32 23 41 16 49 16C49 25 42 33 32 33Z" fill="#4C9A2A" />
        <path d="M32 38C32 29 24 23 16 23C16 32 23 38 32 38Z" fill={isDark ? '#3C7D1F' : '#74C04E'} />
        <path d="M18 49C23 46 41 46 46 49" stroke={stemStroke} strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      {!compact && (
        <span className={`font-display font-bold text-[1.125rem] tracking-tight whitespace-nowrap ${primaryText}`}>
          {SITE_CONFIG.shortName}
        </span>
      )}
    </span>
  );
}
