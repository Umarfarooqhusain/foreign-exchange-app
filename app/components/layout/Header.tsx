import Image from "next/image";
import logo from "../../../public/images/logo.svg";

export default function Header() {
  return (
    <header
      className="
        flex
        h-[60px]
        items-center
        justify-between
        border-b
        border-neutral-600
        bg-neutral-900
        px-4
        gap-3
      "
    >
      <Image
        src={logo}
        alt="FX Checker"
        priority
        className="h-[20px] w-[107px] md:h-[26px] md:w-[139px]"
      />

      <p
        className="
          text-[10px]
          font-thin
          uppercase
          tracking-[1px]
          text-neutral-200
          whitespace-nowrap
        "
      >
        55 CURRENCIES • EOD • ECB DATA
      </p>
    </header>
  );
}
