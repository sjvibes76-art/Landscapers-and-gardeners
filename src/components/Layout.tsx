import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ArrowUp,
  ChevronDown,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { Logo } from './Logo';
import { DiscountModal } from './DiscountModal';
import { SERVICE_AREAS, SITE_CONFIG } from '../data/siteData';
import { isValidEmail } from '../utils/calculators';

const PRIMARY_NAV = [
  { label: 'Services', to: '/services' },
  { label: 'Plans', to: '/plans' },
  { label: 'Projects', to: '/projects' },
  { label: 'Tools', to: '/tools' },
  { label: 'About', to: '/about' },
];

const MORE_NAV = [
  { label: 'Landscape Design', to: '/design' },
  { label: 'Hardscaping', to: '/hardscaping' },
  { label: 'Commercial & HOA', to: '/commercial' },
  { label: 'Service Areas', to: '/service-areas' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Blog & Tips', to: '/blog' },
  { label: 'Plant Guide', to: '/plants' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const [cookieChoice, setCookieChoice] = useState<'pending' | 'accepted' | 'declined'>('pending');
  const [discountOpen, setDiscountOpen] = useState(false);
  const hasShownDiscount = useRef(false);
  const moreRef = useRef<HTMLDivElement>(null);

  // Newsletter state
  const [newsEmail, setNewsEmail] = useState('');
  const [newsMsg, setNewsMsg] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  // Scroll to top on route change and close menus
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMobileOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  // Close More dropdown on outside click
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  // Scroll listener for header shadow, Back-to-Top, and 40% discount modal trigger
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setShowBackTop(y > 500);

      if (!hasShownDiscount.current && y > 300) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight > 0 && y / docHeight >= 0.4) {
          hasShownDiscount.current = true;
          setDiscountOpen(true);
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 20-second dwell trigger for discount modal (once per session)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!hasShownDiscount.current) {
        hasShownDiscount.current = true;
        setDiscountOpen(true);
      }
    }, 20000);
    return () => window.clearTimeout(timer);
  }, []);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(newsEmail)) {
      setNewsMsg({ type: 'error', text: 'Enter a valid email address.' });
      return;
    }
    setNewsMsg({
      type: 'success',
      text: `Saved ${newsEmail} for this session. (No email was sent — demo mode.)`,
    });
    setNewsEmail('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F5F0] text-[#2A2723]">
      {/* Skip to content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-full focus:bg-[#3E2F23] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to main content
      </a>

      {/* Sticky Header */}
      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
          scrolled
            ? 'bg-[#F6F5F0]/95 backdrop-blur-md border-b border-[#3E2F23]/12 shadow-sm'
            : 'bg-[#F6F5F0] border-b border-[#3E2F23]/8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6">
          {/* Logo Zone */}
          <Link to="/" aria-label={`${SITE_CONFIG.businessName} home`} className="shrink-0">
            <Logo variant="light" />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 transition-colors underline-offset-8 ${
                    isActive
                      ? 'text-[#4C9A2A] underline decoration-2'
                      : 'text-[#3E2F23] hover:text-[#4C9A2A]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* More Dropdown */}
            <div ref={moreRef} className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                aria-expanded={moreOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1 text-sm font-medium text-[#3E2F23] hover:text-[#4C9A2A] whitespace-nowrap shrink-0 transition-colors"
              >
                <span>More</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
              </button>
              {moreOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-3 w-56 rounded-[14px] bg-white shadow-xl border border-[#3E2F23]/10 py-2 z-50"
                >
                  {MORE_NAV.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      className={({ isActive }) =>
                        `block px-4 py-2 text-sm transition-colors ${
                          isActive
                            ? 'bg-[#E8EBE0] text-[#4C9A2A] font-medium'
                            : 'text-[#2A2723] hover:bg-[#F6F5F0] hover:text-[#3E2F23]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right Action Zone */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={SITE_CONFIG.phoneHref}
              className="hidden xl:inline-flex items-center gap-1.5 text-sm font-semibold text-[#3E2F23] hover:text-[#4C9A2A] whitespace-nowrap shrink-0 tabular-nums transition-colors"
            >
              <Phone className="w-4 h-4 text-[#4C9A2A]" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>

            <Link
              to="/quote"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors shadow-sm"
            >
              Get a Free Quote
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden w-11 h-11 rounded-full flex items-center justify-center text-[#3E2F23] hover:bg-[#E8EBE0] transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#3E2F23]/10 bg-[#F6F5F0] max-h-[80vh] overflow-y-auto shadow-lg">
            <div className="px-4 py-5 space-y-4">
              <div className="grid grid-cols-2 gap-1">
                {[...PRIMARY_NAV, ...MORE_NAV].map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `rounded-[10px] px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#E8EBE0] text-[#4C9A2A]'
                          : 'text-[#3E2F23] hover:bg-[#E8EBE0]/60'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
              <div className="pt-3 border-t border-[#3E2F23]/10 flex flex-col gap-2.5">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#3E2F23]/20 bg-white py-3 text-sm font-semibold text-[#3E2F23] tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#4C9A2A]" />
                  <span>Call {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <Link
                  to="/quote"
                  className="inline-flex items-center justify-center rounded-full bg-[#4C9A2A] py-3 text-sm font-semibold text-white"
                >
                  Get a Free Quote
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1 w-full">
        {children}
      </main>

      {/* Footer in Bark Brown */}
      <footer className="bg-[#3E2F23] text-[#F6F5F0] mt-auto pb-16 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Column 1: Brand + Licenses */}
            <div className="space-y-4">
              <Link to="/" aria-label={`${SITE_CONFIG.businessName} home`}>
                <Logo variant="dark" />
              </Link>
              <p className="text-sm text-[#F6F5F0]/80 leading-relaxed">
                {SITE_CONFIG.tagline} Serving {SITE_CONFIG.serviceAreaSummary}.
              </p>
              <div className="text-xs text-[#F6F5F0]/75 space-y-1.5 pt-1">
                <p className="inline-flex items-center gap-1.5 font-medium text-[#F7E8B5]">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{SITE_CONFIG.licenseLabel}</span>
                </p>
                <p className="tabular-nums">Contractor / Irrigator License: {SITE_CONFIG.licenseNumber}</p>
                <p className="tabular-nums">Applicator License: {SITE_CONFIG.applicatorLicense}</p>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-[#F6F5F0]/80">
                <li><Link to="/services" className="hover:text-[#F7E8B5] transition-colors">Services</Link></li>
                <li><Link to="/plans" className="hover:text-[#F7E8B5] transition-colors">Lawn Plans</Link></li>
                <li><Link to="/design" className="hover:text-[#F7E8B5] transition-colors">Design</Link></li>
                <li><Link to="/hardscaping" className="hover:text-[#F7E8B5] transition-colors">Hardscaping</Link></li>
                <li><Link to="/projects" className="hover:text-[#F7E8B5] transition-colors">Projects</Link></li>
                <li><Link to="/commercial" className="hover:text-[#F7E8B5] transition-colors">Commercial</Link></li>
                <li><Link to="/plants" className="hover:text-[#F7E8B5] transition-colors">Plant Guide</Link></li>
                <li><Link to="/tools" className="hover:text-[#F7E8B5] transition-colors">Calculators</Link></li>
                <li><Link to="/blog" className="hover:text-[#F7E8B5] transition-colors">Garden Tips</Link></li>
                <li><Link to="/reviews" className="hover:text-[#F7E8B5] transition-colors">Reviews</Link></li>
                <li><Link to="/faq" className="hover:text-[#F7E8B5] transition-colors">FAQ</Link></li>
                <li><Link to="/careers" className="hover:text-[#F7E8B5] transition-colors">Careers</Link></li>
              </ul>
            </div>

            {/* Column 3: Contact & Service Areas */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-white mb-3">Contact & Hours</h3>
              <ul className="space-y-2.5 text-sm text-[#F6F5F0]/85">
                <li>
                  <a href={SITE_CONFIG.phoneHref} className="inline-flex items-center gap-2 hover:text-[#F7E8B5] tabular-nums">
                    <Phone className="w-4 h-4 text-[#74C04E] shrink-0" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a href={SITE_CONFIG.emailHref} className="inline-flex items-center gap-2 hover:text-[#F7E8B5] break-all">
                    <Mail className="w-4 h-4 text-[#74C04E] shrink-0" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-2 hover:text-[#F7E8B5]"
                  >
                    <MapPin className="w-4 h-4 text-[#74C04E] shrink-0 mt-0.5" />
                    <span>{SITE_CONFIG.address}</span>
                  </a>
                </li>
                <li className="text-xs text-[#F6F5F0]/70 pt-1">
                  {SITE_CONFIG.hours} · {SITE_CONFIG.sundayHours}
                </li>
              </ul>
              <p className="text-xs text-[#F6F5F0]/70 leading-relaxed pt-1">
                Service areas: {SERVICE_AREAS.slice(0, 6).map((a) => a.city).join(', ')} &amp; more.
              </p>
            </div>

            {/* Column 4: Seasonal Tips Newsletter */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-white">Seasonal Care Newsletter</h3>
              <p className="text-sm text-[#F6F5F0]/75 leading-relaxed">
                Monthly watering guides, pruning windows, and lawn tips for {SITE_CONFIG.cityState}.
              </p>
              <form onSubmit={handleNewsletter} className="space-y-2" noValidate>
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address for newsletter
                </label>
                <div className="flex gap-2">
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={newsEmail}
                    onChange={(e) => setNewsEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="min-w-0 flex-1 rounded-full bg-white/10 border border-white/20 px-4 py-2 text-sm text-white placeholder:text-white/55 focus:border-[#74C04E] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-4 py-2 text-sm font-semibold text-white shrink-0 transition-colors"
                  >
                    Join
                  </button>
                </div>
                {newsMsg && (
                  <p className={`text-xs ${newsMsg.type === 'error' ? 'text-[#F7E8B5]' : 'text-[#BCE8A7]'}`}>
                    {newsMsg.text}
                  </p>
                )}
              </form>

              {/* Social Links */}
              <div className="pt-2">
                <p className="text-xs text-[#F6F5F0]/70 mb-2">Connect with us</p>
                <div className="flex flex-wrap gap-2">
                  {SITE_CONFIG.socialLinks.map((soc) => (
                    <a
                      key={soc.name}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-white/20 px-2.5 py-1 text-xs text-[#F6F5F0]/85 hover:bg-white/10 hover:text-white transition-colors"
                    >
                      <span>{soc.name}</span>
                      <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Required Notices Strip */}
          <div className="mt-12 pt-6 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#F6F5F0]/70 leading-relaxed">
            <p>{SITE_CONFIG.notices.pricing}</p>
            <p>{SITE_CONFIG.notices.weatherWarranty}</p>
            <p>{SITE_CONFIG.notices.call811}</p>
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F6F5F0]/65">
            <p>© {new Date().getFullYear()} {SITE_CONFIG.businessName}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/legal#privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/legal#terms" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link to="/legal#warranty" className="hover:text-white transition-colors">Warranty</Link>
              <Link to="/legal#weather" className="hover:text-white transition-colors">Weather Policy</Link>
              <button
                type="button"
                onClick={() => setDiscountOpen(true)}
                className="text-[#F7E8B5] hover:underline"
              >
                10% Off Offer
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Desktop Quote Pill + Back to Top (appears after scrolling past hero) */}
      {showBackTop && (
        <div className="hidden md:flex fixed right-6 z-40 items-center gap-2 no-print transition-all duration-200 bottom-6">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="w-11 h-11 rounded-full bg-[#3E2F23] hover:bg-[#2B2018] text-[#F6F5F0] shadow-lg flex items-center justify-center transition-colors"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
          {pathname !== '/quote' && (
            <Link
              to="/quote"
              className="rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] text-white px-5 py-3 text-sm font-semibold shadow-lg transition-colors"
            >
              Get a Free Quote
            </Link>
          )}
        </div>
      )}

      {/* Mobile Compact Sticky Call/Text Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#3E2F23] border-t border-white/15 px-3 py-2 flex items-center gap-2 no-print">
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-white/10 py-2 text-xs font-semibold text-white"
        >
          <Phone className="w-4 h-4 text-[#74C04E]" />
          <span>Call</span>
        </a>
        <a
          href={SITE_CONFIG.smsHref}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-white/10 py-2 text-xs font-semibold text-white"
        >
          <MessageSquare className="w-4 h-4 text-[#74C04E]" />
          <span>Text</span>
        </a>
        <Link
          to="/quote"
          className="flex-[1.4] inline-flex items-center justify-center rounded-full bg-[#4C9A2A] py-2 text-xs font-semibold text-white"
        >
          Free Quote
        </Link>
      </div>

      {/* Slim Non-Overlapping Cookie Consent Strip */}
      {cookieChoice === 'pending' && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed bottom-[52px] md:bottom-0 inset-x-0 z-30 bg-[#2B2018]/95 backdrop-blur-sm text-[#F6F5F0] border-t border-white/10 px-4 py-2.5 no-print"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <p className="text-xs text-[#F6F5F0]/90 truncate sm:whitespace-normal">
              We use browser storage for preferences and favorites.{' '}
              <Link to="/legal#privacy" className="text-[#F7E8B5] underline font-medium">
                Privacy
              </Link>
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setCookieChoice('accepted')}
                className="rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-3.5 py-1 text-xs font-semibold text-white transition-colors"
              >
                Accept
              </button>
              <button
                type="button"
                onClick={() => setCookieChoice('declined')}
                className="rounded-full border border-white/30 hover:bg-white/10 px-3 py-1 text-xs font-medium text-[#F6F5F0] transition-colors"
              >
                Decline
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Centered Discount Modal Portal */}
      <DiscountModal open={discountOpen} onClose={() => setDiscountOpen(false)} />
    </div>
  );
}
