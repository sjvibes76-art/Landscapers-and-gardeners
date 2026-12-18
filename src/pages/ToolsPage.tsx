import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Calendar, Printer, Sprout } from 'lucide-react';
import { SEASONAL_CALENDAR, SITE_CONFIG, USDA_PLANTING_CALENDAR } from '../data/siteData';
import { Breadcrumbs, SectionHeader } from '../components/SharedUI';
import {
  calculateCostEstimate,
  calculateMulchVolume,
  formatCurrency,
  type EstimatorServiceId,
  type FinishLevel,
} from '../utils/calculators';

export function ToolsPage() {
  // Cost Estimator State
  const [estService, setEstService] = useState<EstimatorServiceId>('patio');
  const [estArea, setEstArea] = useState(400);
  const [estFinish, setEstFinish] = useState<FinishLevel>('enhanced');
  const estimate = calculateCostEstimate(estService, estArea, estFinish);

  // Mulch Calculator State
  const [lengthFt, setLengthFt] = useState(30);
  const [widthFt, setWidthFt] = useState(8);
  const [depthIn, setDepthIn] = useState(3);
  const [wastePct, setWastePct] = useState(10);
  const mulch = calculateMulchVolume(lengthFt, widthFt, depthIn, wastePct);

  // USDA Zone Planting Calendar
  const [zoneKey, setZoneKey] = useState('8-9');
  const activeZone = USDA_PLANTING_CALENDAR[zoneKey];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-16">
      <div>
        <Breadcrumbs items={[{ label: 'Planning Tools' }]} />
        <SectionHeader
          eyebrow="Free Homeowner Utilities"
          title="Landscaping Calculators & Seasonal Calendars"
          description="Estimate project ranges, calculate mulch or soil volume in cubic yards, and print our month-by-month lawn care guide."
        />
      </div>

      {/* Tool 1 & 2 Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 no-print">
        {/* Cost Estimator */}
        <section className="rounded-[18px] bg-white border border-[#3E2F23]/12 p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center gap-2 text-[#4C9A2A] font-medium text-sm">
            <Calculator className="w-4 h-4" />
            <span>Cost Estimator (USD)</span>
          </div>
          <h2 className="text-2xl font-semibold text-[#3E2F23]">Lawn &amp; Landscaping Cost Estimator</h2>

          <div className="space-y-4">
            <div>
              <label htmlFor="est-service" className="block text-sm font-medium text-[#3E2F23] mb-1">Service Type</label>
              <select
                id="est-service"
                value={estService}
                onChange={(e) => setEstService(e.target.value as EstimatorServiceId)}
                className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-3.5 py-2.5 text-sm"
              >
                <option value="mowing-season">Weekly Lawn Mowing (per visit)</option>
                <option value="sod">New Sod Installation</option>
                <option value="mulch-beds">Garden Bed Cleanup &amp; Mulch</option>
                <option value="patio">Paver / Natural Stone Patio</option>
                <option value="irrigation">Irrigation / Drip System</option>
                <option value="full-renovation">Full Backyard Design-Build</option>
              </select>
            </div>

            <div>
              <label htmlFor="est-area" className="flex items-center justify-between text-sm font-medium text-[#3E2F23] mb-1">
                <span>Project Size (sq ft)</span>
                <span className="tabular-nums font-semibold text-[#4C9A2A]">{estArea.toLocaleString('en-US')} sq ft</span>
              </label>
              <input
                id="est-area"
                type="number"
                min={50}
                max={50000}
                step={50}
                value={estArea}
                onChange={(e) => setEstArea(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-3.5 py-2.5 text-sm tabular-nums"
              />
            </div>

            <div>
              <span className="block text-sm font-medium text-[#3E2F23] mb-1.5">Finish &amp; Material Tier</span>
              <div className="grid grid-cols-3 gap-2">
                {(['standard', 'enhanced', 'premium'] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setEstFinish(tier)}
                    className={`rounded-[10px] py-2 text-xs font-semibold capitalize border transition-colors ${
                      estFinish === tier
                        ? 'bg-[#3E2F23] text-white border-[#3E2F23]'
                        : 'bg-[#F6F5F0] text-[#3E2F23] border-[#3E2F23]/15 hover:bg-[#E8EBE0]'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[14px] bg-[#E8EBE0] p-5 space-y-1">
            <p className="text-xs font-medium text-[#78726A]">{estimate.unitLabel}</p>
            <p className="font-display text-3xl font-bold text-[#3E2F23] tabular-nums">
              {formatCurrency(estimate.min)} – {formatCurrency(estimate.max)}
            </p>
            <p className="text-xs text-[#78726A] pt-1">{SITE_CONFIG.notices.pricing}</p>
          </div>

          <Link to="/quote" className="inline-flex rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-6 py-2.5 text-sm font-semibold text-white">
            Lock In an On-Site Quote
          </Link>
        </section>

        {/* Mulch & Soil Volume Calculator */}
        <section className="rounded-[18px] bg-white border border-[#3E2F23]/12 p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex items-center gap-2 text-[#4C9A2A] font-medium text-sm">
            <Sprout className="w-4 h-4" />
            <span>Volume Calculator</span>
          </div>
          <h2 className="text-2xl font-semibold text-[#3E2F23]">Mulch &amp; Soil Volume Calculator</h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="mc-length" className="block text-sm font-medium text-[#3E2F23] mb-1">Length (ft)</label>
              <input
                id="mc-length"
                type="number"
                min={0}
                value={lengthFt}
                onChange={(e) => setLengthFt(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-3.5 py-2.5 text-sm tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="mc-width" className="block text-sm font-medium text-[#3E2F23] mb-1">Width (ft)</label>
              <input
                id="mc-width"
                type="number"
                min={0}
                value={widthFt}
                onChange={(e) => setWidthFt(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-3.5 py-2.5 text-sm tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="mc-depth" className="block text-sm font-medium text-[#3E2F23] mb-1">Depth (inches)</label>
              <input
                id="mc-depth"
                type="number"
                min={0}
                step={0.5}
                value={depthIn}
                onChange={(e) => setDepthIn(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-3.5 py-2.5 text-sm tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="mc-waste" className="block text-sm font-medium text-[#3E2F23] mb-1">Buffer / Waste (%)</label>
              <input
                id="mc-waste"
                type="number"
                min={0}
                max={30}
                value={wastePct}
                onChange={(e) => setWastePct(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-[10px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-3.5 py-2.5 text-sm tabular-nums"
              />
            </div>
          </div>

          <div className="rounded-[14px] bg-[#DDEBF2]/55 p-5 grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-[#78726A]">Bulk Volume (incl. {wastePct}%)</p>
              <p className="font-display text-3xl font-bold text-[#3E2F23] tabular-nums">{mulch.cubicYardsWithWaste} yd³</p>
              <p className="text-xs text-[#78726A] tabular-nums">Exact: {mulch.cubicYards} yd³</p>
            </div>
            <div>
              <p className="text-xs text-[#78726A]">Standard 2 cu ft Bags</p>
              <p className="font-display text-3xl font-bold text-[#3E2F23] tabular-nums">{mulch.bagsTwoCuFt} bags</p>
              <p className="text-xs text-[#78726A] tabular-nums">Area: {mulch.areaSqFt} sq ft</p>
            </div>
          </div>
          <p className="text-xs text-[#78726A]">
            Tip: For flower beds, spread 2–3 inches of mulch. Keep mulch 3–4 inches away from tree trunks.
          </p>
        </section>
      </div>

      {/* Tool 3: Printable Seasonal Lawn Care Calendar */}
      <section className="rounded-[18px] bg-white border border-[#3E2F23]/12 p-6 sm:p-10 print-only-full">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-sm font-medium text-[#4C9A2A] flex items-center gap-1.5">
              <Calendar className="w-4 h-4" /> Printable Reference
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#3E2F23] mt-1">
              Seasonal Lawn Care Calendar
            </h2>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-2 rounded-full bg-[#3E2F23] hover:bg-[#2B2018] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <Printer className="w-4 h-4" /> Print Calendar
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SEASONAL_CALENDAR.map((m) => (
            <div key={m.month} className="rounded-[12px] bg-[#F6F5F0] border border-[#3E2F23]/10 p-4">
              <h3 className="font-semibold text-[#3E2F23] mb-2">{m.month}</h3>
              <ul className="space-y-1.5 text-xs text-[#2A2723]/85 leading-relaxed">
                {m.tasks.map((task) => (
                  <li key={task}>• {task}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Tool 4: Garden Planting Calendar by USDA Zone */}
      <section className="rounded-[18px] bg-[#E8EBE0] p-6 sm:p-10 no-print">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#3E2F23]">Garden Planting Calendar by USDA Zone</h2>
            <p className="text-sm text-[#78726A] mt-1">Select your US hardiness zone to plan seasonal planting.</p>
          </div>
          <select
            aria-label="Select USDA hardiness zone"
            value={zoneKey}
            onChange={(e) => setZoneKey(e.target.value)}
            className="rounded-[10px] border border-[#3E2F23]/20 bg-white px-4 py-2.5 text-sm font-medium"
          >
            {Object.entries(USDA_PLANTING_CALENDAR).map(([k, val]) => (
              <option key={k} value={k}>
                {val.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { season: 'Spring', text: activeZone.spring, bg: 'bg-[#F6F5F0]' },
            { season: 'Summer', text: activeZone.summer, bg: 'bg-[#F7E8B5]/55' },
            { season: 'Fall', text: activeZone.fall, bg: 'bg-[#F6F5F0]' },
            { season: 'Winter', text: activeZone.winter, bg: 'bg-[#DDEBF2]/70' },
          ].map((s) => (
            <div key={s.season} className={`rounded-[12px] ${s.bg} p-5 border border-[#3E2F23]/8`}>
              <h3 className="font-semibold text-[#3E2F23] mb-2">{s.season}</h3>
              <p className="text-sm text-[#2A2723]/85 leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
