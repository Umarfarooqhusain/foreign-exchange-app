"use client";

import { Currency } from "@/app/types/currency";
import CurrencySearch from "./CurrencySearch";
import CurrencyList from "./CurrencyList";
import { currencies } from "@/app/data/currencies";
import useCurrencySearch from "@/app/hooks/useCurrencySearch";
import { groupCurrencies } from "@/app/utils/groupCurrencies";

type Props = {
  selected: Currency;
  onSelect: (currency: Currency) => void;
  exclude?: string;
};

export default function CurrencyPicker({ selected, onSelect, exclude }: Props) {
  const { query, setQuery, filteredCurrencies } = useCurrencySearch(currencies);

  const availableCurrencies = filteredCurrencies.filter(
    (currency) => currency.code !== exclude,
  );

  const { popular, others } = groupCurrencies(availableCurrencies);

  return (
    <div
      role="dialog"
      aria-label="Currency picker"
      className="
      w-full
      max-w-md
      rounded-2xl
      border
      border-neutral-600
      bg-neutral-700
      p-4
      shadow-lg
      space-y-4
      
    "
    >
      <CurrencySearch value={query} onChange={setQuery} />
      <div className="max-h-[400px] overflow-y-auto">
        <CurrencyList
          title="Popular"
          currencies={popular}
          selected={selected}
          onSelect={onSelect}
        />

        <CurrencyList
          title="Other currencies"
          currencies={others}
          selected={selected}
          onSelect={onSelect}
        />
      </div>
    </div>
  );
}
