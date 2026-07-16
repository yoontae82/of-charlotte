import Image from "next/image";
import Link from "next/link";
import JewelSwatch from "./JewelSwatch";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 768px) 25vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <JewelSwatch
            tone={product.tone}
            className="w-full h-full transition-transform duration-700 group-hover:scale-105"
          />
        )}
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-[#faf7f2] text-[#1a1a1a] text-[10px] tracking-[0.15em] uppercase px-3 py-1.5">
            New
          </span>
        )}
      </div>
      <div className="mt-4 flex flex-col gap-1">
        <p className="text-[11px] tracking-[0.15em] uppercase text-[#a08c63]">{product.englishName}</p>
        <p className="text-[15px] text-[#1a1a1a]">{product.name}</p>
        <p className="text-[14px] text-[#6b6455]">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
