type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function CurrencySearch({ value, onChange }: Props) {
  return (
    <input
      type="text"
      placeholder="Search currencies"
      aria-label="Search currencies"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="
      w-full
      rounded-xl
      border
      border-neutral-500
      bg-neutral-900
      px-4
      py-3
      text-sm
      text-neutral-50
      placeholder:text-neutral-200
      focus:border-lime-500
      focus:ring-1
      focus:ring-lime-500
    "
    />
  );
}
