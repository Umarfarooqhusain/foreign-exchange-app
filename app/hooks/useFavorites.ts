"use client";

import useLocalStorage from "@/app/hooks/useLocalStorage";
import { Favorite } from "@/app/types/favorite";

export default function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage<Favorite[]>(
    "fx-favorites",
    [],
  );

  const addFavorite = (base: string, quote: string) => {
    const exists = favorites.find(
      (item) => item.base === base && item.quote === quote,
    );

    if (exists) return;

    setFavorites([
      ...favorites,
      {
        id: crypto.randomUUID(),
        base,
        quote,
      },
    ]);
  };

  const removeFavorite = (id: string) => {
    setFavorites(favorites.filter((item) => item.id !== id));
  };

  return {
    favorites,
    addFavorite,
    removeFavorite,
  };
}
