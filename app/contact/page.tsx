"use client";

import { FormEvent, useState } from "react";
import Reveal from "@/components/Reveal";
import { siteConfig } from "@/lib/site";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 md:pt-40 pb-24 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[11px] tracking-[0.25em] uppercase text-[#a08c63]">
            Contact
          </span>
          <h1 className="font-serif text-3xl md:text-5xl text-[#1a1a1a] mt-3">문의하기</h1>
          <p className="text-[#6b6455] text-sm mt-4">
            제품, 주문 제작, 각인 서비스에 대해 궁금하신 점을 남겨주시면
            <br className="hidden md:block" />
            영업일 기준 1–2일 내로 답변드립니다.
          </p>
        </div>

        <Reveal className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          <a
            href={siteConfig.kakaoChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#d8cdb5] hover:border-[#1a1a1a] transition-colors px-6 py-5 text-center"
          >
            <p className="text-sm font-medium text-[#1a1a1a]">카카오톡 채널 상담</p>
            <p className="text-xs text-[#8a8272] mt-1">pf.kakao.com/_xgxaFRj</p>
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="border border-[#d8cdb5] hover:border-[#1a1a1a] transition-colors px-6 py-5 text-center"
          >
            <p className="text-sm font-medium text-[#1a1a1a]">이메일 문의</p>
            <p className="text-xs text-[#8a8272] mt-1">{siteConfig.email}</p>
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          {submitted ? (
            <div className="border border-[#e5ddcd] px-8 py-16 text-center">
              <p className="font-serif text-2xl text-[#1a1a1a] mb-3">문의가 접수되었습니다</p>
              <p className="text-sm text-[#6b6455]">
                남겨주신 연락처로 영업일 기준 1–2일 내에 답변드리겠습니다.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs tracking-[0.1em] uppercase text-[#8a8272] mb-2">
                    이름
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full border border-[#d8cdb5] bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-[#1a1a1a] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-[0.1em] uppercase text-[#8a8272] mb-2">
                    연락처
                  </label>
                  <input
                    required
                    type="tel"
                    className="w-full border border-[#d8cdb5] bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-[#1a1a1a] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs tracking-[0.1em] uppercase text-[#8a8272] mb-2">
                  이메일
                </label>
                <input
                  required
                  type="email"
                  className="w-full border border-[#d8cdb5] bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-[#1a1a1a] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs tracking-[0.1em] uppercase text-[#8a8272] mb-2">
                  문의 유형
                </label>
                <select className="w-full border border-[#d8cdb5] bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-[#1a1a1a] transition-colors">
                  <option>제품 문의</option>
                  <option>주문 제작 · 각인</option>
                  <option>웨딩 · 커플 상담</option>
                  <option>기타</option>
                </select>
              </div>

              <div>
                <label className="block text-xs tracking-[0.1em] uppercase text-[#8a8272] mb-2">
                  문의 내용
                </label>
                <textarea
                  required
                  rows={5}
                  className="w-full border border-[#d8cdb5] bg-transparent px-4 py-3 text-sm focus:outline-none focus:border-[#1a1a1a] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="mt-2 bg-[#1a1a1a] text-[#faf7f2] text-[13px] tracking-[0.15em] uppercase px-8 py-4 hover:bg-[#333] transition-colors"
              >
                문의 보내기
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </div>
  );
}
