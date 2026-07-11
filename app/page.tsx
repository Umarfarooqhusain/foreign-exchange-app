"use client";

import Header from "@/app/components/layout/Header";
import MarketTicker from "@/app/components/layout/MarketTicker";

import Converter from "@/app/components/converter/Converter";
import Tabs from "@/app/components/tabs/Tabs";

import useConverter from "@/app/hooks/useConverter";

export default function HomePage() {
  const converter = useConverter();

  return (
    <main className="min-h-screen bg-black text-white">
      <Header />

      <MarketTicker />

      <section className="mx-auto max-w-5xl px-4 py-8">
        <Converter converter={converter} />

        <Tabs converter={converter} />
      </section>
    </main>
  );
}
