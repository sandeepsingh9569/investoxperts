/**
 * Pure JavaScript formatting & financial helper utilities.
 * Included alongside TypeScript modules to keep currency/EMI calculations
 * lightweight, reusable, and framework-agnostic.
 */

/**
 * Formats an Indian Rupee amount using standard en-IN grouping.
 * @param {number} amount
 * @returns {string}
 */
export function formatINR(amount) {
  if (!Number.isFinite(amount)) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

/**
 * Calculates monthly EMI using standard reducing-balance formula.
 * @param {number} principal - Loan amount in INR
 * @param {number} annualRatePct - Annual interest rate (%)
 * @param {number} years - Loan tenure in years
 * @returns {{ emi: number, totalInterest: number, totalPayment: number }}
 */
export function calculateEMI(principal, annualRatePct, years) {
  const safePrincipal = Math.max(0, Number(principal) || 0);
  const safeYears = Math.max(1, Number(years) || 1);
  const months = safeYears * 12;
  const monthlyRate = Math.max(0, Number(annualRatePct) || 0) / 12 / 100;

  if (monthlyRate === 0) {
    const emi = safePrincipal / months;
    return { emi, totalInterest: 0, totalPayment: safePrincipal };
  }

  const factor = Math.pow(1 + monthlyRate, months);
  const emi = (safePrincipal * monthlyRate * factor) / (factor - 1);
  const totalPayment = emi * months;
  const totalInterest = totalPayment - safePrincipal;

  return { emi, totalInterest, totalPayment };
}

/**
 * Formats an ISO timestamp for readable SSR snapshot display (IST).
 * @param {string} isoDate
 * @returns {string}
 */
export function formatISTTimestamp(isoDate) {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}
