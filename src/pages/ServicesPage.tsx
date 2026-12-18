import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Calendar, Check, Clock, DollarSign } from 'lucide-react';
import { SERVICES, SITE_CONFIG } from '../data/siteData';
import { Breadcrumbs, SafeImage, SectionHeader } from '../components/SharedUI';

const CATEGORIES = ['All', 'Maintenance', 'Design & Build', 'Hardscaping', 'Specialty'] as const;

export function ServicesPage() {
  const [category, setCategory] = useState<string>('All');
  const filtered = category === 'All' ? SERVICES : SERVICES.filter((s) => s.category === category);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <Breadcrumbs items={[{ label: 'Services' }]} />
      <SectionHeader
        eyebrow="What We Do"
        title="Full-Service Landscaping & Grounds Care"
        description="Every service includes clear communication, vetted local crews, and itemized USD starting estimates."
      />

      <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter services by category">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={category === cat}
            onClick={() => setCategory(cat)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              category === cat
                ? 'bg-[#3E2F23] text-[#F6F5F0]'
                : 'bg-white border border-[#3E2F23]/15 text-[#3E2F23] hover:bg-[#E8EBE0]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((svc) => (
          <Link
            key={svc.slug}
            to={`/services/${svc.slug}`}
            className="group flex flex-col rounded-[14px] bg-white border border-[#3E2F23]/10 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[#E8EBE0]">
              <SafeImage
                src={svc.image}
                alt={svc.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <p className="text-xs text-[#78726A]">{svc.category} · {svc.bestSeason}</p>
                <h2 className="text-xl font-semibold text-[#3E2F23] mt-1 group-hover:text-[#4C9A2A] transition-colors">
                  {svc.title}
                </h2>
                <p className="text-sm text-[#78726A] mt-2 leading-relaxed">{svc.summary}</p>
              </div>
              <div className="pt-4 border-t border-[#3E2F23]/10 flex items-center justify-between text-sm">
                <span className="font-semibold text-[#3E2F23] tabular-nums">{svc.startingPrice}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#4C9A2A]">
                  Details <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-10 text-xs text-[#78726A]">{SITE_CONFIG.notices.pricing} {SITE_CONFIG.notices.call811}</p>
    </div>
  );
}

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-3xl font-semibold text-[#3E2F23]">Service Not Found</h1>
        <p className="text-[#78726A]">We couldn&apos;t find that service page. Browse all available services below.</p>
        <Link to="/services" className="inline-flex rounded-full bg-[#4C9A2A] px-6 py-3 text-sm font-semibold text-white">
          View All Services
        </Link>
      </div>
    );
  }

  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <Breadcrumbs items={[{ label: 'Services', to: '/services' }, { label: service.shortTitle }]} />

      {/* Top Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-sm font-medium text-[#4C9A2A]">{service.category}</p>
          <h1 className="text-3xl md:text-5xl font-bold text-[#3E2F23] leading-tight">{service.title}</h1>
          <p className="text-base md:text-lg text-[#2A2723]/90 leading-relaxed">{service.description}</p>

          {/* In-page anchor navigation */}
          <nav aria-label="On this page" className="flex flex-wrap gap-3 pt-2 text-sm font-medium">
            <a href="#included" className="text-[#3E2F23] underline underline-offset-4 hover:text-[#4C9A2A]">What&apos;s Included</a>
            <a href="#process" className="text-[#3E2F23] underline underline-offset-4 hover:text-[#4C9A2A]">Process</a>
            <a href="#faqs" className="text-[#3E2F23] underline underline-offset-4 hover:text-[#4C9A2A]">FAQs</a>
          </nav>

          {/* Quick Facts */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="rounded-[12px] bg-[#E8EBE0] p-4">
              <p className="flex items-center gap-1.5 text-xs text-[#78726A]"><DollarSign className="w-3.5 h-3.5" /> Starting Estimate</p>
              <p className="font-semibold text-[#3E2F23] mt-1 tabular-nums">{service.startingPrice}</p>
            </div>
            <div className="rounded-[12px] bg-[#E8EBE0] p-4">
              <p className="flex items-center gap-1.5 text-xs text-[#78726A]"><Calendar className="w-3.5 h-3.5" /> Best Season</p>
              <p className="font-semibold text-[#3E2F23] mt-1 text-sm">{service.bestSeason}</p>
            </div>
            <div className="rounded-[12px] bg-[#E8EBE0] p-4">
              <p className="flex items-center gap-1.5 text-xs text-[#78726A]"><Clock className="w-3.5 h-3.5" /> Typical Timeline</p>
              <p className="font-semibold text-[#3E2F23] mt-1 text-sm">{service.timeline}</p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link to="/quote" className="rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-6 py-3 text-sm font-semibold text-white">
              Request Free Quote
            </Link>
            <Link to="/tools" className="rounded-full border border-[#3E2F23]/20 hover:bg-[#E8EBE0] px-6 py-3 text-sm font-semibold text-[#3E2F23]">
              Estimate Cost Online
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="aspect-[4/3] rounded-[16px] overflow-hidden bg-[#E8EBE0] shadow-md">
            <SafeImage src={service.image} alt={service.title} className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Included */}
      <section id="included" className="scroll-mt-24 rounded-[16px] bg-white border border-[#3E2F23]/10 p-6 sm:p-10 mb-10">
        <h2 className="text-2xl font-semibold text-[#3E2F23] mb-5">What&apos;s Included</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-sm text-[#2A2723]">
          {service.included.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-[#4C9A2A] shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Process */}
      <section id="process" className="scroll-mt-24 mb-10">
        <h2 className="text-2xl font-semibold text-[#3E2F23] mb-5">How We Deliver This Service</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {service.process.map((step, idx) => (
            <div key={step.step} className="rounded-[14px] bg-[#E8EBE0] p-6">
              <p className="text-xs font-semibold text-[#4C9A2A] mb-1 tabular-nums">Step 0{idx + 1}</p>
              <h3 className="text-lg font-semibold text-[#3E2F23]">{step.step}</h3>
              <p className="text-sm text-[#2A2723]/80 mt-2 leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="scroll-mt-24 rounded-[16px] bg-white border border-[#3E2F23]/10 p-6 sm:p-8 mb-12">
        <h2 className="text-2xl font-semibold text-[#3E2F23] mb-5">Common Questions</h2>
        <div className="space-y-4">
          {service.faqs.map((faq) => (
            <div key={faq.q} className="pb-4 border-b border-[#3E2F23]/10 last:border-b-0 last:pb-0">
              <h3 className="font-semibold text-[#3E2F23]">{faq.q}</h3>
              <p className="text-sm text-[#78726A] mt-1.5 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Services */}
      <section>
        <h2 className="text-xl font-semibold text-[#3E2F23] mb-4">Related Services</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {related.map((r) => (
            <Link key={r.slug} to={`/services/${r.slug}`} className="rounded-[12px] bg-[#E8EBE0] p-5 hover:bg-[#DDEBF2]/70 transition-colors">
              <h3 className="font-semibold text-[#3E2F23]">{r.shortTitle}</h3>
              <p className="text-xs text-[#78726A] mt-1 tabular-nums">{r.startingPrice}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
