import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Layers, Sparkles } from 'lucide-react';
import {
  DESIGN_PACKAGES,
  DESIGN_STYLES,
  HARDSCAPE_FEATURES,
  HARDSCAPE_MATERIALS,
  IMAGES,
  LAWN_PLANS,
  PROJECTS,
  SITE_CONFIG,
} from '../data/siteData';
import { Breadcrumbs, SafeImage, SectionHeader } from '../components/SharedUI';
import { calculatePlanPrice, formatCurrency, type LawnSizeTier } from '../utils/calculators';

export function LawnPlansPage() {
  const [sizeTier, setSizeTier] = useState<LawnSizeTier>('under5k');
  const [frequency, setFrequency] = useState<'Weekly' | 'Bi-Weekly' | 'Monthly'>('Weekly');
  const [billing, setBilling] = useState<'monthly' | 'visit'>('monthly');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <Breadcrumbs items={[{ label: 'Lawn Care Plans' }]} />
      <SectionHeader
        eyebrow="Predictable Recurring Care"
        title="Lawn Care Plans Built Around Your Yard Size"
        description="Adjust lawn size, visit frequency, and billing view to preview starting USD pricing."
      />

      {/* Interactive Configurator Bar */}
      <div className="rounded-[16px] bg-[#E8EBE0] p-5 sm:p-6 mb-10 grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <label htmlFor="plan-size" className="block text-xs font-semibold text-[#3E2F23] mb-1.5">
            Approximate Lawn Size
          </label>
          <select
            id="plan-size"
            value={sizeTier}
            onChange={(e) => setSizeTier(e.target.value as LawnSizeTier)}
            className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-white px-3.5 py-2.5 text-sm"
          >
            <option value="under5k">Under 5,000 sq ft</option>
            <option value="5kto10k">5,000 – 10,000 sq ft</option>
            <option value="10kto20k">10,000 – 20,000 sq ft</option>
            <option value="over20k">Over 20,000 sq ft</option>
          </select>
        </div>

        <div>
          <span className="block text-xs font-semibold text-[#3E2F23] mb-1.5">Visit Frequency</span>
          <div className="grid grid-cols-3 gap-1 bg-white rounded-[10px] p-1 border border-[#3E2F23]/15">
            {(['Weekly', 'Bi-Weekly', 'Monthly'] as const).map((freq) => (
              <button
                key={freq}
                type="button"
                onClick={() => setFrequency(freq)}
                className={`rounded-[7px] py-2 text-xs font-semibold transition-colors ${
                  frequency === freq ? 'bg-[#3E2F23] text-white' : 'text-[#3E2F23] hover:bg-[#F6F5F0]'
                }`}
              >
                {freq}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="block text-xs font-semibold text-[#3E2F23] mb-1.5">Price Display</span>
          <div className="grid grid-cols-2 gap-1 bg-white rounded-[10px] p-1 border border-[#3E2F23]/15">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`rounded-[7px] py-2 text-xs font-semibold transition-colors ${
                billing === 'monthly' ? 'bg-[#4C9A2A] text-white' : 'text-[#3E2F23] hover:bg-[#F6F5F0]'
              }`}
            >
              Per Month
            </button>
            <button
              type="button"
              onClick={() => setBilling('visit')}
              className={`rounded-[7px] py-2 text-xs font-semibold transition-colors ${
                billing === 'visit' ? 'bg-[#4C9A2A] text-white' : 'text-[#3E2F23] hover:bg-[#F6F5F0]'
              }`}
            >
              Per Visit
            </button>
          </div>
        </div>
      </div>

      {/* 3 Plan Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {LAWN_PLANS.map((plan) => {
          const isMonthly = billing === 'monthly';
          const price = calculatePlanPrice(
            isMonthly ? plan.baseMonthlyUnder5k : plan.basePerVisitUnder5k,
            sizeTier,
            frequency,
            isMonthly,
          );
          return (
            <div
              key={plan.id}
              className={`flex flex-col rounded-[16px] p-7 border ${
                plan.recommended
                  ? 'bg-[#3E2F23] text-[#F6F5F0] border-[#3E2F23] shadow-lg'
                  : 'bg-white text-[#2A2723] border-[#3E2F23]/12 shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <h2 className={`text-2xl font-semibold ${plan.recommended ? 'text-white' : 'text-[#3E2F23]'}`}>
                  {plan.name}
                </h2>
                {plan.recommended && <span className="text-xs font-semibold text-[#F7E8B5]">Popular</span>}
              </div>
              <p className={`mt-2 text-sm ${plan.recommended ? 'text-[#F6F5F0]/80' : 'text-[#78726A]'}`}>
                {plan.subtitle}
              </p>

              <div className="my-6 pb-6 border-b border-current/15">
                <span className={`font-display text-4xl font-bold tabular-nums ${plan.recommended ? 'text-white' : 'text-[#3E2F23]'}`}>
                  {formatCurrency(price)}
                </span>
                <span className={`ml-2 text-sm ${plan.recommended ? 'text-[#F6F5F0]/75' : 'text-[#78726A]'}`}>
                  {isMonthly ? '/ month' : '/ visit'} · {frequency}
                </span>
              </div>

              <ul className="space-y-3 text-sm flex-1 mb-7">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check className={`w-4 h-4 shrink-0 mt-0.5 ${plan.recommended ? 'text-[#74C04E]' : 'text-[#4C9A2A]'}`} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/quote"
                className="inline-flex items-center justify-center rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] py-3.5 text-sm font-semibold text-white transition-colors"
              >
                Get My Price
              </Link>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-[#78726A] mt-8 leading-relaxed">
        {SITE_CONFIG.notices.pricing} {SITE_CONFIG.notices.weatherWarranty}
      </p>
    </div>
  );
}

export function DesignPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-16">
      <div>
        <Breadcrumbs items={[{ label: 'Landscape Design' }]} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-medium text-[#4C9A2A]">Design-Build Studio</p>
            <h1 className="text-3xl md:text-5xl font-bold text-[#3E2F23] leading-tight">
              Landscape Design &amp; Installation
            </h1>
            <p className="text-base text-[#2A2723]/85 leading-relaxed">
              See your patio layout, shade trees, lighting moods, and plant combinations before construction begins. Every plan pairs beauty with practical drainage, soil prep, and Texas watering efficiency.
            </p>
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-6 py-3 text-sm font-semibold text-white">
              Book Design Consultation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-[16px] overflow-hidden shadow-md bg-[#E8EBE0]">
              <SafeImage src={IMAGES.designCrew} alt="Landscape designer reviewing 2D garden plan with homeowner" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Design Packages */}
      <section>
        <SectionHeader eyebrow="Design Packages" title="Choose the Right Level of Planning" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DESIGN_PACKAGES.map((pkg) => (
            <div key={pkg.name} className="rounded-[16px] bg-white border border-[#3E2F23]/10 p-7 flex flex-col">
              <p className="text-xs text-[#78726A]">{pkg.timeline}</p>
              <h2 className="text-2xl font-semibold text-[#3E2F23] mt-1">{pkg.name}</h2>
              <p className="font-display text-2xl font-bold text-[#4C9A2A] mt-2 tabular-nums">{pkg.price}</p>
              <p className="text-sm text-[#78726A] mt-2 leading-relaxed">{pkg.bestFor}</p>
              <ul className="mt-5 pt-5 border-t border-[#3E2F23]/10 space-y-2.5 text-sm flex-1">
                {pkg.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#4C9A2A] shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
              <Link to="/quote" className="mt-6 rounded-full bg-[#3E2F23] hover:bg-[#2B2018] py-2.5 text-center text-sm font-semibold text-white">
                Start {pkg.name}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 3D Visualization Callout */}
      <section className="rounded-[18px] bg-[#E8EBE0] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-3">
          <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4C9A2A]">
            <Sparkles className="w-4 h-4" />
            <span>3D Rendering Previews</span>
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#3E2F23]">Walk Through Your Yard Before Day One</h2>
          <p className="text-sm text-[#2A2723]/85 leading-relaxed">
            Our Full Design and Design + Build packages include daytime and twilight 3D views so you can verify sightlines from your kitchen window, furniture spacing around fire pits, and warm LED tree uplighting.
          </p>
        </div>
        <div className="lg:col-span-6 grid grid-cols-2 gap-3">
          <div className="aspect-[4/3] rounded-[12px] overflow-hidden"><SafeImage src={IMAGES.heroLawn} alt="Daytime garden layout perspective" className="w-full h-full object-cover" /></div>
          <div className="aspect-[4/3] rounded-[12px] overflow-hidden"><SafeImage src={IMAGES.heroPatio} alt="Dusk patio and pergola lighting perspective" className="w-full h-full object-cover" /></div>
        </div>
      </section>

      {/* Design Style Guide */}
      <section>
        <SectionHeader
          eyebrow="Style Guide"
          title="Six Signature Landscape Aesthetics"
          description="Pick your favorite look or blend natural stone structure with soft native plantings."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DESIGN_STYLES.map((st) => (
            <div key={st.name} className="rounded-[14px] bg-white border border-[#3E2F23]/10 p-6">
              <h3 className="text-lg font-semibold text-[#3E2F23]">{st.name}</h3>
              <p className="text-sm text-[#78726A] mt-2 leading-relaxed">{st.description}</p>
              <p className="text-xs font-medium text-[#3E2F23] mt-4 pt-3 border-t border-[#3E2F23]/10">
                {st.materials}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function HardscapingPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-16">
      <div>
        <Breadcrumbs items={[{ label: 'Hardscaping & Outdoor Living' }]} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-medium text-[#4C9A2A]">Custom Stone &amp; Carpentry</p>
            <h1 className="text-3xl md:text-5xl font-bold text-[#3E2F23] leading-tight">
              Hardscaping &amp; Outdoor Living
            </h1>
            <p className="text-base text-[#2A2723]/85 leading-relaxed">
              Engineered paver patios, natural limestone retaining walls, cedar pergolas, fire pits, outdoor kitchens, and warm brass lighting built to endure Texas heat and storms.
            </p>
            <Link to="/quote" className="inline-flex items-center gap-2 rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-6 py-3 text-sm font-semibold text-white">
              Request Hardscape Estimate <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-[16px] overflow-hidden shadow-md">
              <SafeImage src={IMAGES.heroPatio} alt="Outdoor kitchen, cedar pergola, fire pit, and travertine patio at dusk" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <section>
        <SectionHeader eyebrow="What We Build" title="Architectural Outdoor Elements" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {HARDSCAPE_FEATURES.map((f) => (
            <div key={f.title} className="rounded-[14px] bg-white border border-[#3E2F23]/10 p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-lg font-semibold text-[#3E2F23]">{f.title}</h2>
                <p className="text-sm text-[#78726A] mt-2 leading-relaxed">{f.detail}</p>
              </div>
              <p className="text-sm font-semibold text-[#4C9A2A] mt-4 pt-3 border-t border-[#3E2F23]/8 tabular-nums">{f.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Materials Comparison */}
      <section className="rounded-[18px] bg-[#E8EBE0] p-6 sm:p-10">
        <div className="flex items-center gap-2 text-[#4C9A2A] text-sm font-medium mb-2">
          <Layers className="w-4 h-4" />
          <span>Material Options</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#3E2F23] mb-6">Compare Surfaces &amp; Finishes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {HARDSCAPE_MATERIALS.map((mat) => (
            <div key={mat.name} className="rounded-[14px] bg-[#F6F5F0] p-5 border border-[#3E2F23]/8">
              <h3 className="font-semibold text-[#3E2F23] text-base">{mat.name}</h3>
              <p className="text-xs text-[#2A2723]/80 mt-2 leading-relaxed">{mat.pros}</p>
              <p className="text-xs text-[#78726A] mt-3 pt-2 border-t border-[#3E2F23]/10">
                Best for: {mat.bestFor}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Galleries */}
      <section>
        <h2 className="text-2xl font-semibold text-[#3E2F23] mb-5">Recent Hardscape Case Studies</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROJECTS.slice(0, 3).map((p) => (
            <Link key={p.id} to={`/projects/${p.slug}`} className="group rounded-[14px] bg-white border border-[#3E2F23]/10 overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden"><SafeImage src={p.afterImage} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" /></div>
              <div className="p-5">
                <h3 className="font-semibold text-[#3E2F23] group-hover:text-[#4C9A2A]">{p.title}</h3>
                <p className="text-xs text-[#78726A] mt-1 tabular-nums">{p.budgetRange}</p>
              </div>
            </Link>
          ))}
        </div>
        <p className="text-xs text-[#78726A] mt-6">{SITE_CONFIG.notices.call811} {SITE_CONFIG.notices.pricing}</p>
      </section>
    </div>
  );
}
