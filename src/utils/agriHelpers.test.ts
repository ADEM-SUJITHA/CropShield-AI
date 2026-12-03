import { describe, expect, it } from 'vitest';
import { SCHEMES } from '../data/staticData';
import {
  filterEligibleSchemes,
  getNPKAdvice,
  getWeatherDetails,
} from './agriHelpers';

describe('agriHelpers - NPK Fertilizer Calculator', () => {
  it('should calculate NPK advice correctly for Paddy (Kharif)', () => {
    const advice = getNPKAdvice('paddy', 5, 'kharif');
    // Paddy: Urea = 2.4 * acres, DAP = 1.0 * acres, MOP = 0.8 * acres
    expect(advice.urea).toBe(12);
    expect(advice.dap).toBe(5);
    expect(advice.mop).toBe(4);
  });

  it('should apply 5% discount to Urea during Dalva (Rabi) season', () => {
    const adviceKharif = getNPKAdvice('paddy', 10, 'kharif');
    const adviceRabi = getNPKAdvice('paddy', 10, 'rabi');

    expect(adviceKharif.urea).toBe(24);
    // 24 * 0.95 = 22.8
    expect(adviceRabi.urea).toBe(22.8);
  });

  it('should calculate NPK advice correctly for Cotton (Kharif)', () => {
    const advice = getNPKAdvice('cotton', 3, 'kharif');
    // Cotton: Urea = 3.2 * acres = 9.6, DAP = 1.3 * acres = 3.9, MOP = 1.2 * acres = 3.6
    expect(advice.urea).toBe(9.6);
    expect(advice.dap).toBe(3.9);
    expect(advice.mop).toBe(3.6);
  });

  it('should calculate NPK advice correctly for Chilli (Kharif)', () => {
    const advice = getNPKAdvice('chilli', 2, 'kharif');
    // Chilli: Urea = 6.4 * 2 = 12.8, DAP = 2.6 * 2 = 5.2, MOP = 2.4 * 2 = 4.8
    expect(advice.urea).toBe(12.8);
    expect(advice.dap).toBe(5.2);
    expect(advice.mop).toBe(4.8);
  });

  it('should calculate NPK advice correctly for Maize (Kharif)', () => {
    const advice = getNPKAdvice('maize', 4, 'kharif');
    // Maize: Urea = 4.2 * 4 = 16.8, DAP = 1.7 * 4 = 6.8, MOP = 1.1 * 4 = 4.4
    expect(advice.urea).toBe(16.8);
    expect(advice.dap).toBe(6.8);
    expect(advice.mop).toBe(4.4);
  });
});

describe('agriHelpers - Weather Engine', () => {
  it('should generate weather details deterministically for a district', () => {
    const details1 = getWeatherDetails('Guntur', 'en');
    const details2 = getWeatherDetails('Guntur', 'en');
    const details3 = getWeatherDetails('Kurnool', 'en');

    expect(details1).toEqual(details2);
    expect(details1.temp).not.toBe(details3.temp);
  });

  it('should localize days in the forecast', () => {
    const detailsEn = getWeatherDetails('Guntur', 'en');
    const detailsTe = getWeatherDetails('Guntur', 'te');
    const detailsUr = getWeatherDetails('Guntur', 'ur');

    expect(detailsEn.forecast[0].day).toBe('Today');
    expect(detailsTe.forecast[0].day).toBe('నేడు');
    expect(detailsUr.forecast[0].day).toBe('آج');
  });

  it('should generate valid advisory and condition strings', () => {
    const details = getWeatherDetails('Guntur', 'en');

    expect(typeof details.conditionEn).toBe('string');
    expect(typeof details.advisoryEn).toBe('string');
    expect(details.temp).toBeGreaterThanOrEqual(28);
    expect(details.temp).toBeLessThanOrEqual(41);
  });
});

describe('agriHelpers - Scheme Eligibility Filter', () => {
  it('should return no schemes for non-AP residents', () => {
    const eligible = filterEligibleSchemes(SCHEMES, {
      isResident: false,
      isLandowner: true,
      isSmallFarmer: true,
      hasCropLoan: true,
      needsInsurance: true,
    });
    expect(eligible).toHaveLength(0);
  });

  it('should require needsInsurance for Dr. YSR Free Crop Insurance', () => {
    const withoutInsurance = filterEligibleSchemes(SCHEMES, {
      isResident: true,
      isLandowner: true,
      isSmallFarmer: true,
      hasCropLoan: false,
      needsInsurance: false,
    });
    const withInsurance = filterEligibleSchemes(SCHEMES, {
      isResident: true,
      isLandowner: true,
      isSmallFarmer: true,
      hasCropLoan: false,
      needsInsurance: true,
    });

    expect(withoutInsurance.some((s) => s.id === 'free_crop_insurance')).toBe(
      false
    );
    expect(withInsurance.some((s) => s.id === 'free_crop_insurance')).toBe(
      true
    );
  });

  it('should match Sunna Vaddi only when farmer has active crop loans', () => {
    const noLoan = filterEligibleSchemes(SCHEMES, {
      isResident: true,
      isLandowner: true,
      isSmallFarmer: false,
      hasCropLoan: false,
      needsInsurance: false,
    });
    const withLoan = filterEligibleSchemes(SCHEMES, {
      isResident: true,
      isLandowner: true,
      isSmallFarmer: false,
      hasCropLoan: true,
      needsInsurance: false,
    });

    expect(noLoan.some((s) => s.id === 'sunna_vaddi')).toBe(false);
    expect(withLoan.some((s) => s.id === 'sunna_vaddi')).toBe(true);
  });
});
