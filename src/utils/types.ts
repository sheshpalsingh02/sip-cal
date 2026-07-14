/**
 * Type definitions for SIP Calculator
 */

export interface SIPResult {
  total: number;
  invested: number;
  returns: number;
}

export interface GrowthRow {
  year: number;
  invested: number;
  returns: number;
  total: number;
}

export interface CalculatorState {
  sipAmount: number;
  annualReturn: number;
  investmentPeriod: number;
  stepUpEnabled: boolean;
  stepUpRate: number;
}

export interface ComparisonResult {
  sip: SIPResult;
  lumpSum: SIPResult;
  sipPerforsBetter: boolean;
}