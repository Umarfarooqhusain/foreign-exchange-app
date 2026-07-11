"use client";

import { useEffect, useState } from "react";
import { Currency } from "@/app/types/currency";

export default function useCurrencies() {
  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCurrencies() {
      try {
        const res = await fetch("https://api.frankfurter.dev/v2/currencies");

        const data = await res.json();

        const list: Currency[] = data.map((currency: any) => ({
          code: currency.iso_code,
          name: currency.name,
          flag: "",
        }));

        setCurrencies(list);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchCurrencies();
  }, []);

  return {
    currencies,
    loading,
  };
}
