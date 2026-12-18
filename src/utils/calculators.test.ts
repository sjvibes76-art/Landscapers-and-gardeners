import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCostEstimate,
  calculateMulchVolume,
  calculatePlanPrice,
  filterPlants,
  isValidEmail,
  isValidUsPhone,
  isValidZip,
} from './calculators';

test('calculateCostEstimate computes ordered min/max ranges and respects minimum', () => {
  const patio = calculateCostEstimate('patio', 400, 'enhanced');
  assert.ok(patio.min > 0);
  assert.ok(patio.max > patio.min);
  assert.equal(patio.midpoint, Math.round((patio.min + patio.max) / 2));

  const tinySod = calculateCostEstimate('sod', 10, 'standard');
  assert.ok(tinySod.min >= 800);
});

test('calculateMulchVolume converts length, width, and depth inches to cubic yards and bags', () => {
  // 27 ft x 12 ft at 3 inches deep = 324 sq ft * 0.25 ft = 81 cu ft = 3.0 cu yd
  const res = calculateMulchVolume(27, 12, 3, 10);
  assert.equal(res.areaSqFt, 324);
  assert.equal(res.cubicFeet, 81);
  assert.equal(res.cubicYards, 3);
  assert.equal(res.cubicYardsWithWaste, 3.3);
  assert.equal(res.bagsTwoCuFt, 45);
});

test('calculatePlanPrice scales with lawn size and billing frequency', () => {
  const smallWeekly = calculatePlanPrice(210, 'under5k', 'Weekly', true);
  const largeWeekly = calculatePlanPrice(210, 'over20k', 'Weekly', true);
  const smallBiWeekly = calculatePlanPrice(210, 'under5k', 'Bi-Weekly', true);
  assert.equal(smallWeekly, 210);
  assert.ok(largeWeekly > smallWeekly * 2);
  assert.ok(smallBiWeekly < smallWeekly);
});

test('filterPlants narrows by text query, type, sun, water, and USDA zone', () => {
  const sample = [
    { commonName: 'Texas Sage', botanicalName: 'Leucophyllum', type: 'Shrubs', sun: 'Full Sun', water: 'Low', zoneMin: 8, zoneMax: 11, bloomNote: 'Purple' },
    { commonName: 'Cast Iron Plant', botanicalName: 'Aspidistra', type: 'Perennials', sun: 'Full Shade', water: 'Low', zoneMin: 7, zoneMax: 11, bloomNote: 'Green' },
  ];
  assert.equal(filterPlants(sample, { query: 'sage', type: 'All', sun: 'All', water: 'All', zone: 'All' }).length, 1);
  assert.equal(filterPlants(sample, { query: '', type: 'All', sun: 'Full Shade', water: 'All', zone: '8' }).length, 1);
  assert.equal(filterPlants(sample, { query: '', type: 'All', sun: 'All', water: 'All', zone: '5' }).length, 0);
});

test('US form validators handle phone, email, and ZIP codes properly', () => {
  assert.equal(isValidEmail('homeowner@example.com'), true);
  assert.equal(isValidEmail('bad-email'), false);
  assert.equal(isValidUsPhone('(512) 555-0194'), true);
  assert.equal(isValidUsPhone('1-512-555-0194'), true);
  assert.equal(isValidUsPhone('555-12'), false);
  assert.equal(isValidZip('78756'), true);
  assert.equal(isValidZip('78756-1234'), true);
  assert.equal(isValidZip('7875'), false);
});
