import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Building2,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {
  CAREERS,
  IMAGES,
  LEGAL_SECTIONS,
  REVIEW_BADGES,
  SERVICE_AREAS,
  SITE_CONFIG,
  TEAM_MEMBERS,
  TESTIMONIALS,
} from '../data/siteData';
import { Breadcrumbs, SafeImage, SectionHeader } from '../components/SharedUI';
import { isValidEmail, isValidUsPhone } from '../utils/calculators';

export function CommercialPage() {
  const [org, setOrg] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [units, setUnits] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [err, setErr] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!org.trim() || !contact.trim() || !isValidEmail(email)) {
      setErr('Please enter your community/company name, contact name, and valid email.');
      return;
    }
    setErr('');
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-14">
      <div>
        <Breadcrumbs items={[{ label: 'Commercial & HOA' }]} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4C9A2A]">
              <Building2 className="w-4 h-4" /> Property Management Partners
            </p>
            <h1 className="text-3xl md:text-5xl font-bold text-[#3E2F23] leading-tight">
              Commercial Grounds &amp; HOA Maintenance
            </h1>
            <p className="text-base text-[#2A2723]/85 leading-relaxed">
              Dependable multi-property landscaping for HOAs, apartment communities, office parks, and retail centers—complete with monthly photo inspection logs, irrigation audits, and winter ice-response contracts.
            </p>
            <ul className="space-y-2 text-sm text-[#2A2723]">
              <li>• Dedicated account manager &amp; single monthly billing</li>
              <li>• Water-saving drip retrofits &amp; city drought compliance</li>
              <li>• Fully insured ({SITE_CONFIG.licenseNumber}) with certificate of insurance ready</li>
            </ul>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-[16px] overflow-hidden shadow-md">
              <SafeImage src={IMAGES.heroLawn} alt="Manicured commercial and HOA common lawn grounds" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      <section className="rounded-[18px] bg-white border border-[#3E2F23]/12 p-6 sm:p-10 max-w-3xl">
        <h2 className="text-2xl font-semibold text-[#3E2F23] mb-2">Request a Custom Commercial / HOA Proposal</h2>
        <p className="text-sm text-[#78726A] mb-6">Tell us about your property and our operations lead will prepare a site walk.</p>
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="cm-org" className="block text-sm font-medium text-[#3E2F23] mb-1">Company / HOA Name</label>
                <input id="cm-org" value={org} onChange={(e) => setOrg(e.target.value)} className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-3.5 py-2.5 text-sm" />
              </div>
              <div>
                <label htmlFor="cm-contact" className="block text-sm font-medium text-[#3E2F23] mb-1">Your Name</label>
                <input id="cm-contact" value={contact} onChange={(e) => setContact(e.target.value)} className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-3.5 py-2.5 text-sm" />
              </div>
              <div>
                <label htmlFor="cm-email" className="block text-sm font-medium text-[#3E2F23] mb-1">Work Email</label>
                <input id="cm-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-3.5 py-2.5 text-sm" />
              </div>
              <div>
                <label htmlFor="cm-units" className="block text-sm font-medium text-[#3E2F23] mb-1">Acres / Units (approx.)</label>
                <input id="cm-units" value={units} onChange={(e) => setUnits(e.target.value)} placeholder="e.g. 120 homes, 4 acres" className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-3.5 py-2.5 text-sm" />
              </div>
            </div>
            {err && <p className="text-xs text-[#9A2A2A]">{err}</p>}
            <p className="text-xs text-[#78726A]">{SITE_CONFIG.notices.formPrivacy}</p>
            <button type="submit" className="rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-6 py-3 text-sm font-semibold text-white">
              Request Commercial Quote
            </button>
          </form>
        ) : (
          <div className="rounded-[12px] bg-[#E8EBE0] p-5 flex items-start gap-3" role="status">
            <CheckCircle2 className="w-6 h-6 text-[#4C9A2A] shrink-0" />
            <div>
              <p className="font-semibold text-[#3E2F23]">Proposal Request Recorded for {org}</p>
              <p className="text-xs text-[#78726A] mt-1">Contact: {contact} ({email}). No email was sent in this demo preview.</p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-16">
      <div>
        <Breadcrumbs items={[{ label: 'About Us' }]} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-medium text-[#4C9A2A]">Founded {SITE_CONFIG.foundedYear}</p>
            <h1 className="text-3xl md:text-5xl font-bold text-[#3E2F23] leading-tight">
              Our Story, Craft &amp; Local Roots
            </h1>
            <p className="text-base text-[#2A2723]/85 leading-relaxed">
              {SITE_CONFIG.businessName} began with one pickup truck, two mowers, and a simple promise: show up when we say we will, build gardens that respect local water resources, and leave every driveway cleaner than we found it.
            </p>
            <p className="text-sm text-[#78726A] leading-relaxed">
              Today our full-time crew includes landscape designers, ICPI-certified hardscape masons, licensed Texas irrigators, and trained maintenance specialists caring for homes and communities across {SITE_CONFIG.serviceAreaSummary}.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-[16px] overflow-hidden shadow-md">
              <SafeImage src={IMAGES.designCrew} alt="Alder & Stone Landscapes team reviewing plans" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Team */}
      <section>
        <SectionHeader eyebrow="Leadership" title="Meet the Team Behind Every Yard" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TEAM_MEMBERS.map((m) => (
            <div key={m.name} className="rounded-[14px] bg-white border border-[#3E2F23]/10 p-6 space-y-2">
              <h3 className="text-lg font-semibold text-[#3E2F23]">{m.name}</h3>
              <p className="text-xs font-medium text-[#4C9A2A]">{m.role}</p>
              <p className="text-sm text-[#78726A] leading-relaxed pt-1">{m.bio}</p>
              <p className="text-xs text-[#3E2F23] font-medium pt-3 border-t border-[#3E2F23]/8">{m.credentials}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Licenses & Sustainability */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-[16px] bg-[#E8EBE0] p-7 space-y-3">
          <ShieldCheck className="w-7 h-7 text-[#4C9A2A]" />
          <h2 className="text-2xl font-semibold text-[#3E2F23]">Licenses &amp; Insurance</h2>
          <p className="text-sm text-[#2A2723]/85 leading-relaxed">
            {SITE_CONFIG.licenseLabel}. We carry full general liability coverage, commercial auto policies, and workers&apos; compensation protection for every crew member on your property.
          </p>
          <p className="text-xs font-medium text-[#3E2F23] tabular-nums">
            Contractor/Irrigator: {SITE_CONFIG.licenseNumber} · Applicator: {SITE_CONFIG.applicatorLicense}
          </p>
        </div>
        <div className="rounded-[16px] bg-[#DDEBF2]/55 p-7 space-y-3">
          <h2 className="text-2xl font-semibold text-[#3E2F23]">Sustainability &amp; Community</h2>
          <p className="text-sm text-[#2A2723]/85 leading-relaxed">
            We divert green waste into local compost yards, specify native pollinator plants, prioritize drip irrigation over overhead spray, and volunteer annual seasonal cleanups for Austin neighborhood parks.
          </p>
        </div>
      </section>
    </div>
  );
}

export function ServiceAreasPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <Breadcrumbs items={[{ label: 'Service Areas' }]} />
      <SectionHeader
        eyebrow="Where We Work"
        title={`Serving ${SITE_CONFIG.cityState} & Surrounding ZIP Codes`}
        description="Don't see your exact neighborhood listed? Reach out — we frequently schedule design-build projects across nearby counties."
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SERVICE_AREAS.map((area) => (
          <div key={area.city} className="rounded-[14px] bg-white border border-[#3E2F23]/10 p-6 flex flex-col justify-between space-y-3">
            <div>
              <p className="inline-flex items-center gap-1.5 text-lg font-semibold text-[#3E2F23]">
                <MapPin className="w-4 h-4 text-[#4C9A2A]" />
                <span>{area.city}, {area.state}</span>
              </p>
              <p className="text-xs text-[#78726A] tabular-nums mt-1">ZIP: {area.zips}</p>
              <p className="text-sm text-[#2A2723]/85 mt-3 leading-relaxed">{area.description}</p>
            </div>
            <Link to="/quote" className="text-sm font-semibold text-[#4C9A2A] hover:underline pt-2">
              Check availability →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReviewsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10">
      <div>
        <Breadcrumbs items={[{ label: 'Reviews' }]} />
        <SectionHeader
          eyebrow="Client Feedback"
          title="Trusted by Austin Homeowners & HOAs"
          description="Read feedback from real lawn maintenance, hardscaping, lighting, and irrigation clients."
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {REVIEW_BADGES.map((b) => (
          <div key={b.platform} className="rounded-[12px] bg-[#E8EBE0] p-4 text-center">
            <p className="font-semibold text-[#3E2F23]">{b.platform}</p>
            <p className="text-xs font-medium text-[#4C9A2A] tabular-nums mt-0.5">{b.rating} · {b.count}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t) => (
          <div key={t.name} className="rounded-[14px] bg-white border border-[#3E2F23]/10 overflow-hidden flex flex-col">
            <div className="aspect-[16/10] overflow-hidden bg-[#E8EBE0]">
              <SafeImage src={t.image} alt={`${t.project} for ${t.name}`} className="w-full h-full object-cover" />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-center gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#4C9A2A] text-[#4C9A2A]" />
                  ))}
                  <span className="ml-2 text-xs text-[#78726A]">{t.source}</span>
                </div>
                <p className="text-sm text-[#2A2723] leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              </div>
              <p className="text-xs text-[#78726A] pt-3 border-t border-[#3E2F23]/8">
                <strong className="text-[#3E2F23]">{t.name}</strong> · {t.location} · {t.project}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CareersPage() {
  const [role, setRole] = useState(CAREERS[0].title);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [done, setDone] = useState(false);
  const [err, setErr] = useState('');

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !isValidEmail(email) || !isValidUsPhone(phone)) {
      setErr('Please fill in your name, valid email, and 10-digit US phone number.');
      return;
    }
    setErr('');
    setDone(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-12">
      <div>
        <Breadcrumbs items={[{ label: 'Careers' }]} />
        <SectionHeader
          eyebrow="Join Our Crew"
          title="Build a Career Outdoors"
          description="Competitive hourly pay, reliable year-round hours, well-maintained commercial equipment, and paid training."
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          {CAREERS.map((job) => (
            <div key={job.title} className="rounded-[14px] bg-white border border-[#3E2F23]/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs text-[#78726A] flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-[#4C9A2A]" />
                  <span>{job.type} · {job.pay}</span>
                </p>
                <h2 className="text-lg font-semibold text-[#3E2F23]">{job.title}</h2>
                <p className="text-sm text-[#78726A]">{job.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => setRole(job.title)}
                className="rounded-full border border-[#3E2F23]/20 hover:bg-[#E8EBE0] px-4 py-2 text-xs font-semibold text-[#3E2F23] shrink-0"
              >
                Select Role
              </button>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[16px] bg-[#E8EBE0] p-6 sm:p-7 sticky top-24">
            <h2 className="text-xl font-semibold text-[#3E2F23] mb-4">Quick Application</h2>
            {!done ? (
              <form onSubmit={handleApply} className="space-y-3.5" noValidate>
                <div>
                  <label htmlFor="cr-role" className="block text-xs font-medium text-[#3E2F23] mb-1">Position</label>
                  <select id="cr-role" value={role} onChange={(e) => setRole(e.target.value)} className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-white px-3 py-2.5 text-sm">
                    {CAREERS.map((j) => <option key={j.title} value={j.title}>{j.title}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="cr-name" className="block text-xs font-medium text-[#3E2F23] mb-1">Full Name</label>
                  <input id="cr-name" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-white px-3 py-2.5 text-sm" />
                </div>
                <div>
                  <label htmlFor="cr-email" className="block text-xs font-medium text-[#3E2F23] mb-1">Email</label>
                  <input id="cr-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-white px-3 py-2.5 text-sm" />
                </div>
                <div>
                  <label htmlFor="cr-phone" className="block text-xs font-medium text-[#3E2F23] mb-1">Phone</label>
                  <input id="cr-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-white px-3 py-2.5 text-sm" />
                </div>
                <div>
                  <label htmlFor="cr-note" className="block text-xs font-medium text-[#3E2F23] mb-1">Brief Experience</label>
                  <textarea id="cr-note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-white px-3 py-2.5 text-sm" />
                </div>
                {err && <p className="text-xs text-[#9A2A2A]">{err}</p>}
                <p className="text-[11px] text-[#78726A]">{SITE_CONFIG.notices.formPrivacy}</p>
                <button type="submit" className="w-full rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] py-3 text-sm font-semibold text-white">
                  Submit Application
                </button>
              </form>
            ) : (
              <div className="space-y-2 py-4" role="status">
                <CheckCircle2 className="w-9 h-9 text-[#4C9A2A]" />
                <p className="font-semibold text-[#3E2F23]">Application saved for {role}</p>
                <p className="text-xs text-[#78726A]">Thank you, {name}. No email was sent in this demo preview.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !isValidEmail(email) || !message.trim()) {
      setErr('Please enter your name, valid email, and message.');
      return;
    }
    setErr('');
    setSent(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <Breadcrumbs items={[{ label: 'Contact' }]} />
      <SectionHeader
        eyebrow="Get in Touch"
        title="Talk With Our Local Landscaping Team"
        description={`Reach us Mon–Sat 7:00 AM – 6:00 PM at ${SITE_CONFIG.phoneDisplay} or send a note below.`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 rounded-[18px] bg-white border border-[#3E2F23]/12 p-6 sm:p-8">
          {!sent ? (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ct-name" className="block text-sm font-medium text-[#3E2F23] mb-1">Full Name</label>
                  <input id="ct-name" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-3.5 py-2.5 text-sm" />
                </div>
                <div>
                  <label htmlFor="ct-phone" className="block text-sm font-medium text-[#3E2F23] mb-1">Phone (optional)</label>
                  <input id="ct-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-3.5 py-2.5 text-sm" />
                </div>
              </div>
              <div>
                <label htmlFor="ct-email" className="block text-sm font-medium text-[#3E2F23] mb-1">Email</label>
                <input id="ct-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-3.5 py-2.5 text-sm" />
              </div>
              <div>
                <label htmlFor="ct-msg" className="block text-sm font-medium text-[#3E2F23] mb-1">How can we help?</label>
                <textarea id="ct-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-3.5 py-2.5 text-sm" />
              </div>
              {err && <p className="text-xs text-[#9A2A2A]">{err}</p>}
              <p className="text-xs text-[#78726A]">{SITE_CONFIG.notices.formPrivacy}</p>
              <button type="submit" className="rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-7 py-3 text-sm font-semibold text-white">
                Send Message
              </button>
            </form>
          ) : (
            <div className="space-y-3 py-6" role="status">
              <CheckCircle2 className="w-10 h-10 text-[#4C9A2A]" />
              <h2 className="text-2xl font-semibold text-[#3E2F23]">Message Saved for This Session</h2>
              <p className="text-sm text-[#78726A]">Thank you, {name}. No email was sent because this site has no backend server.</p>
              <button type="button" onClick={() => setSent(false)} className="text-sm font-semibold text-[#4C9A2A] underline">
                Send another message
              </button>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-[18px] bg-[#E8EBE0] p-6 space-y-4">
            <h2 className="text-xl font-semibold text-[#3E2F23]">Office &amp; Nursery Yard</h2>
            <p className="text-sm text-[#2A2723] flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#4C9A2A] shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.address}</span>
            </p>
            <p className="text-xs text-[#78726A]">{SITE_CONFIG.hours} · {SITE_CONFIG.sundayHours}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              <a href={SITE_CONFIG.phoneHref} className="inline-flex items-center gap-1.5 rounded-full bg-[#3E2F23] px-4 py-2 text-xs font-semibold text-white">
                <Phone className="w-3.5 h-3.5" /> Call
              </a>
              <a href={SITE_CONFIG.smsHref} className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#3E2F23]/20 px-4 py-2 text-xs font-semibold text-[#3E2F23]">
                <MessageSquare className="w-3.5 h-3.5 text-[#4C9A2A]" /> Text Us
              </a>
              <a href={SITE_CONFIG.emailHref} className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#3E2F23]/20 px-4 py-2 text-xs font-semibold text-[#3E2F23]">
                <Mail className="w-3.5 h-3.5 text-[#4C9A2A]" /> Email
              </a>
            </div>
          </div>

          <a
            href={SITE_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-[18px] bg-gradient-to-br from-[#DDEBF2] via-[#E8EBE0] to-[#F6F5F0] border border-[#3E2F23]/12 p-8 text-center space-y-2 hover:border-[#4C9A2A] transition-colors"
          >
            <MapPin className="w-8 h-8 text-[#4C9A2A] mx-auto" />
            <p className="font-semibold text-[#3E2F23]">Open Directions in Google Maps</p>
            <p className="text-xs text-[#78726A] inline-flex items-center gap-1">
              <span>{SITE_CONFIG.address}</span>
              <ExternalLink className="w-3 h-3" />
            </p>
          </a>
        </div>
      </div>
    </div>
  );
}

export function LegalPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-10">
      <div>
        <Breadcrumbs items={[{ label: 'Legal & Policies' }]} />
        <SectionHeader
          eyebrow="Policies & Disclosures"
          title="Legal, Warranty & Weather Policies"
          description="Clear terms for United States visitors including privacy rights, plant warranties, and weather rescheduling."
        />
        <nav aria-label="Jump to policy" className="flex flex-wrap gap-3 text-sm font-medium">
          <a href="#privacy" className="text-[#4C9A2A] hover:underline">Privacy Policy</a>
          <a href="#terms" className="text-[#4C9A2A] hover:underline">Terms of Service</a>
          <a href="#warranty" className="text-[#4C9A2A] hover:underline">Warranty Policy</a>
          <a href="#weather" className="text-[#4C9A2A] hover:underline">Weather Policy</a>
        </nav>
      </div>

      {Object.entries(LEGAL_SECTIONS).map(([id, sec]) => (
        <section key={id} id={id} className="scroll-mt-24 rounded-[16px] bg-white border border-[#3E2F23]/10 p-6 sm:p-8 space-y-3">
          <p className="text-xs text-[#78726A]">Last updated: {sec.updated}</p>
          <h2 className="text-2xl font-semibold text-[#3E2F23]">{sec.title}</h2>
          {sec.paragraphs.map((p) => (
            <p key={p} className="text-sm text-[#2A2723]/90 leading-relaxed">{p}</p>
          ))}
        </section>
      ))}
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-5">
      <p className="font-display text-6xl font-bold text-[#4C9A2A] tabular-nums">404</p>
      <h1 className="text-3xl font-semibold text-[#3E2F23]">Page Not Found</h1>
      <p className="text-base text-[#78726A]">
        Looks like this path wandered off the walkway. Head back to explore our services or reach our team directly.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link to="/" className="rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-6 py-3 text-sm font-semibold text-white">
          Return Home
        </Link>
        <Link to="/services" className="rounded-full border border-[#3E2F23]/20 hover:bg-[#E8EBE0] px-6 py-3 text-sm font-semibold text-[#3E2F23]">
          Services
        </Link>
        <Link to="/contact" className="rounded-full border border-[#3E2F23]/20 hover:bg-[#E8EBE0] px-6 py-3 text-sm font-semibold text-[#3E2F23]">
          Contact
        </Link>
      </div>
    </div>
  );
}
