import axios from 'axios';

const API_URL = 'https://open.er-api.com/v6/latest/USD';

export const CURRENCY_META = {
  USD: { name: 'US Dollar', flag: '🇺🇸' },
  EUR: { name: 'Euro', flag: '🇪🇺' },
  GBP: { name: 'British Pound', flag: '🇬🇧' },
  JPY: { name: 'Japanese Yen', flag: '🇯🇵' },
  CHF: { name: 'Swiss Franc', flag: '🇨🇭' },
  AUD: { name: 'Australian Dollar', flag: '🇦🇺' },
  CAD: { name: 'Canadian Dollar', flag: '🇨🇦' },
  CNY: { name: 'Chinese Yuan', flag: '🇨🇳' },
  INR: { name: 'Indian Rupee', flag: '🇮🇳' },
  SGD: { name: 'Singapore Dollar', flag: '🇸🇬' },
  AED: { name: 'UAE Dirham', flag: '🇦🇪' },
  KWD: { name: 'Kuwaiti Dinar', flag: '🇰🇼' },
  BHD: { name: 'Bahraini Dinar', flag: '🇧🇭' },
  OMR: { name: 'Omani Rial', flag: '🇴🇲' },
  JOD: { name: 'Jordanian Dinar', flag: '🇯🇴' },
  GIP: { name: 'Gibraltar Pound', flag: '🇬🇮' },
  KYD: { name: 'Cayman Islands Dollar', flag: '🇰🇾' },
  BRL: { name: 'Brazilian Real', flag: '🇧🇷' },
  ZAR: { name: 'South African Rand', flag: '🇿🇦' },
  NZD: { name: 'New Zealand Dollar', flag: '🇳🇿' },
  MXN: { name: 'Mexican Peso', flag: '🇲🇽' },
  SEK: { name: 'Swedish Krona', flag: '🇸🇪' },
  NOK: { name: 'Norwegian Krone', flag: '🇳🇴' },
  HKD: { name: 'Hong Kong Dollar', flag: '🇭🇰' },
  KRW: { name: 'South Korean Won', flag: '🇰🇷' },
  RUB: { name: 'Russian Ruble', flag: '🇷🇺' },
  TRY: { name: 'Turkish Lira', flag: '🇹🇷' },
  THB: { name: 'Thai Baht', flag: '🇹🇭' },
  IDR: { name: 'Indonesian Rupiah', flag: '🇮🇩' },
  SAR: { name: 'Saudi Riyal', flag: '🇸🇦' },
};

const TRACKABLE = Object.keys(CURRENCY_META);

// Approximate static fallback (used only if the live API is unreachable)
const FALLBACK_USD_RATES = {
  USD: 1, EUR: 0.92, GBP: 0.78, JPY: 156.2, CHF: 0.88, AUD: 1.52,
  CAD: 1.37, CNY: 7.24, INR: 86.4, SGD: 1.34, AED: 3.67, KWD: 0.307,
  BHD: 0.376, OMR: 0.385, JOD: 0.709, GIP: 0.78, KYD: 0.833,
  BRL: 5.85, ZAR: 18.2, NZD: 1.65, MXN: 18.9, SEK: 10.6, NOK: 10.9,
  HKD: 7.81, KRW: 1378, RUB: 92.1, TRY: 32.6, THB: 35.9, IDR: 16150, SAR: 3.75,
};

export async function fetchLiveRates() {
  try {
    const res = await axios.get(API_URL, { timeout: 6000 });
    if (res.data && res.data.result === 'success' && res.data.rates) {
      return { rates: res.data.rates, live: true, updatedAt: new Date(res.data.time_last_update_utc || Date.now()) };
    }
    throw new Error('bad payload');
  } catch (e) {
    return { rates: FALLBACK_USD_RATES, live: false, updatedAt: new Date() };
  }
}

/**
 * "Highest currency" = currency whose single unit is worth the most USD.
 * rates are USD -> X, so value of 1 X in USD = 1 / rate. Lower rate = stronger currency.
 */
export function rankStrongest(rates) {
  return TRACKABLE
    .filter(code => rates[code] !== undefined && rates[code] > 0)
    .map(code => ({
      code,
      ...CURRENCY_META[code],
      usdRate: rates[code],
      valueInUSD: 1 / rates[code],
    }))
    .sort((a, b) => b.valueInUSD - a.valueInUSD);
}

export function convert(amount, from, to, rates) {
  if (!rates[from] || !rates[to]) return null;
  const usd = amount / rates[from];
  return usd * rates[to];
}
