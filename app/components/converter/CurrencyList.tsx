import CurrencyRow from "./CurrencyRow";
import { Currency } from "@/app/types/currency";

type Props = {
  title: string;
  currencies: Currency[];
  selected: Currency;
  onSelect: (currency: Currency) => void;
};

export default function CurrencyList({
  title,
  currencies,
  selected,
  onSelect,
}: Props) {
  return (
    <div className="space-y-2">
      <h3
        className="
        mb-2
        text-[10px]
        uppercase
        tracking-[1px]
        text-neutral-200
      "
      >
        {title}
      </h3>

      {currencies.map((currency) => (
        <CurrencyRow
          key={currency.code}
          currency={currency}
          selected={currency.code === selected.code}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
