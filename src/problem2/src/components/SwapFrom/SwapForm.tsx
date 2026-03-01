"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  buildPriceMap,
  getTokenIconUrl,
  PriceEntry,
  TokenWithPrice,
} from "@/lib/shared";

const PRICES_URL = "https://interview.switcheo.com/prices.json";

const TokenIcon = ({
  currency,
  className,
}: {
  currency: string;
  className?: string;
}) => {
  const [error, setError] = useState(false);
  const src = getTokenIconUrl(currency);
  if (error) {
    return (
      <div
        className={`flex items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-700 text-zinc-500 dark:text-zinc-400 text-xs font-semibold ${className ?? "h-8 w-8"}`}
        title={currency}
      >
        {currency.slice(0, 2)}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={currency}
      className={`rounded-full object-cover ${className ?? "h-8 w-8"}`}
      onError={() => setError(true)}
    />
  );
};

const TokenSelect = ({
  tokens,
  value,
  onChange,
  disabled,
  "aria-label": ariaLabel,
}: {
  tokens: TokenWithPrice[];
  value: string;
  onChange: (currency: string) => void;
  disabled?: boolean;
  "aria-label"?: string;
}) => (
  <select
    aria-label={ariaLabel}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    disabled={disabled}
    className="flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm font-medium text-zinc-900 dark:text-zinc-100 shadow-sm transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 disabled:opacity-60 [&>option]:bg-white [&>option]:text-zinc-900 dark:[&>option]:bg-zinc-900 dark:[&>option]:text-zinc-100"
  >
    {tokens.map((t) => (
      <option key={t.currency} value={t.currency}>
        {t.currency}
      </option>
    ))}
  </select>
);

const SwapForm = () => {
  const [prices, setPrices] = useState<PriceEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [fromCurrency, setFromCurrency] = useState("");
  const [toCurrency, setToCurrency] = useState("");
  const [amount, setAmount] = useState("");

  const tokens = useMemo(() => {
    const map = buildPriceMap(prices);
    return Array.from(map.entries())
      .map(([currency, price]) => ({ currency, price }))
      .sort((a, b) => a.currency.localeCompare(b.currency));
  }, [prices]);

  const fetchPrices = async () => {
    setLoading(true);
    try {
      const response = await fetch(PRICES_URL);
      const data: PriceEntry[] = await response.json();
      setPrices(data);
      const map = buildPriceMap(data);
      const list = Array.from(map.keys()).sort();
      if (list.length >= 2) {
        setFromCurrency(list[0]);
        setToCurrency(list[1]);
      } else if (list.length === 1) {
        setFromCurrency(list[0]);
        setToCurrency(list[0]);
      }
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to load prices",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrices();
  }, []);

  const priceMap = useMemo(() => buildPriceMap(prices), [prices]);

  const { outputAmount, rate, validationError } = useMemo(() => {
    const fromP = fromCurrency ? priceMap.get(fromCurrency) : undefined;
    const toP = toCurrency ? priceMap.get(toCurrency) : undefined;
    const num = amount.trim() === "" ? NaN : Number(amount);

    if (amount.trim() !== "" && (Number.isNaN(num) || num <= 0)) {
      return {
        outputAmount: "",
        rate: null as number | null,
        validationError: "Enter a valid amount greater than 0",
      };
    }
    if (fromCurrency && toCurrency && fromCurrency === toCurrency) {
      return {
        outputAmount: amount.trim() === "" ? "" : amount,
        rate: 1,
        validationError: "From and To currencies must be different",
      };
    }
    if (
      !fromP ||
      !toP ||
      amount.trim() === "" ||
      Number.isNaN(num) ||
      num <= 0
    ) {
      return {
        outputAmount: "",
        rate: fromP && toP ? fromP / toP : null,
        validationError: null as string | null,
      };
    }
    const rate = fromP / toP;
    const out = num * rate;
    return {
      outputAmount: out.toFixed(8).replace(/\.?0+$/, ""),
      rate,
      validationError: null,
    };
  }, [amount, fromCurrency, toCurrency, priceMap]);

  const swapCurrencies = useCallback(() => {
    setFromCurrency(() => toCurrency);
    setToCurrency(() => fromCurrency);
  }, [fromCurrency, toCurrency]);

  if (loading) {
    return (
      <div className="flex min-h-[320px] items-center justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Loading tokens…
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 p-6 text-center">
        <p className="font-medium text-red-700 dark:text-red-400">
          Could not load prices
        </p>
        <p className="mt-1 text-sm text-red-600 dark:text-red-500">{error}</p>
      </div>
    );
  }

  if (tokens.length === 0) {
    return (
      <div className="rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-950/30 p-6 text-center">
        <p className="font-medium text-amber-800 dark:text-amber-200">
          No tokens with prices available
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xl shadow-zinc-200/50 dark:shadow-none overflow-hidden">
        <div className="bg-linear-to-br from-emerald-500 to-teal-600 px-6 py-5">
          <h1 className="text-lg font-semibold text-white">Swap</h1>
          <p className="mt-0.5 text-sm text-emerald-100">
            Exchange one token for another
          </p>
        </div>

        <div className="p-5 space-y-4">
          {/* From */}
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              From
            </label>
            <div className="flex gap-3">
              <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 px-4 py-3 transition focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20">
                <TokenIcon currency={fromCurrency} />
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  aria-label="Amount to swap"
                  className="min-w-0 flex-1 bg-transparent text-lg font-semibold text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none"
                />
              </div>
              <TokenSelect
                tokens={tokens}
                value={fromCurrency}
                onChange={setFromCurrency}
                aria-label="From currency"
              />
            </div>
            {fromCurrency && (
              <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                1 {fromCurrency} ={" "}
                {(priceMap.get(fromCurrency) ?? 0).toLocaleString()} USD
              </p>
            )}
          </div>

          {/* Swap button */}
          <div className="flex justify-center -my-1">
            <button
              type="button"
              onClick={swapCurrencies}
              aria-label="Swap from and to"
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 shadow hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 transition"
            >
              <svg
                className="h-5 w-5 rotate-90"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                />
              </svg>
            </button>
          </div>

          {/* To */}
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              To
            </label>
            <div className="flex gap-3">
              <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 px-4 py-3">
                <TokenIcon currency={toCurrency} />
                <span className="min-w-0 flex-1 text-lg font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                  {outputAmount || "0"}
                </span>
              </div>
              <TokenSelect
                tokens={tokens}
                value={toCurrency}
                onChange={setToCurrency}
                aria-label="To currency"
              />
            </div>
            {toCurrency && (
              <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                1 {toCurrency} ={" "}
                {(priceMap.get(toCurrency) ?? 0).toLocaleString()} USD
              </p>
            )}
          </div>

          {rate != null &&
            fromCurrency !== toCurrency &&
            amount.trim() &&
            Number(amount) > 0 && (
              <p className="text-center text-xs text-zinc-500 dark:text-zinc-400">
                Rate: 1 {fromCurrency} ≈ {rate.toFixed(6)} {toCurrency}
              </p>
            )}

          {validationError && (
            <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 px-4 py-3 text-sm text-amber-800 dark:text-amber-200">
              {validationError}
            </div>
          )}

          <button
            type="button"
            disabled={
              !amount.trim() ||
              Number(amount) <= 0 ||
              fromCurrency === toCurrency ||
              !!validationError
            }
            onClick={swapCurrencies}
            className="w-full rounded-xl bg-linear-to-r from-emerald-500 to-teal-600 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:from-emerald-600 hover:to-teal-700 disabled:pointer-events-none disabled:opacity-50"
          >
            Swap
          </button>
        </div>
      </div>
    </div>
  );
};

export default SwapForm;
