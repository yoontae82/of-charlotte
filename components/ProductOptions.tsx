"use client";

import { useState } from "react";
import { ProductOption } from "@/lib/types";

export default function ProductOptions({ options }: { options: ProductOption[] }) {
  const [selected, setSelected] = useState<Record<string, string>>(() =>
    Object.fromEntries(options.map((o) => [o.name, o.choices[0]]))
  );

  return (
    <div className="flex flex-col gap-5 border-t border-[#e5ddcd] pt-6 mb-6">
      {options.map((option) => (
        <div key={option.name}>
          <p className="text-xs tracking-[0.1em] uppercase text-[#8a8272] mb-2.5">
            {option.name}
          </p>
          <div className="flex flex-wrap gap-2">
            {option.choices.map((choice) => (
              <button
                key={choice}
                type="button"
                onClick={() => setSelected((prev) => ({ ...prev, [option.name]: choice }))}
                className={`text-[13px] px-4 py-2 border transition-colors ${
                  selected[option.name] === choice
                    ? "border-[#1a1a1a] bg-[#1a1a1a] text-[#faf7f2]"
                    : "border-[#d8cdb5] text-[#5a5346] hover:border-[#1a1a1a]"
                }`}
              >
                {choice}
              </button>
            ))}
          </div>
        </div>
      ))}
      <p className="text-xs text-[#a08c63]">
        * 옵션 선택 후 문의 시 함께 안내해주시면 정확히 확인해드립니다.
      </p>
    </div>
  );
}
