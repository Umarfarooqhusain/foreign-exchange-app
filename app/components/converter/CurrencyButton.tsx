import { Currency } from "@/app/types/currency";
import Image from "next/image";
import downIcon from "../../../public/images/icon-chevron-down.svg";
import { getFlag } from "@/app/utils/getFlag";
type Props = {
  currency: Currency;
  onClick: () => void;
};

export default function CurrencyButton({ currency, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Select ${currency.code} currency`}
      className="
        flex
        h-12
        md:h-11
        min-w-[110px]
        md:min-w-[120px]
        items-center
        justify-center
        gap-2
        rounded-xl
        border
        border-neutral-400
        bg-neutral-500
        px-3
        text-[14px]
        font-thin
        text-neutral-50
        transition
        hover:border-lime-500
      "
    >
      <Image
        src={`/images/flags/${getFlag(currency.code)}.svg`}
        alt={currency.code}
        width={24}
        height={24}
      />
      <span>{currency.code}</span>
      <Image src={downIcon} alt="Swap currencies" width={22} height={22} />
    </button>
  );
}
