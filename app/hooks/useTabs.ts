"use client";

import { useEffect, useState } from "react";
import { TabType } from "@/app/constants/tabs";

const STORAGE_KEY = "fx-active-tab";

export default function useTabs() {
  const [activeTab, setActiveTab] = useState<TabType>("history");

  // Load saved tab
  useEffect(() => {
    const savedTab = localStorage.getItem(STORAGE_KEY);

    if (savedTab) {
      setActiveTab(savedTab as TabType);
    }
  }, []);

  // Save active tab
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, activeTab);
  }, [activeTab]);

  return {
    activeTab,
    setActiveTab,
  };
}
