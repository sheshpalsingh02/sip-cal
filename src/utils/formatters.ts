/**
 * Formatting utilities for display
 */

/**
 * Format number as Indian currency (₹)
 */
export function formatCurrency(value: number): string {
  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(Math.max(0, value));
  } catch {
    return `₹${Math.max(0, Math.round(value)).toLocaleString('en-IN')}`;
  }
}

/**
 * Format percentage
 */
export function formatPercent(value: number): string {
  return `${Math.max(0, Math.min(100, value)).toFixed(1)}%`;
}

/**
 * Format years
 */
export function formatYears(value: number): string {
  const rounded = Math.round(value);
  return `${rounded} year${rounded !== 1 ? 's' : ''}`;
}

/**
 * Format large numbers with commas
 */
export function formatNumber(value: number): string {
  return Math.round(Math.max(0, value)).toLocaleString('en-IN');
}

/**
 * Clamp value between min and max
 */
export function clampValue(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Snap value to step increments
 */
export function snapToStep(value: number, step: number, min: number = 0): number {
  return Math.round((value - min) / step) * step + min;
}