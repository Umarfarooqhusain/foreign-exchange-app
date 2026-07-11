"use client";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { HistoryPoint } from "@/app/types/history";

type Props = {
  data: HistoryPoint[];
  base: string;
  symbol: string;
};

export default function RateChart({ data, base, symbol }: Props) {
  return (
    <div
      className="
          flex
          h-[360px]
          flex-col
          rounded-[24px]
          border
          border-[#343436]
          bg-[#1D1D1F]
          p-5
        "
    >
      <div className="mb-5 flex items-center justify-between">
        <h3
          className="
            text-[18px]
            font-semibold
            tracking-[1px]
            text-white
          "
        >
          {base}/{symbol}
        </h3>

        <div
          className="
            flex
            items-center
            gap-2
            text-[12px]
            uppercase
            tracking-[2px]
            text-neutral-400
          "
        >
          <span>{data[data.length - 1]?.rate.toFixed(4)}</span>

          <span>•</span>

          <span>
            {new Date(data[data.length - 1]?.date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
            {" 16:00 CET"}
          </span>
        </div>
      </div>
      <div className="mt-3 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: -8,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient id="rateFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D9FF3F" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#D9FF3F" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#2D2D2F"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              tickFormatter={(date) =>
                new Date(date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }
              tick={{
                fill: "#8A8A8C",
                fontSize: 12,
              }}
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              domain={["dataMin", "dataMax"]}
              tick={{
                fill: "#8A8A8C",
                fontSize: 12,
              }}
              tickFormatter={(v) => v.toFixed(4)}
              tickLine={false}
              axisLine={false}
            />

            <Tooltip
              contentStyle={{
                background: "#232325",
                border: "1px solid #343436",
                borderRadius: 12,
              }}
              labelStyle={{
                color: "#fff",
              }}
            />

            <Area
              type="natural"
              dataKey="rate"
              stroke="#D9FF3F"
              strokeWidth={3}
              fill="url(#rateFill)"
              dot={false}
              activeDot={{
                r: 5,
                fill: "#D9FF3F",
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
