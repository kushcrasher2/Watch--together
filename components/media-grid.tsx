import { PosterCard } from "./poster-card";
import type { Title } from "@/lib/types";

export function MediaGrid({ items }: { items: Title[] }) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6">
      {items.map((item) => (
        <PosterCard key={`${item.media_type ?? "x"}-${item.id}`} item={item} />
      ))}
    </div>
  );
}