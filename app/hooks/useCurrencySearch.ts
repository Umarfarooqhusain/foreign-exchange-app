"use client";

import { useMemo, useState } from "react";
import { Currency } from "@/app/types/currency";

export default function useCurrencySearch(currencies: Currency[]) {
  const [query, setQuery] = useState("");

  const filteredCurrencies = useMemo(() => {
    return currencies.filter((currency) => {
      const text = `${currency.code} ${currency.name}`.toLowerCase();

      return text.includes(query.toLowerCase());
    });
  }, [query, currencies]);

  return {
    query,
    setQuery,
    filteredCurrencies,
  };
}
