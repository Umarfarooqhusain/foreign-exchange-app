"use client";

import { useState } from "react";
import Image from "next/image";
import downIcon from "../../../public/images/icon-chevron-down.svg";
import { tabs } from "@/app/constants/tabs";
import { TabType } from "@/app/constants/tabs";

type Props = {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
};

export default function TabDropdown({ activeTab, setActiveTab }: Props) {
  const [open, setOpen] = useState(false);

  const active = tabs.find((tab) => tab.id === activeTab);

  return (
    <div className="relative md:hidden">
      <button
        onClick={() => setOpen(!open)}
        className="
          flex
          h-12
          w-full
          items-center
          justify-between
          rounded-xl
          border
          border-neutral-400
          bg-[#1d1d1f]
          px-4
          text-[13px]
          uppercase
          tracking-[2px]
          text-white
          mb-5
        "
      >
        <span>{active?.label}</span>

        <Image src={downIcon} alt="" width={18} height={18} />
      </button>

      {open && (
        <div
          className="
            absolute
            left-0
            right-0
            top-14
            z-50
            overflow-hidden
            rounded-xl
            border
            border-neutral-600
            bg-[#232325]
          "
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setOpen(false);
              }}
              className={`
                flex
                w-full
                px-4
                py-3
                text-left
                text-[13px]
                uppercase
                tracking-[2px]
                transition

                ${
                  activeTab === tab.id
                    ? "bg-lime-400 text-black"
                    : "text-white hover:bg-neutral-700"
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
