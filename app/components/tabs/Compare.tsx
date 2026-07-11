"use client";
import useCompare from "@/app/hooks/useCompare";
import CompareList from "@/app/components/compare/CompareList";
import { compareCurrencies } from "@/app/data/compareCurrencies";

const SYMBOLS = compareCurrencies.map((currency) => currency.code);
type Props = {
  base: string;
  amount: string;
};

export default function Compare({ base, amount }: Props) {
  const { rates, loading } = useCompare(base, amount, SYMBOLS);

  if (!amount) {
    return (
      <div
        className="
          rounded-2xl
          border
          border-neutral-600
          bg-neutral-700
          py-10
          text-center
        "
      >
        <p
          className="
            text-[12px]
            uppercase
            tracking-[1px]
            text-neutral-200
          "
        >
          Enter an amount to compare currencies
        </p>
      </div>
    );
  }

  if (loading) {
    return <p>Loading...</p>;
  }

  return <CompareList rates={rates} />;
}
