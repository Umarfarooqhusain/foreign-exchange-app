import CompareRow from "./CompareRow";
import { compareCurrencies } from "@/app/data/compareCurrencies";

type Props = {
  rates: Record<string, number>;
};

export default function CompareList({ rates }: Props) {
  return (
    <div className="space-y-3">
      {compareCurrencies.map((currency) => (
        <CompareRow
          key={currency.code}
          flag={currency.flag}
          code={currency.code}
          name={currency.name}
          value={rates[currency.code] || 0}
        />
      ))}
    </div>
  );
}
