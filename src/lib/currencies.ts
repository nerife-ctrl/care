export type CurrencyCode = 'EUR' | 'CHF' | 'DKK' | 'HUF' | 'NOK';

export interface CurrencyDefinition {
  code: CurrencyCode;
  symbol: string;
  shortLabel: string;
  label: string;
  rate: number;
  decimals: number;
  position: 'left-space' | 'right-space';
  thousandSeparator: string;
  decimalSeparator: string;
}

export const CURRENCY_STORAGE_KEY = 'CAREI_CURRENCY';

export const SUPPORTED_CURRENCIES: readonly CurrencyCode[] = [
  'EUR',
  'CHF',
  'DKK',
  'HUF',
  'NOK',
] as const;

export const CURRENCIES: Record<CurrencyCode, CurrencyDefinition> = {
  EUR: {
    code: 'EUR',
    symbol: '€',
    shortLabel: 'EUR',
    label: 'EUR (€)',
    rate: 1,
    decimals: 2,
    position: 'right-space',
    thousandSeparator: ' ',
    decimalSeparator: ',',
  },
  CHF: {
    code: 'CHF',
    symbol: 'CHF',
    shortLabel: 'CHF',
    label: 'CHF',
    rate: 0.94,
    decimals: 2,
    position: 'left-space',
    thousandSeparator: "'",
    decimalSeparator: '.',
  },
  DKK: {
    code: 'DKK',
    symbol: 'DKK',
    shortLabel: 'DKK',
    label: 'DKK',
    rate: 7.46,
    decimals: 2,
    position: 'right-space',
    thousandSeparator: '.',
    decimalSeparator: ',',
  },
  HUF: {
    code: 'HUF',
    symbol: 'Ft',
    shortLabel: 'Ft',
    label: 'Ft (Forint)',
    rate: 400,
    decimals: 0,
    position: 'right-space',
    thousandSeparator: ' ',
    decimalSeparator: ',',
  },
  NOK: {
    code: 'NOK',
    symbol: 'NOK',
    shortLabel: 'NOK',
    label: 'NOK',
    rate: 11.7,
    decimals: 2,
    position: 'right-space',
    thousandSeparator: ' ',
    decimalSeparator: ',',
  },
};

export function isValidCurrency(val: string | null | undefined): val is CurrencyCode {
  return Boolean(val && SUPPORTED_CURRENCIES.includes(val as CurrencyCode));
}

export function formatCurrencyAmount(
  amountEur: number,
  code: CurrencyCode = 'EUR',
  opts?: { wholeOnly?: boolean }
): string {
  const def = CURRENCIES[code] || CURRENCIES.EUR;
  const converted = (Number.isFinite(amountEur) ? amountEur : 0) * def.rate;
  const decimals = opts?.wholeOnly || def.decimals === 0 ? 0 : def.decimals;
  const fixed = converted.toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, def.thousandSeparator);
  const numberStr =
    decimals > 0 && decPart !== undefined
      ? `${formattedInt}${def.decimalSeparator}${decPart}`
      : formattedInt;

  return def.position === 'left-space'
    ? `${def.symbol} ${numberStr}`
    : `${numberStr} ${def.symbol}`;
}
