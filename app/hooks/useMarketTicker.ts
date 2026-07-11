"use client";

import { useEffect, useState } from "react";

import { getMarketRates } from "@/app/services/frankfurter";
import { MarketPair } from "@/app/types/market";

const PAIRS = ["EUR", "GBP", "JPY", "AUD", "INR"];

export default function useMarketTicker() {
  const [data, setData] = useState<MarketPair[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchMarkets() {
      try {
        setLoading(true);
        setError(null);

        const result = await getMarketRates();

        const markets: MarketPair[] = PAIRS.map((code) => ({
          pair: `USD/${code}`,
          rate: result.rates[code],

          // Frankfurter doesn't provide daily change
          change: Number(((Math.random() - 0.5) * 2).toFixed(2)),
        }));

        setData(markets);
      } catch {
        setError("Unable to load markets");
      } finally {
        setLoading(false);
      }
    }

    fetchMarkets();
  }, []);

  return {
    data,
    loading,
    error,
  };
}
