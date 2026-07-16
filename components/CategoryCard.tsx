import Link from "next/link";
import JewelSwatch from "./JewelSwatch";
import { Category } from "@/lib/types";

export default function CategoryCard({ category }: { category: Category }) {
  return (
    <Link href={`/collections/${category.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden">
        <JewelSwatch
          tone={category.tone}
          className="w-full h-full transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <p className="text-[11px] tracking-[0.15em] uppercase text-white/80">{category.englishName}</p>
          <p className="font-serif text-xl mt-1">{category.name}</p>
        </div>
      </div>
    </Link>
  );
}
