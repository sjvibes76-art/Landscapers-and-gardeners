/**
 * Pure calculation and validation helpers decoupled from UI components.
 * Tested directly with node:test in calculators.test.ts.
 */

export type EstimatorServiceId =
  | 'mowing-season'
  | 'sod'
  | 'mulch-beds'
  | 'patio'
  | 'irrigation'
  | 'full-renovation';

export type FinishLevel = 'standard' | 'enhanced' | 'premium';

export interface CostEstimateResult {
  min: number;
  max: number;
  midpoint: number;
  unitLabel: string;
}

const SERVICE_RATES: Record<EstimatorServiceId, { basePerSqFt: number; minimum: number; unitLabel: string }> = {
  'mowing-season': { basePerSqFt: 0.015, minimum: 55, unitLabel: 'Estimated per visit' },
  sod: { basePerSqFt: 2.5, minimum: 950, unitLabel: 'Estimated installed total' },
  'mulch-beds': { basePerSqFt: 1.35, minimum: 320, unitLabel: 'Estimated cleanup & mulch' },
  patio: { basePerSqFt: 24, minimum: 4200, unitLabel: 'Estimated installed total' },
  irrigation: { basePerSqFt: 1.2, minimum: 1400, unitLabel: 'Estimated system total' },
  'full-renovation': { basePerSqFt: 14, minimum: 12000, unitLabel: 'Estimated design-build range' },
};

const FINISH_MULTIPLIERS: Record<FinishLevel, number> = {
  standard: 1.0,
  enhanced: 1.25,
  premium: 1.55,
};

export function calculateCostEstimate(
  service: EstimatorServiceId,
  areaSqFt: number,
  finish: FinishLevel,
): CostEstimateResult {
  const safeArea = Math.max(0, Number.isFinite(areaSqFt) ? areaSqFt : 0);
  const spec = SERVICE_RATES[service];
  const multiplier = FINISH_MULTIPLIERS[finish];
  const raw = Math.max(spec.minimum, safeArea * spec.basePerSqFt * multiplier);
  const min = Math.round((raw * 0.88) / 5) * 5;
  const max = Math.round((raw * 1.15) / 5) * 5;
  const midpoint = Math.round((min + max) / 2);
  return { min, max, midpoint, unitLabel: spec.unitLabel };
}

export interface MulchVolumeResult {
  areaSqFt: number;
  cubicFeet: number;
  cubicYards: number;
  cubicYardsWithWaste: number;
  bagsTwoCuFt: number;
}

export function calculateMulchVolume(
  lengthFt: number,
  widthFt: number,
  depthInches: number,
  wastePercent = 10,
): MulchVolumeResult {
  const l = Math.max(0, Number.isFinite(lengthFt) ? lengthFt : 0);
  const w = Math.max(0, Number.isFinite(widthFt) ? widthFt : 0);
  const d = Math.max(0, Number.isFinite(depthInches) ? depthInches : 0);
  const areaSqFt = l * w;
  const cubicFeet = areaSqFt * (d / 12);
  const cubicYards = cubicFeet / 27;
  const wasteFactor = 1 + Math.max(0, wastePercent) / 100;
  const cubicYardsWithWaste = cubicYards * wasteFactor;
  const bagsTwoCuFt = Math.ceil((cubicFeet * wasteFactor) / 2);

  return {
    areaSqFt: Math.round(areaSqFt * 10) / 10,
    cubicFeet: Math.round(cubicFeet * 10) / 10,
    cubicYards: Math.round(cubicYards * 100) / 100,
    cubicYardsWithWaste: Math.round(cubicYardsWithWaste * 100) / 100,
    bagsTwoCuFt,
  };
}

export type LawnSizeTier = 'under5k' | '5kto10k' | '10kto20k' | 'over20k';

export function calculatePlanPrice(
  baseUnder5k: number,
  sizeTier: LawnSizeTier,
  frequency: 'Weekly' | 'Bi-Weekly' | 'Monthly',
  isMonthlyView: boolean,
): number {
  const sizeMultipliers: Record<LawnSizeTier, number> = {
    under5k: 1,
    '5kto10k': 1.38,
    '10kto20k': 1.85,
    over20k: 2.45,
  };
  const freqMultipliers: Record<'Weekly' | 'Bi-Weekly' | 'Monthly', number> = {
    Weekly: 1,
    'Bi-Weekly': isMonthlyView ? 0.62 : 1.18,
    Monthly: isMonthlyView ? 0.42 : 1.45,
  };
  return Math.round((baseUnder5k * sizeMultipliers[sizeTier] * freqMultipliers[frequency]) / 5) * 5;
}

export interface PlantFilterInput {
  query: string;
  type: string;
  sun: string;
  water: string;
  zone: string;
}

export interface FilterablePlant {
  commonName: string;
  botanicalName: string;
  type: string;
  sun: string;
  water: string;
  zoneMin: number;
  zoneMax: number;
  bloomNote: string;
}

export function filterPlants<T extends FilterablePlant>(plants: T[], filters: PlantFilterInput): T[] {
  const q = filters.query.trim().toLowerCase();
  const numericZone = filters.zone === 'All' ? null : Number(filters.zone);

  return plants.filter((plant) => {
    if (filters.type !== 'All' && plant.type !== filters.type) return false;
    if (filters.sun !== 'All' && plant.sun !== filters.sun) return false;
    if (filters.water !== 'All' && plant.water !== filters.water) return false;
    if (numericZone !== null && (numericZone < plant.zoneMin || numericZone > plant.zoneMax)) {
      return false;
    }
    if (q) {
      const hay = `${plant.commonName} ${plant.botanicalName} ${plant.type} ${plant.bloomNote}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function isValidUsPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 || (digits.length === 11 && digits.startsWith('1'));
}

export function isValidZip(zip: string): boolean {
  return /^\d{5}(-\d{4})?$/.test(zip.trim());
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
