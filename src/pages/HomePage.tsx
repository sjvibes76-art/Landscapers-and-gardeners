import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Droplets,
  Hammer,
  Leaf,
  MapPin,
  ShieldCheck,
  Sprout,
  Star,
} from 'lucide-react';
import {
  BLOG_POSTS,
  HERO_SLIDES,
  IMAGES,
  LAWN_PLANS,
  PROJECTS,
  REVIEW_BADGES,
  SEASONAL_SERVICES,
  SERVICE_AREAS,
  SERVICES,
  SITE_CONFIG,
  TESTIMONIALS,
} from '../data/siteData';
import { AnimatedCounter, BeforeAfterSlider, CurvedDivider, SafeImage, SectionHeader } from '../components/SharedUI';
import { formatCurrency, isValidUsPhone, isValidZip } from '../utils/calculators';

const TRUST_POINTS = [
  'Licensed & Insured',
  'Free On-Site Estimates',
  'Reliable Crews',
  'Satisfaction Guaranteed',
];

export function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [showAfterMap, setShowAfterMap] = useState<Record<string, boolean>>({});

  // Hero floating quote form
  const [qName, setQName] = useState('');
  const [qPhone, setQPhone] = useState('');
  const [qZip, setQZip] = useState('');
  const [qService, setQService] = useState(SERVICES[0].title);
  const [qPropType, setQPropType] = useState('Residential');
  const [qErrors, setQErrors] = useState<Record<string, string>>({});
  const [qSubmitted, setQSubmitted] = useState(false);

  // Auto-advance hero slideshow calmly
  useEffect(() => {
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  const handleQuickQuote = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!qName.trim()) errs.name = 'Please enter your name.';
    if (!isValidUsPhone(qPhone)) errs.phone = 'Enter a 10-digit US phone number.';
    if (!isValidZip(qZip)) errs.zip = 'Enter a 5-digit ZIP code.';
    setQErrors(errs);
    if (Object.keys(errs).length === 0) {
      setQSubmitted(true);
    }
  };

  const activeSlide = HERO_SLIDES[slideIdx];
  const visibleReview = TESTIMONIALS[reviewIdx];

  return (
    <div>
      {/* 1. FULL-SCREEN HERO SLIDESHOW + FLOATING QUOTE CARD */}
      <section className="relative min-h-[680px] lg:min-h-[760px] flex items-center overflow-hidden bg-[#2A2723]">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === slideIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            aria-hidden={idx !== slideIdx}
          >
            <SafeImage
              src={slide.image}
              alt={slide.alt}
              loading={idx === 0 ? 'eager' : 'lazy'}
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        {/* Contrast scrim */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#2B2018]/85 via-[#2B2018]/65 to-[#2B2018]/40"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 text-[#F6F5F0] space-y-6">
              <p className="inline-flex items-center gap-2 text-sm font-medium text-[#F7E8B5]">
                <Leaf className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{activeSlide.kicker}</span>
              </p>

              <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold tracking-tight text-white leading-[1.08] max-w-2xl">
                {activeSlide.headline}
              </h1>

              <p className="text-base sm:text-lg text-[#F6F5F0]/90 max-w-xl leading-relaxed">
                {activeSlide.subtext}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-6 py-3.5 text-sm font-semibold text-white transition-colors shadow-md"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors"
                >
                  <span>View Recent Projects</span>
                </Link>
              </div>

              {/* Trust Points Row */}
              <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-3 text-sm text-[#F6F5F0]/90">
                {TRUST_POINTS.map((point) => (
                  <li key={point} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#74C04E] shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Slide Controls */}
              <div className="flex items-center gap-2 pt-2">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`Show slide ${idx + 1}: ${s.kicker}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === slideIdx ? 'w-8 bg-[#74C04E]' : 'w-2.5 bg-white/45 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Floating Quote Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[18px] bg-[#F6F5F0] text-[#2A2723] p-6 sm:p-7 shadow-2xl border border-[#3E2F23]/10">
                {!qSubmitted ? (
                  <form onSubmit={handleQuickQuote} className="space-y-4" noValidate>
                    <div>
                      <h2 className="text-xl font-semibold text-[#3E2F23]">Request a Free On-Site Estimate</h2>
                      <p className="text-xs text-[#78726A] mt-1">
                        Clear written pricing within 24 business hours.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="sm:col-span-2">
                        <label htmlFor="hq-name" className="block text-xs font-medium text-[#3E2F23] mb-1">
                          Full Name
                        </label>
                        <input
                          id="hq-name"
                          type="text"
                          value={qName}
                          onChange={(e) => setQName(e.target.value)}
                          placeholder="Jordan Taylor"
                          className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#4C9A2A] focus:outline-none"
                        />
                        {qErrors.name && <p className="text-xs text-[#9A2A2A] mt-1">{qErrors.name}</p>}
                      </div>

                      <div>
                        <label htmlFor="hq-phone" className="block text-xs font-medium text-[#3E2F23] mb-1">
                          Phone Number
                        </label>
                        <input
                          id="hq-phone"
                          type="tel"
                          value={qPhone}
                          onChange={(e) => setQPhone(e.target.value)}
                          placeholder="(512) 555-0148"
                          className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#4C9A2A] focus:outline-none"
                        />
                        {qErrors.phone && <p className="text-xs text-[#9A2A2A] mt-1">{qErrors.phone}</p>}
                      </div>

                      <div>
                        <label htmlFor="hq-zip" className="block text-xs font-medium text-[#3E2F23] mb-1">
                          ZIP Code
                        </label>
                        <input
                          id="hq-zip"
                          type="text"
                          inputMode="numeric"
                          value={qZip}
                          onChange={(e) => setQZip(e.target.value)}
                          placeholder="78756"
                          className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-white px-3.5 py-2.5 text-sm tabular-nums focus:border-[#4C9A2A] focus:outline-none"
                        />
                        {qErrors.zip && <p className="text-xs text-[#9A2A2A] mt-1">{qErrors.zip}</p>}
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="hq-service" className="block text-xs font-medium text-[#3E2F23] mb-1">
                          Service Needed
                        </label>
                        <select
                          id="hq-service"
                          value={qService}
                          onChange={(e) => setQService(e.target.value)}
                          className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#4C9A2A] focus:outline-none"
                        >
                          {SERVICES.map((svc) => (
                            <option key={svc.slug} value={svc.title}>
                              {svc.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="hq-type" className="block text-xs font-medium text-[#3E2F23] mb-1">
                          Property Type
                        </label>
                        <select
                          id="hq-type"
                          value={qPropType}
                          onChange={(e) => setQPropType(e.target.value)}
                          className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#4C9A2A] focus:outline-none"
                        >
                          <option value="Residential">Residential</option>
                          <option value="Commercial">Commercial</option>
                          <option value="HOA / Community">HOA / Community</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] py-3 text-sm font-semibold text-white transition-colors"
                    >
                      Get My Free Quote
                    </button>
                    <p className="text-[11px] text-[#78726A] leading-snug">
                      {SITE_CONFIG.notices.formPrivacy}
                    </p>
                  </form>
                ) : (
                  <div className="text-center py-4 space-y-3" role="status">
                    <CheckCircle2 className="w-11 h-11 text-[#4C9A2A] mx-auto" />
                    <h2 className="text-xl font-semibold text-[#3E2F23]">Estimate Request Saved</h2>
                    <p className="text-sm text-[#78726A] leading-relaxed">
                      Thanks, <strong className="text-[#3E2F23]">{qName}</strong>! We captured your request for{' '}
                      <strong className="text-[#3E2F23]">{qService}</strong> ({qPropType}, ZIP {qZip}).
                    </p>
                    <p className="text-xs text-[#78726A]">
                      No email was sent because this site runs without a backend mail server.
                    </p>
                    <div className="flex flex-col gap-2 pt-2">
                      <Link
                        to="/quote"
                        className="rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-5 py-2.5 text-sm font-semibold text-white"
                      >
                        Add Project Details &amp; Photos
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setQSubmitted(false);
                          setQName('');
                          setQPhone('');
                          setQZip('');
                        }}
                        className="text-xs text-[#78726A] hover:text-[#3E2F23] underline"
                      >
                        Submit another request
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WELCOME SECTION WITH LEAD DESIGNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[14px] aspect-[4/3] shadow-sm bg-[#E8EBE0]">
              <SafeImage
                src={IMAGES.designCrew}
                alt="Lead landscape designer Nora Halstead reviewing garden blueprints beside a stone bed"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-[#4C9A2A]">
              <Sprout className="w-4 h-4" />
              <span>Welcome to {SITE_CONFIG.businessName}</span>
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#3E2F23] leading-tight">
              Thoughtful Landscape Craft Built for Central Texas Homes
            </h2>
            <p className="text-base text-[#2A2723] leading-relaxed">
              Since {SITE_CONFIG.foundedYear}, our team of designers, licensed irrigators, and stone masons has helped over 1,400 homeowners and HOAs across {SITE_CONFIG.cityState} turn uneven, thirsty yards into lush, usable outdoor living spaces.
            </p>
            <p className="text-sm text-[#78726A] leading-relaxed">
              Whether you need crisp weekly mowing, drought-smart native planting beds, or a complete paver patio and outdoor kitchen, we handle permits, 811 utility locating, installation, and ongoing care under one roof.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#3E2F23] hover:bg-[#2B2018] px-6 py-3 text-sm font-semibold text-[#F6F5F0] transition-colors"
              >
                <span>Meet Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <span className="text-sm text-[#78726A]">
                {SITE_CONFIG.licenseLabel} · {SITE_CONFIG.licenseNumber}
              </span>
            </div>
          </div>
        </div>
      </section>

      <CurvedDivider fill="#E8EBE0" />

      {/* 3. SERVICES OVERVIEW GRID */}
      <section className="bg-[#E8EBE0] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <SectionHeader
              eyebrow="Full-Service Capabilities"
              title="Complete Care From Weekly Mowing to Stone Patios"
              description="Explore every service with typical timelines, what's included, and transparent starting USD estimates."
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3E2F23] hover:text-[#4C9A2A] shrink-0 md:mb-12"
            >
              <span>View all services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className="group flex flex-col justify-between rounded-[14px] bg-[#F6F5F0] p-5 border border-[#3E2F23]/8 shadow-sm hover:shadow-md transition-all"
              >
                <div>
                  <p className="text-xs text-[#78726A] mb-2">{svc.category}</p>
                  <h3 className="text-base font-semibold text-[#3E2F23] group-hover:text-[#4C9A2A] transition-colors leading-snug">
                    {svc.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs text-[#78726A] leading-relaxed">
                    {svc.summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#3E2F23]/8 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#3E2F23] tabular-nums">{svc.startingPrice}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#4C9A2A] group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CurvedDivider fill="#F6F5F0" bg="#E8EBE0" />

      {/* 4. SEASONAL SERVICES STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            eyebrow="Year-Round Protection"
            title="Seasonal Services Tailored to Each Quarter"
            description="Keep beds clean, roots insulated, and walkways safe through heat waves, leaf drop, and winter freezes."
          />
          <Link
            to="/quote"
            className="inline-flex items-center justify-center rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-6 py-3 text-sm font-semibold text-white shrink-0 md:mb-12 transition-colors"
          >
            Book Seasonal Service
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SEASONAL_SERVICES.map((item, idx) => (
            <Link
              key={item.season}
              to={`/services/${item.serviceSlug}`}
              className={`rounded-[14px] p-6 border border-[#3E2F23]/10 transition-colors hover:border-[#4C9A2A] ${
                idx === 0 ? 'bg-[#DDEBF2]/55' : idx === 1 ? 'bg-[#F7E8B5]/45' : idx === 2 ? 'bg-[#E8EBE0]' : 'bg-white'
              }`}
            >
              <p className="text-xs font-medium text-[#78726A] flex items-center gap-1.5 mb-2">
                <Calendar className="w-3.5 h-3.5 text-[#3E2F23]" />
                <span>{item.months}</span>
              </p>
              <h3 className="text-lg font-semibold text-[#3E2F23]">{item.season}</h3>
              <p className="mt-2 text-sm text-[#2A2723]/85 leading-relaxed">{item.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. FEATURED PROJECTS WITH BEFORE/AFTER TOGGLE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <SectionHeader
            eyebrow="Featured Transformations"
            title="Real Yards Before & After Our Crews Arrived"
            description="Toggle between original conditions and finished builds or open any case study for materials and budget ranges."
          />
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3E2F23] hover:text-[#4C9A2A] shrink-0 md:mb-12"
          >
            <span>Explore full portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Highlighted Interactive Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[18px] bg-[#E8EBE0] p-6 sm:p-8 mb-10">
          <div className="lg:col-span-7">
            <BeforeAfterSlider
              beforeSrc={PROJECTS[0].beforeImage}
              afterSrc={PROJECTS[0].afterImage}
              beforeAlt="Backyard before renovation showing dry grass and cracked concrete slab"
              afterAlt="Renovated backyard with paver patio, fire pit, seating wall, and lush green sod"
            />
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-medium text-[#78726A]">
              Featured Case Study · {PROJECTS[0].location} · {PROJECTS[0].timeline}
            </p>
            <h3 className="text-2xl sm:text-3xl font-semibold text-[#3E2F23]">
              {PROJECTS[0].title}
            </h3>
            <p className="text-sm text-[#2A2723]/85 leading-relaxed">{PROJECTS[0].summary}</p>
            <p className="text-sm font-semibold text-[#3E2F23] tabular-nums">
              Typical range: {PROJECTS[0].budgetRange}
            </p>
            <Link
              to={`/projects/${PROJECTS[0].slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#3E2F23] hover:bg-[#2B2018] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <span>Read Full Case Study</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Secondary Project Cards with Before/After Toggle Button */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROJECTS.slice(1, 4).map((proj) => {
            const showingBefore = !!showAfterMap[proj.id];
            return (
              <div
                key={proj.id}
                className="group flex flex-col rounded-[14px] bg-white border border-[#3E2F23]/10 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#E8EBE0]">
                  <SafeImage
                    src={showingBefore ? proj.beforeImage : proj.afterImage}
                    alt={showingBefore ? `${proj.title} before renovation` : proj.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowAfterMap((prev) => ({ ...prev, [proj.id]: !prev[proj.id] }))
                    }
                    className="absolute bottom-3 right-3 rounded-full bg-[#3E2F23]/85 hover:bg-[#2B2018] text-white px-3 py-1.5 text-xs font-medium backdrop-blur-sm transition-colors"
                  >
                    {showingBefore ? 'Show After' : 'Show Before'}
                  </button>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <p className="text-xs text-[#78726A]">
                      {proj.category} · {proj.location}
                    </p>
                    <h3 className="text-lg font-semibold text-[#3E2F23] mt-1">{proj.title}</h3>
                    <p className="text-sm text-[#78726A] mt-1.5 leading-relaxed">{proj.summary}</p>
                  </div>
                  <Link
                    to={`/projects/${proj.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4C9A2A] hover:underline"
                  >
                    <span>See case study</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CurvedDivider fill="#E8EBE0" />

      {/* 6. HOW IT WORKS (4 STEPS) */}
      <section className="bg-[#E8EBE0] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Process"
            title="Four Clear Steps From Idea to Outdoor Living"
            align="center"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', icon: Compass, title: 'Free Estimate', desc: 'We walk your yard, measure square footage, check drainage, and listen to how you use the space.' },
              { step: '02', icon: Leaf, title: 'Design & Proposal', desc: 'Review scaled plans, plant palettes, stone samples, and itemized fixed-scope USD pricing.' },
              { step: '03', icon: Hammer, title: 'Installation', desc: 'We coordinate 811 locates, protect adjacent turf, build cleanly, and sweep up daily.' },
              { step: '04', icon: Droplets, title: 'Ongoing Care', desc: 'Keep your investment thriving with scheduled lawn care, irrigation tune-ups, and pruning.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="rounded-[14px] bg-[#F6F5F0] p-6 border border-[#3E2F23]/8">
                  <div className="flex items-center justify-between mb-4">
                    <Icon className="w-6 h-6 text-[#4C9A2A]" strokeWidth={1.7} />
                    <span className="font-display text-sm font-semibold text-[#78726A] tabular-nums">
                      Step {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#3E2F23]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#78726A] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CurvedDivider fill="#F6F5F0" bg="#E8EBE0" />

      {/* 7. LAWN CARE PLANS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <SectionHeader
          eyebrow="Recurring Lawn Care"
          title="Predictable Monthly Plans With Zero Lock-In"
          description="Starting monthly rates for lawns under 5,000 sq ft on a weekly route. Customize size and frequency on our plans page."
          align="center"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LAWN_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col rounded-[14px] p-6 sm:p-7 border transition-shadow ${
                plan.recommended
                  ? 'bg-[#3E2F23] text-[#F6F5F0] border-[#3E2F23] shadow-lg'
                  : 'bg-white text-[#2A2723] border-[#3E2F23]/12 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className={`text-xl font-semibold ${plan.recommended ? 'text-white' : 'text-[#3E2F23]'}`}>
                  {plan.name}
                </h3>
                {plan.recommended && (
                  <span className="text-xs font-semibold text-[#F7E8B5]">Most Popular</span>
                )}
              </div>
              <p className={`text-sm ${plan.recommended ? 'text-[#F6F5F0]/80' : 'text-[#78726A]'}`}>
                {plan.subtitle}
              </p>
              <div className="my-5 pb-5 border-b border-current/12">
                <span className={`font-display text-3xl font-bold tabular-nums ${plan.recommended ? 'text-white' : 'text-[#3E2F23]'}`}>
                  {formatCurrency(plan.baseMonthlyUnder5k)}
                </span>
                <span className={`text-sm ml-1.5 ${plan.recommended ? 'text-[#F6F5F0]/75' : 'text-[#78726A]'}`}>
                  / month starting*
                </span>
              </div>
              <ul className="space-y-2.5 text-sm flex-1 mb-6">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check className={`w-4 h-4 shrink-0 mt-0.5 ${plan.recommended ? 'text-[#74C04E]' : 'text-[#4C9A2A]'}`} />
                    <span className={plan.recommended ? 'text-[#F6F5F0]/90' : 'text-[#2A2723]'}>{feat}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/plans"
                className="inline-flex items-center justify-center rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] py-3 text-sm font-semibold text-white transition-colors"
              >
                Customize My Price
              </Link>
            </div>
          ))}
        </div>
        <p className="text-xs text-[#78726A] text-center mt-5">
          *{SITE_CONFIG.notices.pricing}
        </p>
      </section>

      {/* 8. WHY CHOOSE US + ANIMATED COUNTERS */}
      <section className="bg-[#3E2F23] text-[#F6F5F0] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="inline-flex items-center gap-2 text-sm font-medium text-[#F7E8B5]">
                <ShieldCheck className="w-4 h-4" />
                <span>Why Homeowners Choose Us</span>
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold text-white leading-tight">
                Experienced Local Crews Who Treat Your Yard Like Their Own
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#F6F5F0]/85 pt-2">
                {[
                  'Licensed & insured Texas crews',
                  'Eco-friendly organic soil practices',
                  'Clear itemized written pricing',
                  'Reliable on-time route scheduling',
                  'Spotless job-site cleanup daily',
                  'Warrantied plants & hardscapes',
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#74C04E] shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-5">
              {SITE_CONFIG.stats.map((st) => (
                <div key={st.label} className="rounded-[14px] bg-white/8 border border-white/12 p-6">
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#F7E8B5]">
                    <AnimatedCounter target={st.value} suffix={st.suffix} />
                  </p>
                  <p className="text-sm text-[#F6F5F0]/80 mt-1">{st.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS SLIDER & REVIEW BADGES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <SectionHeader
            eyebrow="Trusted by Neighbors"
            title="Verified 5-Star Reviews Across Central Texas"
          />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setReviewIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-[#3E2F23]/20 hover:bg-[#E8EBE0] flex items-center justify-center text-[#3E2F23]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setReviewIdx((i) => (i + 1) % TESTIMONIALS.length)}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-[#3E2F23]/20 hover:bg-[#E8EBE0] flex items-center justify-center text-[#3E2F23]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="rounded-[18px] bg-[#E8EBE0] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-1" aria-label={`${visibleReview.rating} out of 5 stars`}>
              {Array.from({ length: visibleReview.rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#4C9A2A] text-[#4C9A2A]" />
              ))}
              <span className="ml-2 text-xs font-medium text-[#78726A]">{visibleReview.source}</span>
            </div>
            <blockquote className="text-xl sm:text-2xl font-display font-medium text-[#3E2F23] leading-snug">
              &ldquo;{visibleReview.quote}&rdquo;
            </blockquote>
            <p className="text-sm text-[#78726A]">
              <strong className="text-[#3E2F23]">{visibleReview.name}</strong> · {visibleReview.location} · {visibleReview.project}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-[14px] overflow-hidden bg-white">
              <SafeImage src={visibleReview.image} alt={visibleReview.project} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Badges Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {REVIEW_BADGES.map((b) => (
            <Link
              key={b.platform}
              to="/reviews"
              className="rounded-[12px] bg-white border border-[#3E2F23]/10 px-4 py-3.5 text-center hover:border-[#4C9A2A] transition-colors"
            >
              <p className="font-semibold text-[#3E2F23] text-sm">{b.platform}</p>
              <p className="text-xs text-[#4C9A2A] font-medium tabular-nums mt-0.5">{b.rating} · {b.count}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 10. SERVICE AREAS + INSTAGRAM GRID */}
      <section className="bg-[#E8EBE0] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeader
              eyebrow="Local Service Areas"
              title={`Proudly Serving ${SITE_CONFIG.cityState} & Surrounding Communities`}
            />
            <div className="grid grid-cols-2 gap-3">
              {SERVICE_AREAS.map((area) => (
                <Link
                  key={area.city}
                  to="/service-areas"
                  className="flex items-center gap-2 rounded-[10px] bg-[#F6F5F0] px-4 py-3 text-sm font-medium text-[#3E2F23] hover:text-[#4C9A2A] border border-[#3E2F23]/8 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#4C9A2A] shrink-0" />
                  <span>{area.city}, {area.state}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-end justify-between gap-4">
              <h3 className="text-xl font-semibold text-[#3E2F23]">Fresh From the Field</h3>
              <a
                href={SITE_CONFIG.socialLinks[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-[#4C9A2A] hover:underline"
              >
                @alderandstonelandscapes
              </a>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[IMAGES.heroLawn, IMAGES.heroPatio, IMAGES.heroWalkway, IMAGES.afterYard, IMAGES.designCrew, IMAGES.heroPatio].map(
                (src, idx) => (
                  <Link
                    key={idx}
                    to="/projects"
                    className="aspect-square rounded-[12px] overflow-hidden bg-white group"
                  >
                    <SafeImage
                      src={src}
                      alt={`Recent landscaping project gallery tile ${idx + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </Link>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 11. LATEST BLOG POSTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <SectionHeader
            eyebrow="Garden Tips & Guides"
            title="Latest From Our Horticulturists"
          />
          <Link to="/blog" className="text-sm font-semibold text-[#3E2F23] hover:text-[#4C9A2A] md:mb-12 inline-flex items-center gap-1.5">
            <span>Browse all articles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group rounded-[14px] bg-white border border-[#3E2F23]/10 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#E8EBE0]">
                <SafeImage
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-5 space-y-2">
                <p className="text-xs text-[#78726A]">
                  {post.category} · {post.date} · {post.readTime}
                </p>
                <h3 className="text-lg font-semibold text-[#3E2F23] group-hover:text-[#4C9A2A] transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-[#78726A] leading-relaxed">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 12. FINAL CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-[20px] bg-[#3E2F23] text-[#F6F5F0] px-6 py-14 sm:px-12 text-center space-y-5 relative overflow-hidden">
          <h2 className="text-3xl md:text-4xl font-semibold text-white max-w-2xl mx-auto">
            Let&apos;s Build the Yard You Imagine
          </h2>
          <p className="text-base text-[#F6F5F0]/85 max-w-xl mx-auto">
            Schedule a free on-site walkthrough with our local design and maintenance team. Honest advice, clear pricing, zero obligation.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/quote"
              className="rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-7 py-3.5 text-sm font-semibold text-white transition-colors"
            >
              Get a Free Quote
            </Link>
            <a
              href={SITE_CONFIG.phoneHref}
              className="rounded-full border border-white/30 hover:bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-colors tabular-nums"
            >
              Call {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
