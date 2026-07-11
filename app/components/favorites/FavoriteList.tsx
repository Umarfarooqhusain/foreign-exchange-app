import FavoriteRow from "./FavoriteRow";
import { Favorite } from "@/app/types/favorite";

type Props = {
  items: Favorite[];
  onRemove: (id: string) => void;
  onSelect: (base: string, quote: string) => void;
};

export default function FavoriteList({ items, onRemove, onSelect }: Props) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <FavoriteRow
          key={item.id}
          item={item}
          onRemove={onRemove}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
