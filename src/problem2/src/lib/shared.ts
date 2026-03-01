export interface PriceEntry {
  currency: string;
  date: string;
  price: number;
}

export interface TokenWithPrice {
  currency: string;
  price: number;
}

const TOKEN_ICON_BASE =
  "https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens";

export function getTokenIconUrl(currency: string): string {
  return `${TOKEN_ICON_BASE}/${currency}.svg`;
}

export function buildPriceMap(entries: PriceEntry[]): Map<string, number> {
  const byCurrency = new Map<string, { date: string; price: number }>();
  for (const e of entries) {
    const existing = byCurrency.get(e.currency);
    if (
      !existing ||
      new Date(e.date).getTime() > new Date(existing.date).getTime()
    ) {
      byCurrency.set(e.currency, { date: e.date, price: e.price });
    }
  }
  const map = new Map<string, number>();
  byCurrency.forEach((v, k) => map.set(k, v.price));
  return map;
}

export function getTokensWithPrices(entries: PriceEntry[]): TokenWithPrice[] {
  const map = buildPriceMap(entries);
  return Array.from(map.entries())
    .map(([currency, price]) => ({ currency, price }))
    .sort((a, b) => a.currency.localeCompare(b.currency));
}
