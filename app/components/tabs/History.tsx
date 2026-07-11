"use client";

import { useState } from "react";

import useHistory from "@/app/hooks/useHistory";

import RateChart from "@/app/components/chart/RateChart";
import ChartStats from "@/app/components/chart/ChartStats";
import TimeRange from "@/app/components/chart/TimeRange";

type Props = {
  base: string;
  symbol: string;
};

export default function History({ base, symbol }: Props) {
  const [range, setRange] = useState("1M");

  const { data, loading, error } = useHistory(base, symbol, range);

  return (
    <section className="space-y-6">
      {loading && <p className="text-neutral-500">Loading chart...</p>}

      {error && <p className="text-red-500">{error}</p>}

      {!loading && !error && (
        <>
          <ChartStats data={data} />
          <TimeRange active={range} onChange={setRange} />

          <RateChart data={data} base={base} symbol={symbol} />
        </>
      )}
    </section>
  );
}
