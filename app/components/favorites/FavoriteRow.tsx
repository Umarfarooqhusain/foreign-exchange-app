import { Favorite } from "@/app/types/favorite";

type Props = {
  item: Favorite;
  onRemove: (id: string) => void;
  onSelect: (base: string, quote: string) => void;
};

export default function FavoriteRow({ item, onRemove, onSelect }: Props) {
  return (
    <div
      className="
        flex
        items-center
        justify-between
        rounded-2xl
        border
        border-neutral-600
        bg-neutral-700
        p-4
        transition
        hover:border-lime-500
        "
    >
      <button
        onClick={() => onSelect(item.base, item.quote)}
        className="text-left"
      >
        <p className="font-medium">
          {item.base}/{item.quote}
        </p>

        <p className="text-sm text-neutral-500">Load this pair</p>
      </button>

      <button onClick={() => onRemove(item.id)} className="text-red-500">
        Remove
      </button>
    </div>
  );
}
