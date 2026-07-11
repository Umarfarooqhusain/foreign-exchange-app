"use client";

import useMarketTicker from "@/app/hooks/useMarketTicker";

export default function MarketTicker() {
  const { data, loading, error } = useMarketTicker();

  if (loading) {
    return (
      <div className="h-10 border-b border-neutral-600 bg-neutral-900 px-4 flex items-center text-xs">
        Loading markets...
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-10 border-b border-neutral-600 bg-neutral-900 px-4 flex items-center text-xs text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div
      className="
        flex
        h-10
        overflow-hidden
        border-b
        border-neutral-600
        bg-neutral-900
      "
    >
      {/* LIVE MARKETS */}

      <div
        className="
          relative
          z-10
          flex
          shrink-0
          items-center
          bg-lime-500
          px-2
          text-[10px]
          font-thin
          uppercase
          tracking-[1px]
          text-black
          md:text-[12px]
          md:px-2
        "
      >
        <span className="mr-3 w-[6px] h-[6px] bg-neutral-900 rounded-xl" />
        LIVE MARKETS
      </div>

      {/* Markets */}

      <div className="ticker-track">
        {[...data, ...data].map((item, index) => (
          <div
            key={`${item.pair}-${index}`}
            className="
              flex
              items-center
              gap-3
              border-r
              border-neutral-600
              px-4
              text-[11px]
            "
          >
            <span className="text-neutral-200">{item.pair}</span>

            <span className="font-semibold text-white">
              {item.rate.toFixed(2)}
            </span>

            <span
              className={
                item.change >= 0
                  ? "font-medium text-green-500"
                  : "font-medium text-red-500"
              }
            >
              {item.change > 0 ? "▲" : "▼"} {Math.abs(item.change).toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
