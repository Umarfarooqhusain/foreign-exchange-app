import { HistoryPoint } from "@/app/types/history";

type Props = {
  data: HistoryPoint[];
};

export default function ChartStats({ data }: Props) {
  if (!data.length) return null;

  const first = data[0].rate;
  const last = data[data.length - 1].rate;

  const change = last - first;
  const percentage = ((change / first) * 100).toFixed(2);

  const stats = [
    {
      label: "Open",
      value: first.toFixed(4),
      green: false,
    },
    {
      label: "Last",
      value: last.toFixed(4),
      green: false,
    },
    {
      label: "Change",
      value: `${change >= 0 ? "+" : ""}${change.toFixed(4)}`,
      green: true,
    },
    {
      label: "% Change",
      value: `${change >= 0 ? "▲ " : "▼ "}${percentage}%`,
      green: true,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="
            rounded-[18px]
            bg-neutral-700
            p-4
          "
        >
          <p
            className="
              text-[14px]
              uppercase
              tracking-[2px]
              text-neutral-100
            "
          >
            {stat.label}
          </p>

          <p
            className={`
              mt-4
              text-[20px]
              font-semibold
              tracking-[-0.5px]
              ${stat.green ? "text-lime-400" : "text-white"}
            `}
          >
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}
