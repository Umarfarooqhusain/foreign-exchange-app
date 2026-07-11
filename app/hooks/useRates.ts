"use client";

import { useEffect, useState } from "react";
import { getPairRate } from "@/app/services/frankfurter";
import { RateResponse } from "@/app/types/rate";

export default function useRates(base: string, symbol: string) {
  const [rate, setRate] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRate() {
      try {
        setLoading(true);
        setError(null);
        // Same currency
        if (base === symbol) {
          setRate(1);
          return;
        }

        const response = await getPairRate(base, symbol);

        const data: RateResponse = response;

        if (!data.rates || !data.rates[symbol]) {
          throw new Error("Rate not available");
        }

        setRate(data.rates[symbol]);
      } catch (err) {
        console.error(err);

        setError("Please Select different Currency");

        setRate(null);
      } finally {
        setLoading(false);
      }
    }

    fetchRate();
  }, [base, symbol]);

  return {
    rate,
    loading,
    error,
  };
}
