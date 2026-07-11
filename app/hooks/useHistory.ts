"use client";

import { useEffect, useState } from "react";

import { getHistoryRates } from "@/app/services/frankfurter";
import { HistoryPoint } from "@/app/types/history";

export default function useHistory(
  base: string,
  symbol: string,
  range: string,
) {
  const [data, setData] = useState<HistoryPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchHistory() {
      try {
        setLoading(true);

        const { start, end } = await import("@/app/utils/getDateRange").then(
          (m) => m.getDateRange(range),
        );

        const response = await getHistoryRates(start, end, base, symbol);

        const formatted: HistoryPoint[] = Object.entries(
          response.rates || {},
        ).map(([date, value]: any) => ({
          date,
          rate: Object.values(value)[0] as number,
        }));

        setData(formatted);
        setError("");
      } catch {
        setError("Failed to load chart");
      } finally {
        setLoading(false);
      }
    }

    fetchHistory();
  }, [base, symbol, range]);

  return {
    data,
    loading,
    error,
  };
}
