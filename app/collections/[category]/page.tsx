import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { categories, getCategory } from "@/lib/categories";
import { getProductsByCategory } from "@/lib/products";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categorySlug } = await params;
  const category = getCategory(categorySlug);
  if (!category) notFound();

  const items = getProductsByCategory(category.slug);

  return (
    <div className="pt-32 md:pt-40 pb-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6">
          <Link href="/collections" className="text-[12px] tracking-[0.1em] uppercase text-[#a08c63] hover:text-[#1a1a1a]">
            &larr; 전체 컬렉션
          </Link>
        </div>
        <div className="text-center mb-14">
          <span className="text-[11px] tracking-[0.25em] uppercase text-[#a08c63]">
            {category.englishName}
          </span>
          <h1 className="font-serif text-3xl md:text-5xl text-[#1a1a1a] mt-3">{category.name}</h1>
          <p className="text-[#6b6455] text-sm mt-4 max-w-md mx-auto">{category.description}</p>
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {items.map((product, i) => (
              <Reveal key={product.slug} delay={(i % 4) * 0.06}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="text-center text-[#8a8272] py-20">해당 카테고리의 제품이 곧 준비됩니다.</p>
        )}
      </div>
    </div>
  );
}
