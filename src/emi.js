// All the maths lives here so it can be tested on its own.

export const LIMITS = {
  principal: { min: 1000, max: 100000000 }, // 1 thousand to 10 crore
  annualRate: { min: 0, max: 100 }, // percent per year
  months: { min: 1, max: 600 }, // 50 years
}

/**
 * Monthly EMI for a reducing-balance loan.
 *
 *   r = annual rate / 12 / 100   (monthly rate)
 *   n = tenure in months
 *   EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
 *
 * At 0% interest the formula divides by zero, so EMI = P / n.
 * Returns the raw (unrounded) numbers; rounding happens for display.
 */
export function calculateEmi(principal, annualRate, months) {
  const r = annualRate / 12 / 100
  const n = months

  const emi = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
  const totalPayment = emi * n
  const totalInterest = totalPayment - principal

  return { emi, totalPayment, totalInterest }
}

// Turn the three text inputs into numbers, or report what is wrong with each.
export function validateInputs(values) {
  const errors = {}

  const amount = Number(values.principal)
  if (values.principal.trim() === '') errors.principal = 'Enter the loan amount.'
  else if (!Number.isFinite(amount)) errors.principal = 'Enter numbers only.'
  else if (amount < LIMITS.principal.min) errors.principal = 'Minimum loan amount is 1,000.'
  else if (amount > LIMITS.principal.max) errors.principal = 'Maximum loan amount is 10,00,00,000.'

  const rate = Number(values.annualRate)
  if (values.annualRate.trim() === '') errors.annualRate = 'Enter the interest rate.'
  else if (!Number.isFinite(rate)) errors.annualRate = 'Enter numbers only.'
  else if (rate < LIMITS.annualRate.min) errors.annualRate = 'Interest rate cannot be negative.'
  else if (rate > LIMITS.annualRate.max) errors.annualRate = 'Interest rate cannot be above 100%.'

  const months = Number(values.months)
  if (values.months.trim() === '') errors.months = 'Enter the tenure in months.'
  else if (!Number.isFinite(months)) errors.months = 'Enter numbers only.'
  else if (months < LIMITS.months.min) errors.months = 'Tenure must be at least 1 month.'
  else if (months > LIMITS.months.max) errors.months = 'Tenure cannot be more than 600 months.'
  else if (!Number.isInteger(months)) errors.months = 'Tenure must be a whole number of months.'

  return { errors, isValid: Object.keys(errors).length === 0, values: { amount, rate, months } }
}

const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })

export function formatRupees(value) {
  return '₹' + inr.format(Math.round(value))
}
