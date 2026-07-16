"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { categories } from "@/lib/categories";
import { siteConfig } from "@/lib/site";

const navLinks = [
  { href: "/collections", label: "컬렉션" },
  { href: "/about", label: "브랜드" },
  { href: "/contact", label: "문의" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? "bg-[#faf7f2]/95 backdrop-blur-sm border-b border-[#e5ddcd] py-4"
          : "bg-transparent py-7"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        <div className="flex items-center justify-self-start">
          <button
            className="md:hidden text-xs tracking-widest uppercase text-[#1a1a1a]"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? "닫기" : "메뉴"}
          </button>

          <nav className="hidden md:flex items-center gap-8 text-[13px] tracking-[0.12em] uppercase text-[#1a1a1a]">
            {navLinks.slice(0, 1).map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-[#b8935f] transition-colors">
                {link.label}
              </Link>
            ))}
            <div className="group relative">
              <span className="hover:text-[#b8935f] transition-colors cursor-default">카테고리</span>
              <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-300 absolute top-full left-1/2 -translate-x-1/2 pt-6">
                <div className="bg-[#fffdf9] border border-[#e5ddcd] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.15)] px-6 py-5 flex flex-col gap-3 min-w-[180px]">
                  {categories.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/collections/${c.slug}`}
                      className="text-[#1a1a1a] normal-case tracking-normal text-sm hover:text-[#b8935f] whitespace-nowrap"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>
        </div>

        <Link
          href="/"
          className="font-serif text-xl sm:text-2xl md:text-[26px] tracking-[0.18em] text-[#1a1a1a] justify-self-center whitespace-nowrap"
        >
          OF CHARLOTTE
        </Link>

        <div className="flex items-center gap-8 justify-self-end">
          <nav className="hidden md:flex items-center gap-8 text-[13px] tracking-[0.12em] uppercase text-[#1a1a1a]">
            {navLinks.slice(1).map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-[#b8935f] transition-colors">
                {link.label}
              </Link>
            ))}
          </nav>

          <a
            href={siteConfig.kakaoChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block text-[13px] tracking-[0.12em] uppercase border border-[#1a1a1a] px-5 py-2 hover:bg-[#1a1a1a] hover:text-[#faf7f2] transition-colors"
          >
            카카오 상담
          </a>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden mt-6 px-6 pb-6 flex flex-col gap-4 text-sm tracking-wide text-[#1a1a1a]">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          <div className="h-px bg-[#e5ddcd] my-1" />
          {categories.map((c) => (
            <Link key={c.slug} href={`/collections/${c.slug}`} onClick={() => setMenuOpen(false)}>
              {c.name}
            </Link>
          ))}
          <div className="h-px bg-[#e5ddcd] my-1" />
          <a href={siteConfig.kakaoChannelUrl} target="_blank" rel="noopener noreferrer">
            카카오 상담
          </a>
        </div>
      )}
    </header>
  );
}
