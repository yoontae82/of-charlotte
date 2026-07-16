import Link from "next/link";
import JewelSwatch from "@/components/JewelSwatch";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { categories } from "@/lib/categories";
import { newProducts, signatureProducts } from "@/lib/products";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-screen min-h-[640px] w-full overflow-hidden">
        <JewelSwatch tone={["#efe3c8", "#b8935f"]} className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/5 to-black/40" />
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <span className="text-white/80 text-[11px] tracking-[0.3em] uppercase mb-5">
            Fine Jewelry, Everyday Light
          </span>
          <h1 className="font-serif text-white text-4xl md:text-6xl leading-tight max-w-3xl">
            일상에 스며드는
            <br />
            은은한 빛, 오브샬롯
          </h1>
          <p className="text-white/85 mt-6 max-w-md text-sm md:text-base leading-relaxed">
            과하지 않은 디테일로 완성한 파인 주얼리.
            <br />
            매일의 순간에 조용히 반짝입니다.
          </p>
          <Link
            href="/collections"
            className="mt-10 inline-block bg-[#faf7f2] text-[#1a1a1a] text-[13px] tracking-[0.15em] uppercase px-8 py-3.5 hover:bg-white transition-colors"
          >
            컬렉션 보기
          </Link>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 text-[11px] tracking-[0.2em] uppercase">
          Scroll
        </div>
      </section>

      {/* Brand statement */}
      <section className="py-24 md:py-32 px-6">
        <Reveal className="max-w-2xl mx-auto text-center">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="비우고, 다시 채운 디자인"
            description="오브샬롯은 불필요한 장식을 덜어내고 소재 본연의 아름다움에 집중합니다. 18K 골드와 정제된 스톤만으로 완성한 주얼리는 시간이 지나도 질리지 않는 균형감을 지닙니다."
          />
        </Reveal>
      </section>

      {/* Category grid */}
      <section className="px-6 md:px-10 pb-24 md:pb-32">
        <Reveal className="mb-12">
          <SectionHeading
            align="left"
            eyebrow="Collections"
            title="카테고리별로 둘러보기"
          />
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-7xl mx-auto">
          {categories.map((category, i) => (
            <Reveal key={category.slug} delay={i * 0.06}>
              <CategoryCard category={category} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* New arrivals */}
      <section className="px-6 md:px-10 pb-24 md:pb-32">
        <Reveal className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4 max-w-7xl mx-auto">
          <SectionHeading align="left" eyebrow="New Arrivals" title="새로 도착한 주얼리" />
          <Link
            href="/collections"
            className="text-[13px] tracking-[0.12em] uppercase border-b border-[#1a1a1a] pb-1 w-fit"
          >
            전체보기
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-7xl mx-auto">
          {newProducts.map((product, i) => (
            <Reveal key={product.slug} delay={i * 0.08}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Signature banner */}
      <section className="relative h-[70vh] min-h-[480px] w-full overflow-hidden">
        <JewelSwatch tone={["#dcd3bd", "#8a7a5c"]} className="absolute inset-0" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <span className="text-white/80 text-[11px] tracking-[0.3em] uppercase mb-5">
            Signature Line
          </span>
          <h2 className="font-serif text-white text-3xl md:text-5xl max-w-2xl leading-tight">
            오브샬롯을 가장 잘 보여주는
            <br />
            시그니처 컬렉션
          </h2>
          <Link
            href="/collections"
            className="mt-9 inline-block border border-white text-white text-[13px] tracking-[0.15em] uppercase px-8 py-3.5 hover:bg-white hover:text-[#1a1a1a] transition-colors"
          >
            자세히 보기
          </Link>
        </div>
      </section>

      {/* Signature products */}
      <section className="px-6 md:px-10 py-24 md:py-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-7xl mx-auto">
          {signatureProducts.map((product, i) => (
            <Reveal key={product.slug} delay={i * 0.08}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Wedding CTA */}
      <section className="bg-[#14120f] py-24 md:py-32 px-6">
        <Reveal className="max-w-2xl mx-auto text-center">
          <SectionHeading
            dark
            eyebrow="Wedding & Couple"
            title="두 사람의 시작을 위한 예물"
            description="오브샬롯의 웨딩 컬렉션은 각인 서비스와 사이즈 조절, 프라이빗 상담을 함께 제공합니다. 특별한 순간을 오브샬롯과 함께 완성해보세요."
          />
          <Link
            href="/collections/wedding"
            className="mt-9 inline-block bg-[#c9a66b] text-[#14120f] text-[13px] tracking-[0.15em] uppercase px-8 py-3.5 hover:bg-[#dcb87d] transition-colors"
          >
            웨딩 컬렉션 보기
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
