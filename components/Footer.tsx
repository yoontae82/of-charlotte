import Link from "next/link";
import { categories } from "@/lib/categories";
import { siteConfig } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-[#14120f] text-[#e9e2d3]">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-1">
          <p className="font-serif text-2xl tracking-[0.18em] mb-4">OF CHARLOTTE</p>
          <p className="text-sm text-[#9c9484] leading-relaxed">
            일상 속에서 은은하게 빛나는 순간을 만드는
            <br />
            파인 주얼리 브랜드, 오브샬롯.
          </p>
        </div>

        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#9c9484] mb-4">카테고리</p>
          <ul className="flex flex-col gap-3 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/collections/${c.slug}`} className="hover:text-[#c9a66b] transition-colors">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#9c9484] mb-4">브랜드</p>
          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <Link href="/about" className="hover:text-[#c9a66b] transition-colors">브랜드 스토리</Link>
            </li>
            <li>
              <Link href="/collections" className="hover:text-[#c9a66b] transition-colors">전체 컬렉션</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#c9a66b] transition-colors">문의하기</Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#9c9484] mb-4">고객 상담</p>
          <ul className="flex flex-col gap-3 text-sm text-[#c8c0ac]">
            <li>평일 10:00 – 18:00 (주말 · 공휴일 휴무)</li>
            <li>
              <a
                href={siteConfig.kakaoChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#c9a66b] transition-colors"
              >
                카카오톡 채널 상담
              </a>
            </li>
            <li>{siteConfig.email}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#2a2720]">
        <div className="mx-auto max-w-7xl px-6 md:px-10 py-6 flex flex-col gap-2 text-[11px] tracking-wide text-[#7d7666]">
          <p>
            상호 {siteConfig.brandNameKo} · 대표 {siteConfig.representative} · 사업자등록번호{" "}
            {siteConfig.businessNumber}
          </p>
          <p>{siteConfig.address}</p>
          <p>&copy; {new Date().getFullYear()} {siteConfig.brandNameEn}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
