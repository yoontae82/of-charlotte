import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JewelSwatch from "@/components/JewelSwatch";
import ProductCard from "@/components/ProductCard";
import ProductOptions from "@/components/ProductOptions";
import Reveal from "@/components/Reveal";
import { getCategory } from "@/lib/categories";
import { formatPrice, getProduct, getProductsByCategory, products } from "@/lib/products";
import { siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = getProductsByCategory(product.category).filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <div className="pt-28 md:pt-36 pb-24 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="text-[12px] tracking-[0.1em] uppercase text-[#a08c63] mb-8 flex gap-2 items-center">
          <Link href="/collections" className="hover:text-[#1a1a1a]">컬렉션</Link>
          <span>/</span>
          {category && (
            <Link href={`/collections/${category.slug}`} className="hover:text-[#1a1a1a]">
              {category.name}
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          <Reveal>
            <div className="aspect-square relative overflow-hidden">
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  priority
                  className="object-cover"
                />
              ) : (
                <JewelSwatch tone={product.tone} className="w-full h-full" />
              )}
              {product.isNew && (
                <span className="absolute top-4 left-4 bg-[#faf7f2] text-[#1a1a1a] text-[10px] tracking-[0.15em] uppercase px-3 py-1.5">
                  New
                </span>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#a08c63] mb-3">
              {product.englishName}
            </p>
            <h1 className="font-serif text-3xl md:text-4xl text-[#1a1a1a] mb-4">{product.name}</h1>
            <p className="text-xl text-[#1a1a1a] mb-6">{formatPrice(product.price)}</p>
            <p className="text-[#5a5346] leading-relaxed mb-8">{product.detail}</p>

            <div className="border-t border-[#e5ddcd] pt-6 mb-8">
              <dl className="flex flex-col gap-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#8a8272]">소재</dt>
                  <dd className="text-[#1a1a1a]">{product.material}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#8a8272]">카테고리</dt>
                  <dd className="text-[#1a1a1a]">{category?.name}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#8a8272]">제작</dt>
                  <dd className="text-[#1a1a1a]">주문 후 5–7 영업일</dd>
                </div>
              </dl>
            </div>

            {product.options && product.options.length > 0 && (
              <ProductOptions options={product.options} />
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact"
                className="flex-1 text-center bg-[#1a1a1a] text-[#faf7f2] text-[13px] tracking-[0.15em] uppercase px-8 py-4 hover:bg-[#333] transition-colors"
              >
                구매 문의하기
              </Link>
              <a
                href={siteConfig.kakaoChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center border border-[#1a1a1a] text-[13px] tracking-[0.15em] uppercase px-8 py-4 hover:bg-[#1a1a1a] hover:text-[#faf7f2] transition-colors"
              >
                카카오 상담
              </a>
            </div>
          </Reveal>
        </div>

        {product.detailImages && product.detailImages.length > 0 && (
          <Reveal className="mt-24 max-w-3xl mx-auto flex flex-col">
            {product.detailImages.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element -- variable-height composited image, dimensions unknown ahead of time
              <img
                key={src}
                src={src}
                alt={`${product.name} 상세 이미지 ${i + 1}`}
                loading="lazy"
                className="w-full h-auto block"
              />
            ))}
          </Reveal>
        )}

        {related.length > 0 && (
          <div className="mt-28">
            <h2 className="font-serif text-2xl text-[#1a1a1a] mb-8">함께 어울리는 제품</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
