import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Leaf, MoveHorizontal } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  fallbackLabel,
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E8EBE0] via-[#DDEBF2] to-[#E8EBE0] text-[#3E2F23] p-6 text-center ${containerClassName || className}`}
        role="img"
        aria-label={alt}
      >
        <Leaf className="w-8 h-8 text-[#4C9A2A] mb-2" strokeWidth={1.6} />
        <span className="text-sm font-medium">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function CurvedDivider({
  fill = '#E8EBE0',
  bg = 'transparent',
  flip = false,
}: {
  fill?: string;
  bg?: string;
  flip?: boolean;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${flip ? 'rotate-180' : ''}`}
      style={{ backgroundColor: bg }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="block w-full h-6 md:h-10">
        <path d="M0,48 L0,20 Q360,0 720,24 T1440,18 L1440,48 Z" fill={fill} />
      </svg>
    </div>
  );
}

export interface Crumb {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#78726A]">
        <li>
          <Link to="/" className="hover:text-[#3E2F23] underline-offset-4 hover:underline transition-colors">
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            <ChevronRight className="w-3.5 h-3.5 text-[#78726A]/70 shrink-0" aria-hidden="true" />
            {item.to ? (
              <Link to={item.to} className="hover:text-[#3E2F23] underline-offset-4 hover:underline transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-[#3E2F23] font-medium" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={align === 'center' ? 'text-center max-w-3xl mx-auto mb-10 md:mb-12' : 'max-w-3xl mb-10 md:mb-12'}>
      {eyebrow && (
        <p className="inline-flex items-center gap-2 text-sm font-medium text-[#4C9A2A] mb-2">
          <Leaf className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>
      )}
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-[#3E2F23] leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base md:text-[17px] text-[#78726A] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt,
  afterAlt,
  label = 'Drag to compare before and after',
}: {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  label?: string;
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className="space-y-2">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-[#E8EBE0] select-none shadow-sm">
        <SafeImage src={afterSrc} alt={afterAlt} className="absolute inset-0 w-full h-full object-cover" />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <SafeImage src={beforeSrc} alt={beforeAlt} className="absolute inset-0 w-full h-full object-cover" />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#3E2F23]/85 px-3 py-1 text-xs font-medium text-[#F6F5F0] backdrop-blur-sm">
          Before
        </span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#4C9A2A]/90 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
          After
        </span>

        {/* Divider Line & Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-md"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-[#3E2F23] shadow-lg flex items-center justify-center border border-[#3E2F23]/10">
            <MoveHorizontal className="w-4 h-4" />
          </span>
        </div>

        {/* Accessible Range Slider */}
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={label}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
      <p className="text-xs text-[#78726A] text-center">{label}</p>
    </div>
  );
}

export function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [value, setValue] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const duration = 900;
          const tick = (now: number) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {value.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}
