"use client";

import History from "./History";
import Compare from "./Compare";
import Favorites from "./Favorites";
import Logs from "./Logs";
import TabDropdown from "./TabDropdown";
import useTabs from "@/app/hooks/useTabs";
import { tabs } from "@/app/constants/tabs";
import { ConverterData } from "@/app/types/converter";

type Props = {
  converter: ConverterData;
};

export default function Tabs({ converter }: Props) {
  const { activeTab, setActiveTab } = useTabs();

  return (
    <section className="mt-8">
      <TabDropdown activeTab={activeTab} setActiveTab={setActiveTab} />
      <div
        role="tablist"
        className="
          hidden
          md:flex
          mb-6
          gap-5
          overflow-x-auto
          border-b
          border-neutral-600
          pb-2
        "
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`
              relative
              pb-2
              text-[12px]
              uppercase
              tracking-[1px]
              whitespace-nowrap
              transition-all
              duration-200
              focus:outline-none
              focus:ring-2
              focus:ring-lime-500
              focus:ring-offset-2
              focus:ring-offset-neutral-900

              ${
                activeTab === tab.id
                  ? "text-neutral-50"
                  : "text-neutral-200 hover:text-neutral-50"
              }
            `}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span
                className="
                absolute
                bottom-[-10px]
                left-0
                h-[2px]
                w-full
                bg-lime-500
              "
              />
            )}
          </button>
        ))}
      </div>

      {activeTab === "history" && (
        <History
          base={converter.sendCurrency.code}
          symbol={converter.receiveCurrency.code}
        />
      )}

      {activeTab === "compare" && (
        <Compare base={converter.sendCurrency.code} amount={converter.amount} />
      )}
      {activeTab === "favorites" && <Favorites converter={converter} />}
      {activeTab === "logs" && <Logs />}
    </section>
  );
}
