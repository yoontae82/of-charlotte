"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { categories } from "@/lib/categories";
import { products } from "@/lib/products";
import { CategorySlug } from "@/lib/types";

export default function CollectionsPage() {
  const [active, setActive] = useState<CategorySlug | "all">("all");

  const filtered = useMemo(
    () => (active === "all" ? products : products.filter((p) => p.category === active)),
    [active]
  );

  return (
    <div className="pt-32 md:pt-40 pb-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[11px] tracking-[0.25em] uppercase text-[#a08c63]">
            Full Collection
          </span>
          <h1 className="font-serif text-3xl md:text-5xl text-[#1a1a1a] mt-3">전체 컬렉션</h1>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-14">
          <button
            onClick={() => setActive("all")}
            className={`text-[12px] tracking-[0.1em] uppercase px-5 py-2 border transition-colors ${
              active === "all"
                ? "bg-[#1a1a1a] text-[#faf7f2] border-[#1a1a1a]"
                : "border-[#d8cdb5] text-[#5a5346] hover:border-[#1a1a1a]"
            }`}
          >
            전체
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              onClick={() => setActive(c.slug)}
              className={`text-[12px] tracking-[0.1em] uppercase px-5 py-2 border transition-colors ${
                active === c.slug
                  ? "bg-[#1a1a1a] text-[#faf7f2] border-[#1a1a1a]"
                  : "border-[#d8cdb5] text-[#5a5346] hover:border-[#1a1a1a]"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {filtered.map((product, i) => (
            <Reveal key={product.slug} delay={(i % 4) * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-[#8a8272] py-20">해당 카테고리의 제품이 곧 준비됩니다.</p>
        )}
      </div>
    </div>
  );
}
