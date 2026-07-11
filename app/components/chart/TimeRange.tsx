type Props = {
  active: string;
  onChange: (value: string) => void;
};

const ranges = ["1D", "1W", "1M", "3M", "1Y", "5Y"];

export default function TimeRange({ active, onChange }: Props) {
  return (
    <div className="flex gap-2 bg-neutral-700 w-[286px] rounded-lg">
      {ranges.map((range) => (
        <button
          key={range}
          onClick={() => onChange(range)}
          className={`px-3 py-2 rounded-lg text-neutral-200 bg-neutral-500 text-sm ${
            active === range ? "bg-lime-400 text-neutral-50" : "bg-neutral-700"
          }`}
        >
          {range}
        </button>
      ))}
    </div>
  );
}
