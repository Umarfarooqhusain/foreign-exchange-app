"use client";

import { useEffect, useState } from "react";
import { Currency } from "@/app/types/currency";
import { getSupportedCurrencies } from "@/app/services/frankfurter";

export default function useSupportedCurrencies(
  base: string,
  currencies: Currency[],
) {
  const [list, setList] = useState<Currency[]>([]);

  useEffect(() => {
    async function load() {
      const supported = await getSupportedCurrencies(base);

      setList(
        currencies.filter((currency) => supported.includes(currency.code)),
      );
    }

    if (currencies.length) {
      load();
    }
  }, [base, currencies]);

  return list;
}
