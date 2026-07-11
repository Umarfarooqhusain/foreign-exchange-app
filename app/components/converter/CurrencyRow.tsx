import { Currency } from "@/app/types/currency";

type Props = {
  currency: Currency;
  selected?: boolean;
  onSelect: (currency: Currency) => void;
};

export default function CurrencyRow({ currency, selected, onSelect }: Props) {
  return (
    <button
      onClick={() => onSelect(currency)}
      className="
            flex
            w-full
            items-center
            justify-between
            rounded-xl
            px-3
            py-3
            transition
            hover:bg-neutral-600
          "
    >
      <div className="flex gap-3 text-left">
        <span>{currency.flag}</span>

        <div
          className="
            text-sm
            font-bold
            text-neutral-50
          "
        >
          <p>{currency.code}</p>
          <p className="text-xm text-neutral-200">{currency.name}</p>
        </div>
      </div>

      {selected && <span className="text-lime-500 font-bold">✓</span>}
    </button>
  );
}
