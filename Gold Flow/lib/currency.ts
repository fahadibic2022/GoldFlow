/**
 * Format a number as Kuwaiti Dinar (KWD)
 * @param amount - The amount to format
 * @param decimals - Number of decimal places (default: 2)
 * @returns Formatted string with KWD symbol
 */
export function formatCurrency(amount: number, decimals: number = 2): string {
  return `${amount.toFixed(decimals)} KWD`
}

/**
 * Format a number as Kuwaiti Dinar (KWD) with symbol before
 * @param amount - The amount to format
 * @param decimals - Number of decimal places (default: 2)
 * @returns Formatted string with KWD symbol before amount
 */
export function formatCurrencyBefore(amount: number, decimals: number = 2): string {
  return `KWD ${amount.toFixed(decimals)}`
}

