import type { Locale } from '@/i18n/config';

export interface DeliveryCountry {
  code: string;
  zoneName: string;
  labels: Record<Locale, string>;
}

export const DELIVERY_COUNTRIES: readonly DeliveryCountry[] = [
  {
    code: 'FR',
    zoneName: 'France',
    labels: {
      fr: 'France',
      en: 'France',
      de: 'Frankreich',
      da: 'Frankrig',
      hu: 'Franciaország',
      no: 'Frankrike',
    },
  },
  {
    code: 'DE',
    zoneName: 'Germany',
    labels: {
      fr: 'Allemagne',
      en: 'Germany',
      de: 'Deutschland',
      da: 'Tyskland',
      hu: 'Németország',
      no: 'Tyskland',
    },
  },
  {
    code: 'DK',
    zoneName: 'Denmark',
    labels: {
      fr: 'Danemark',
      en: 'Denmark',
      de: 'Dänemark',
      da: 'Danmark',
      hu: 'Dánia',
      no: 'Danmark',
    },
  },
  {
    code: 'HU',
    zoneName: 'Hungary',
    labels: {
      fr: 'Hongrie',
      en: 'Hungary',
      de: 'Ungarn',
      da: 'Ungarn',
      hu: 'Magyarország',
      no: 'Ungarn',
    },
  },
  {
    code: 'SI',
    zoneName: 'Slovenia',
    labels: {
      fr: 'Slovénie',
      en: 'Slovenia',
      de: 'Slowenien',
      da: 'Slovenien',
      hu: 'Szlovénia',
      no: 'Slovenia',
    },
  },
  {
    code: 'BE',
    zoneName: 'Belgium',
    labels: {
      fr: 'Belgique',
      en: 'Belgium',
      de: 'Belgien',
      da: 'Belgien',
      hu: 'Belgium',
      no: 'Belgia',
    },
  },
  {
    code: 'NL',
    zoneName: 'Netherlands',
    labels: {
      fr: 'Pays-Bas',
      en: 'Netherlands',
      de: 'Niederlande',
      da: 'Nederlandene',
      hu: 'Hollandia',
      no: 'Nederland',
    },
  },
  {
    code: 'ES',
    zoneName: 'Spain',
    labels: {
      fr: 'Espagne',
      en: 'Spain',
      de: 'Spanien',
      da: 'Spanien',
      hu: 'Spanyolország',
      no: 'Spania',
    },
  },
  {
    code: 'NO',
    zoneName: 'Norway',
    labels: {
      fr: 'Norvège',
      en: 'Norway',
      de: 'Norwegen',
      da: 'Norge',
      hu: 'Norvégia',
      no: 'Norge',
    },
  },
  {
    code: 'PT',
    zoneName: 'Portugal',
    labels: {
      fr: 'Portugal',
      en: 'Portugal',
      de: 'Portugal',
      da: 'Portugal',
      hu: 'Portugália',
      no: 'Portugal',
    },
  },
  {
    code: 'IT',
    zoneName: 'Italy',
    labels: {
      fr: 'Italie',
      en: 'Italy',
      de: 'Italien',
      da: 'Italien',
      hu: 'Olaszország',
      no: 'Italia',
    },
  },
] as const;

export const DELIVERY_COUNTRY_CODES: string[] = DELIVERY_COUNTRIES.map((c) => c.code);

export function getDefaultCountryCodeForLocale(locale: Locale): string {
  switch (locale) {
    case 'de':
      return 'DE';
    case 'da':
      return 'DK';
    case 'hu':
      return 'HU';
    case 'no':
      return 'NO';
    default:
      return 'FR';
  }
}
