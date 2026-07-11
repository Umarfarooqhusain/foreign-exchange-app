type Props = {
  flag: string;
  code: string;
  name: string;
  value: number;
};

export default function CompareRow({ flag, code, name, value }: Props) {
  return (
    <div
      className="
        flex justify-between
        rounded-xl
        border border-neutral-800
        p-4
      "
    >
      <div>
        <p>
          {flag} {code}
        </p>

        <p className="text-sm text-neutral-500">{name}</p>
      </div>

      <p className="font-bold">{value.toFixed(2)}</p>
    </div>
  );
}
