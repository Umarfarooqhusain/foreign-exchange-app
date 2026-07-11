type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function AmountInput({ value, onChange }: Props) {
  return (
    <input
      aria-label="Amount to convert"
      type="number"
      inputMode="decimal"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="
        w-full
        bg-transparent
        text-[32px]
        md:text-[40px]
        font-bold
        leading-none
        tracking-[-2px]
        text-white
        outline-none
        placeholder:text-neutral-400
        [appearance:textfield]
      "
      placeholder="0"
    />
  );
}
