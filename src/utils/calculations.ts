/**
 * Pure SIP calculation functions - no side effects
 * Continuous flow with error handling
 */

import type { SIPResult, GrowthRow } from './types';

/**
 * Validate calculation inputs
 */
export function validateInputs(
  monthly: number,
  annualRate: number,
  years: number,
  stepUpRate?: number
): { valid: boolean; error?: string } {
  if (monthly <= 0) return { valid: false, error: 'Monthly SIP must be positive' };
  if (annualRate < 0 || annualRate > 100) return { valid: false, error: 'Return rate must be 0-100%' };
  if (years <= 0 || years > 50) return { valid: false, error: 'Period must be 1-50 years' };
  if (stepUpRate !== undefined && (stepUpRate < 0 || stepUpRate > 100)) {
    return { valid: false, error: 'Step-up rate must be 0-100%' };
  }
  return { valid: true };
}

/**
 * Calculate standard SIP with formula: FV = P * [((1 + r)^n - 1) / r] * (1 + r)
 * @param monthly - Monthly investment amount
 * @param annualRate - Expected annual return rate (%)
 * @param years - Investment period in years
 * @returns SIP calculation result
 */
export function calculateSIP(
  monthly: number,
  annualRate: number,
  years: number
): SIPResult {
  const validation = validateInputs(monthly, annualRate, years);
  if (!validation.valid) return { total: 0, invested: 0, returns: 0 };

  const monthlyRate = annualRate / 12 / 100;
  const months = years * 12;
  const invested = monthly * months;

  // Handle zero return rate case
  if (monthlyRate === 0) {
    return { total: invested, invested, returns: 0 };
  }

  // FV = P * [((1 + r)^n - 1) / r] * (1 + r)
  const futureValue = monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
  const returns = futureValue - invested;

  return {
    total: Math.max(0, futureValue),
    invested: Math.max(0, invested),
    returns: Math.max(0, returns),
  };
}

/**
 * Calculate Step-up SIP where monthly investment increases by fixed % annually
 * Maintains continuous calculation flow with proper monthly compounding
 * @param monthly - Initial monthly investment
 * @param annualRate - Expected annual return rate (%)
 * @param years - Investment period in years
 * @param annualIncrease - Annual increase percentage for step-up
 * @returns SIP calculation result
 */
export function calculateStepUpSIP(
  monthly: number,
  annualRate: number,
  years: number,
  annualIncrease: number
): SIPResult {
  const validation = validateInputs(monthly, annualRate, years, annualIncrease);
  if (!validation.valid) return { total: 0, invested: 0, returns: 0 };

  let totalValue = 0;
  let totalInvested = 0;
  const monthlyRate = annualRate / 12 / 100;
  let currentMonthly = monthly;

  // Iterate month-by-month for accuracy
  for (let year = 0; year < years; year++) {
    for (let month = 0; month < 12; month++) {
      // Compound existing value and add new investment
      totalValue = (totalValue + currentMonthly) * (1 + monthlyRate);
      totalInvested += currentMonthly;
    }
    // Increase monthly amount at year boundary
    currentMonthly *= 1 + annualIncrease / 100;
  }

  const returns = totalValue - totalInvested;

  return {
    total: Math.max(0, totalValue),
    invested: Math.max(0, totalInvested),
    returns: Math.max(0, returns),
  };
}

/**
 * Calculate lump sum investment for comparison
 * One-time investment at same total amount invested in SIP
 */
export function calculateLumpSum(
  lumpSumAmount: number,
  annualRate: number,
  years: number
): SIPResult {
  const validation = validateInputs(lumpSumAmount, annualRate, years);
  if (!validation.valid) return { total: 0, invested: 0, returns: 0 };

  const totalValue = lumpSumAmount * Math.pow(1 + annualRate / 100, years);
  const returns = totalValue - lumpSumAmount;

  return {
    total: Math.max(0, totalValue),
    invested: Math.max(0, lumpSumAmount),
    returns: Math.max(0, returns),
  };
}

/**
 * Build year-wise growth table data
 * Continuous calculation without interruption
 */
export function buildGrowthTable(
  monthly: number,
  annualRate: number,
  years: number,
  stepUpEnabled: boolean,
  stepUpRate: number
): GrowthRow[] {
  const rows: GrowthRow[] = [];
  let yearInvested = 0;
  let yearReturn = 0;
  let totalValue = 0;
  let currentMonthly = monthly;
  const monthlyRate = annualRate / 12 / 100;

  for (let year = 1; year <= years; year++) {
    for (let month = 1; month <= 12; month++) {
      totalValue = (totalValue + currentMonthly) * (1 + monthlyRate);
      yearInvested += currentMonthly;
      yearReturn = totalValue - yearInvested;
    }

    rows.push({
      year,
      invested: yearInvested,
      returns: yearReturn,
      total: totalValue,
    });

    // Apply step-up at year boundary
    if (stepUpEnabled) {
      currentMonthly *= 1 + stepUpRate / 100;
    }
  }

  return rows;
}

/**
 * Calculate growth multiple
 */
export function calculateGrowthMultiple(total: number, invested: number): number {
  if (invested <= 0) return 1;
  return Math.max(1, total / invested);
}

/**
 * Determine which investment performs better
 */
export function getComparisonWinner(sipTotal: number, lumpSumTotal: number): 'sip' | 'lumpsum' | 'equal' {
  if (Math.abs(sipTotal - lumpSumTotal) < 1) return 'equal';
  return sipTotal >= lumpSumTotal ? 'sip' : 'lumpsum';
}