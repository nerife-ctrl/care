'use client';

import React, { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { CurrencyOptions, defaultCurrencyOptions } from '@/lib/formatPrice';
import {
  CURRENCIES,
  CURRENCY_STORAGE_KEY,
  formatCurrencyAmount,
  isValidCurrency,
  type CurrencyCode,
} from '@/lib/currencies';

interface CurrencyContextType {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  options: CurrencyOptions;
  formatPrice: (amountEur: number) => string;
  formatWholePrice: (amountEur: number) => string;
  formatPriceWithTax: (amountEur: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType>({
  currency: 'EUR',
  setCurrency: () => {},
  options: defaultCurrencyOptions,
  formatPrice: (amount: number) => formatCurrencyAmount(amount, 'EUR'),
  formatWholePrice: (amount: number) => formatCurrencyAmount(amount, 'EUR', { wholeOnly: true }),
  formatPriceWithTax: (amount: number) => formatCurrencyAmount(amount, 'EUR'),
});

export const useCurrency = () => useContext(CurrencyContext);

export default function CurrencyProvider({
  children,
  options,
}: {
  children: ReactNode;
  options: CurrencyOptions;
}) {
  const [currency, setCurrencyState] = useState<CurrencyCode>('EUR');

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
      if (isValidCurrency(stored)) {
        setCurrencyState(stored);
        return;
      }
      const cookieMatch = document.cookie.match(new RegExp(`(?:^|; )${CURRENCY_STORAGE_KEY}=([^;]+)`));
      if (cookieMatch && isValidCurrency(cookieMatch[1])) {
        setCurrencyState(cookieMatch[1]);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, code);
      document.cookie = `${CURRENCY_STORAGE_KEY}=${code}; path=/; max-age=31536000; samesite=lax`;
    } catch {
      // ignore storage errors
    }
  };

  const value = useMemo<CurrencyContextType>(() => {
    const def = CURRENCIES[currency] || CURRENCIES.EUR;
    const effectiveOptions: CurrencyOptions = {
      currencySymbol: def.symbol,
      currencyPosition: def.position,
      thousandSeparator: def.thousandSeparator,
      decimalSeparator: def.decimalSeparator,
      taxIncludedInPrice: options.taxIncludedInPrice,
      defaultVatRate: options.defaultVatRate,
    };

    const formatPrice = (amount: number) => formatCurrencyAmount(amount, currency);
    const formatWholePrice = (amount: number) =>
      formatCurrencyAmount(amount, currency, { wholeOnly: true });
    const formatPriceWithTax = (amount: number) => {
      const isIncluded = options.taxIncludedInPrice !== false;
      if (isIncluded) {
        return formatCurrencyAmount(amount, currency);
      }
      const vatRate = options.defaultVatRate || 20;
      const amountTTC = amount * (1 + vatRate / 100);
      return `${formatCurrencyAmount(amount, currency)} excl. tax (${formatCurrencyAmount(amountTTC, currency)} incl. tax)`;
    };

    return {
      currency,
      setCurrency,
      options: effectiveOptions,
      formatPrice,
      formatWholePrice,
      formatPriceWithTax,
    };
  }, [currency, options.defaultVatRate, options.taxIncludedInPrice]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}
