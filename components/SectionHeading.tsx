interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <div className={`flex flex-col ${alignClass} gap-3`}>
      {eyebrow && (
        <span
          className={`text-[11px] tracking-[0.25em] uppercase ${
            dark ? "text-[#c9a66b]" : "text-[#a08c63]"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-serif text-3xl md:text-4xl ${dark ? "text-[#faf7f2]" : "text-[#1a1a1a]"}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`max-w-xl text-sm leading-relaxed ${dark ? "text-[#c8c0ac]" : "text-[#6b6455]"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
