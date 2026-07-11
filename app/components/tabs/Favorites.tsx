"use client";
import { findCurrency } from "@/app/utils/findCurrency";
import useFavorites from "@/app/hooks/useFavorites";
import FavoriteList from "@/app/components/favorites/FavoriteList";
import { ConverterData } from "@/app/types/converter";

type Props = {
  converter: ConverterData;
};

export default function Favorites({ converter }: Props) {
  const { favorites, removeFavorite } = useFavorites();

  const loadPair = (base: string, quote: string) => {
    const baseCurrency = findCurrency(base);
    const quoteCurrency = findCurrency(quote);

    if (!baseCurrency || !quoteCurrency) {
      return;
    }

    converter.setSendCurrency(baseCurrency);
    converter.setReceiveCurrency(quoteCurrency);
  };
  if (!favorites.length) {
    return (
      <div
        className="
          rounded-2xl
          border
          border-neutral-600
          bg-neutral-700
          py-10
          text-center
        "
      >
        <p
          className="
            text-[12px]
            uppercase
            tracking-[1px]
            text-neutral-200
          "
        >
          No favorite pairs yet
        </p>
      </div>
    );
  }

  return (
    <FavoriteList
      items={favorites}
      onRemove={removeFavorite}
      onSelect={loadPair}
    />
  );
}
