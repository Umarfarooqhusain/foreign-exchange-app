"use client";

import { useEffect, useState } from "react";
import { getLatestRates } from "@/app/services/frankfurter";

export default function useCompare(
  base: string,
  amount: string,
  symbols: string[],
) {
  const [rates, setRates] = useState<Record<string, number>>({});

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRates() {
      try {
        setLoading(true);

        const data = await getLatestRates(base);

        const result: Record<string, number> = {};

        symbols.forEach((symbol) => {
          result[symbol] = (data.rates[symbol] || 0) * Number(amount);
        });

        setRates(result);
      } finally {
        setLoading(false);
      }
    }

    if (amount) {
      fetchRates();
    }
  }, [base, amount, symbols]);

  return {
    rates,
    loading,
  };
}
