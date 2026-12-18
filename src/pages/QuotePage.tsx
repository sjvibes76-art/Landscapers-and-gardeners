import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Upload, X } from 'lucide-react';
import { SERVICES, SITE_CONFIG } from '../data/siteData';
import { Breadcrumbs, SectionHeader } from '../components/SharedUI';
import { isValidEmail, isValidUsPhone, isValidZip } from '../utils/calculators';

const TOTAL_STEPS = 3;

export function QuotePage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // Step 1
  const [service, setService] = useState(SERVICES[0].title);
  const [propertyType, setPropertyType] = useState<'Residential' | 'Commercial' | 'HOA'>('Residential');
  const [size, setSize] = useState('5,000 – 10,000 sq ft');

  // Step 2
  const [address, setAddress] = useState('');
  const [zip, setZip] = useState('');
  const [details, setDetails] = useState('');
  const [budget, setBudget] = useState('$5,000 – $15,000');
  const [timeline, setTimeline] = useState('Within 1–2 months');

  // Step 3
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState('');
  const [estimateDate, setEstimateDate] = useState('');
  const [estimateWindow, setEstimateWindow] = useState('Morning (8 AM – 12 PM)');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (photoPreview) URL.revokeObjectURL(photoPreview);
    setPhotoPreview(URL.createObjectURL(file));
    setPhotoName(file.name);
  };

  const removePhoto = () => {
    if (photoPreview) URL.revokeObjectURL(photoPreview);
    setPhotoPreview(null);
    setPhotoName('');
  };

  const validateStep = (s: number): boolean => {
    const errs: Record<string, string> = {};
    if (s === 2) {
      if (!address.trim()) errs.address = 'Please enter your street address or cross streets.';
      if (!isValidZip(zip)) errs.zip = 'Enter a valid 5-digit US ZIP code.';
    }
    if (s === 3) {
      if (!fullName.trim()) errs.fullName = 'Please enter your full name.';
      if (!isValidEmail(email)) errs.email = 'Enter a valid email address.';
      if (!isValidUsPhone(phone)) errs.phone = 'Enter a valid 10-digit US phone number.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const goNext = () => {
    if (validateStep(step)) setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <Breadcrumbs items={[{ label: 'Get a Free Quote' }]} />
      <SectionHeader
        eyebrow="Free On-Site Estimate"
        title="Tell Us About Your Outdoor Project"
        description="Complete this quick 3-step request so our estimator can prepare accurately for your walkthrough."
      />

      {!submitted ? (
        <div className="rounded-[18px] bg-white border border-[#3E2F23]/12 p-6 sm:p-10 shadow-sm">
          {/* Progress Steps */}
          <div className="flex items-center justify-between gap-2 mb-8 pb-6 border-b border-[#3E2F23]/10">
            {[
              { n: 1, label: 'Project Scope' },
              { n: 2, label: 'Property Details' },
              { n: 3, label: 'Visit & Contact' },
            ].map((item) => (
              <div key={item.n} className="flex items-center gap-2">
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold tabular-nums ${
                    step >= item.n ? 'bg-[#4C9A2A] text-white' : 'bg-[#E8EBE0] text-[#78726A]'
                  }`}
                >
                  {item.n}
                </span>
                <span
                  className={`hidden sm:inline text-sm font-medium ${
                    step >= item.n ? 'text-[#3E2F23]' : 'text-[#78726A]'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <label htmlFor="qt-service" className="block text-sm font-medium text-[#3E2F23] mb-1.5">
                    Service Type
                  </label>
                  <select
                    id="qt-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-[12px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-4 py-3 text-sm focus:border-[#4C9A2A] focus:outline-none"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-sm font-medium text-[#3E2F23] mb-2">Property Type</span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Residential', 'Commercial', 'HOA'] as const).map((pt) => (
                      <button
                        key={pt}
                        type="button"
                        onClick={() => setPropertyType(pt)}
                        className={`rounded-[12px] py-3 text-sm font-semibold border transition-colors ${
                          propertyType === pt
                            ? 'bg-[#3E2F23] text-white border-[#3E2F23]'
                            : 'bg-[#F6F5F0] text-[#3E2F23] border-[#3E2F23]/15 hover:bg-[#E8EBE0]'
                        }`}
                      >
                        {pt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="qt-size" className="block text-sm font-medium text-[#3E2F23] mb-1.5">
                    Approximate Lawn or Project Size
                  </label>
                  <select
                    id="qt-size"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="w-full rounded-[12px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-4 py-3 text-sm focus:border-[#4C9A2A] focus:outline-none"
                  >
                    <option value="Under 2,500 sq ft">Under 2,500 sq ft</option>
                    <option value="2,500 – 5,000 sq ft">2,500 – 5,000 sq ft</option>
                    <option value="5,000 – 10,000 sq ft">5,000 – 10,000 sq ft</option>
                    <option value="10,000 – 20,000 sq ft">10,000 – 20,000 sq ft</option>
                    <option value="Over 20,000 sq ft">Over 20,000 sq ft</option>
                    <option value="Not sure yet">Not sure yet (measure during estimate)</option>
                  </select>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="qt-address" className="block text-sm font-medium text-[#3E2F23] mb-1.5">
                      Property Address
                    </label>
                    <input
                      id="qt-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="1420 Exposition Blvd"
                      className="w-full rounded-[12px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-4 py-3 text-sm focus:border-[#4C9A2A] focus:outline-none"
                    />
                    {errors.address && <p className="text-xs text-[#9A2A2A] mt-1">{errors.address}</p>}
                  </div>
                  <div>
                    <label htmlFor="qt-zip" className="block text-sm font-medium text-[#3E2F23] mb-1.5">
                      ZIP Code
                    </label>
                    <input
                      id="qt-zip"
                      type="text"
                      inputMode="numeric"
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      placeholder="78703"
                      className="w-full rounded-[12px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-4 py-3 text-sm tabular-nums focus:border-[#4C9A2A] focus:outline-none"
                    />
                    {errors.zip && <p className="text-xs text-[#9A2A2A] mt-1">{errors.zip}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="qt-details" className="block text-sm font-medium text-[#3E2F23] mb-1.5">
                    Project Details (optional)
                  </label>
                  <textarea
                    id="qt-details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Share drainage issues, desired patio size, sun/shade areas, or gate/pet notes..."
                    className="w-full rounded-[12px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-4 py-3 text-sm focus:border-[#4C9A2A] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="qt-budget" className="block text-sm font-medium text-[#3E2F23] mb-1.5">
                      Target Budget Range
                    </label>
                    <select
                      id="qt-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full rounded-[12px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-4 py-3 text-sm"
                    >
                      <option value="Under $1,000">Under $1,000</option>
                      <option value="$1,000 – $5,000">$1,000 – $5,000</option>
                      <option value="$5,000 – $15,000">$5,000 – $15,000</option>
                      <option value="$15,000 – $35,000">$15,000 – $35,000</option>
                      <option value="$35,000+">$35,000+</option>
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="qt-timeline" className="block text-sm font-medium text-[#3E2F23] mb-1.5">
                      Ideal Timeline
                    </label>
                    <select
                      id="qt-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="w-full rounded-[12px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-4 py-3 text-sm"
                    >
                      <option value="As soon as possible">As soon as possible</option>
                      <option value="Within 1–2 months">Within 1–2 months</option>
                      <option value="Next season">Next season</option>
                      <option value="Just planning / exploring">Just planning / exploring</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                {/* Photo Upload Preview */}
                <div>
                  <label htmlFor="qt-photo" className="block text-sm font-medium text-[#3E2F23] mb-1.5">
                    Yard Photo Preview (optional)
                  </label>
                  <div className="rounded-[12px] border border-dashed border-[#3E2F23]/30 bg-[#F6F5F0] p-4 flex flex-wrap items-center justify-between gap-4">
                    <label
                      htmlFor="qt-photo"
                      className="inline-flex items-center gap-2 rounded-full bg-white border border-[#3E2F23]/20 px-4 py-2 text-xs font-semibold text-[#3E2F23] hover:bg-[#E8EBE0] cursor-pointer"
                    >
                      <Upload className="w-4 h-4 text-[#4C9A2A]" />
                      <span>Select Photo</span>
                    </label>
                    <input
                      id="qt-photo"
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="sr-only"
                    />
                    <span className="text-xs text-[#78726A] flex-1 truncate">
                      {photoName || 'Upload a yard photo to preview locally (never uploaded to a server).'}
                    </span>
                  </div>
                  {photoPreview && (
                    <div className="mt-3 relative inline-block">
                      <img
                        src={photoPreview}
                        alt="Uploaded yard preview"
                        className="h-32 w-48 object-cover rounded-[10px] border border-[#3E2F23]/15"
                      />
                      <button
                        type="button"
                        onClick={removePhoto}
                        aria-label="Remove uploaded photo"
                        className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#3E2F23] text-white flex items-center justify-center shadow"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Preferred Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="qt-date" className="block text-sm font-medium text-[#3E2F23] mb-1.5">
                      Preferred Estimate Date (optional)
                    </label>
                    <input
                      id="qt-date"
                      type="date"
                      value={estimateDate}
                      onChange={(e) => setEstimateDate(e.target.value)}
                      className="w-full rounded-[12px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-4 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="qt-window" className="block text-sm font-medium text-[#3E2F23] mb-1.5">
                      Preferred Time Window
                    </label>
                    <select
                      id="qt-window"
                      value={estimateWindow}
                      onChange={(e) => setEstimateWindow(e.target.value)}
                      className="w-full rounded-[12px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-4 py-3 text-sm"
                    >
                      <option value="Morning (8 AM – 12 PM)">Morning (8 AM – 12 PM)</option>
                      <option value="Afternoon (12 PM – 4 PM)">Afternoon (12 PM – 4 PM)</option>
                      <option value="Late Afternoon (4 PM – 6 PM)">Late Afternoon (4 PM – 6 PM)</option>
                    </select>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="qt-name" className="block text-sm font-medium text-[#3E2F23] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="qt-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jordan Taylor"
                      className="w-full rounded-[12px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-4 py-3 text-sm"
                    />
                    {errors.fullName && <p className="text-xs text-[#9A2A2A] mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="qt-email" className="block text-sm font-medium text-[#3E2F23] mb-1.5">
                      Email *
                    </label>
                    <input
                      id="qt-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-[12px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-4 py-3 text-sm"
                    />
                    {errors.email && <p className="text-xs text-[#9A2A2A] mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="qt-phone" className="block text-sm font-medium text-[#3E2F23] mb-1.5">
                      Phone *
                    </label>
                    <input
                      id="qt-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(512) 555-0194"
                      className="w-full rounded-[12px] border border-[#3E2F23]/20 bg-[#F6F5F0] px-4 py-3 text-sm"
                    />
                    {errors.phone && <p className="text-xs text-[#9A2A2A] mt-1">{errors.phone}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* Required Privacy Notice */}
            <p className="text-xs text-[#78726A] pt-2 border-t border-[#3E2F23]/10">
              {SITE_CONFIG.notices.formPrivacy} {SITE_CONFIG.notices.pricing}
            </p>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between gap-4 pt-2">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#3E2F23]/20 hover:bg-[#E8EBE0] px-5 py-2.5 text-sm font-semibold text-[#3E2F23]"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              ) : (
                <span />
              )}

              {step < TOTAL_STEPS ? (
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#3E2F23] hover:bg-[#2B2018] px-6 py-3 text-sm font-semibold text-white"
                >
                  Next Step <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#4C9A2A] hover:bg-[#3C7D1F] px-7 py-3 text-sm font-semibold text-white"
                >
                  Submit Estimate Request
                </button>
              )}
            </div>
          </form>
        </div>
      ) : (
        <div className="rounded-[18px] bg-white border border-[#3E2F23]/12 p-8 sm:p-10 shadow-sm space-y-6" role="status">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-10 h-10 text-[#4C9A2A] shrink-0" />
            <div>
              <h2 className="text-2xl font-semibold text-[#3E2F23]">Estimate Request Summary Saved</h2>
              <p className="text-sm text-[#78726A]">
                Note: No email was sent because this website runs in client-side preview mode without a backend server.
              </p>
            </div>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-[14px] bg-[#E8EBE0] p-6 text-sm">
            <div><dt className="text-[#78726A]">Service</dt><dd className="font-semibold text-[#3E2F23]">{service}</dd></div>
            <div><dt className="text-[#78726A]">Property Type &amp; Size</dt><dd className="font-semibold text-[#3E2F23]">{propertyType} · {size}</dd></div>
            <div><dt className="text-[#78726A]">Location</dt><dd className="font-semibold text-[#3E2F23]">{address}, {zip}</dd></div>
            <div><dt className="text-[#78726A]">Budget &amp; Timeline</dt><dd className="font-semibold text-[#3E2F23]">{budget} · {timeline}</dd></div>
            <div><dt className="text-[#78726A]">Preferred Visit</dt><dd className="font-semibold text-[#3E2F23]">{estimateDate || 'Next available'} · {estimateWindow}</dd></div>
            <div><dt className="text-[#78726A]">Contact</dt><dd className="font-semibold text-[#3E2F23]">{fullName} · {phone} · {email}</dd></div>
            {details && (
              <div className="sm:col-span-2"><dt className="text-[#78726A]">Project Notes</dt><dd className="text-[#2A2723] mt-0.5">{details}</dd></div>
            )}
          </dl>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setStep(1);
              }}
              className="rounded-full bg-[#3E2F23] hover:bg-[#2B2018] px-6 py-2.5 text-sm font-semibold text-white"
            >
              Start Another Request
            </button>
            <Link to="/" className="rounded-full border border-[#3E2F23]/20 hover:bg-[#E8EBE0] px-6 py-2.5 text-sm font-semibold text-[#3E2F23]">
              Return Home
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
