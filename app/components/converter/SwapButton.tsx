import Image from "next/image";
import swapIcon from "../../../public/images/icon-exchange-vertical.svg";
import swapIcn from "../../../public/images/icon-exchange.svg";
type Props = {
  onClick: () => void;
};

export default function SwapButton({ onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Swap currencies"
      className="
        flex
        h-12
        w-12
        md:h-14
        md:w-14
        items-center
        justify-center
        rounded-xl
        border
        border-neutral-500
        bg-neutral-700
        text-xl
        text-white
        transition
        hover:border-lime-500
        hover:text-lime-500
      "
    >
      <Image
        className="hidden md:block"
        src={swapIcn}
        alt="Swap currencies"
        width={22}
        height={22}
      />
      <Image
        className="md:hidden"
        src={swapIcon}
        alt="Swap currencies"
        width={22}
        height={22}
      />
    </button>
  );
}
