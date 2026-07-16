interface JewelSwatchProps {
  tone: [string, string];
  className?: string;
  label?: string;
}

export default function JewelSwatch({ tone, className = "", label }: JewelSwatchProps) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(135deg, ${tone[0]} 0%, ${tone[1]} 55%, ${tone[0]} 100%)`,
      }}
    >
      <div
        className="absolute inset-0 opacity-40 mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.6), transparent 45%), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.35), transparent 40%)",
        }}
      />
      <div className="absolute inset-0 border border-black/5" />
      {label && (
        <span className="absolute bottom-3 left-3 text-[10px] tracking-[0.2em] uppercase text-black/40">
          {label}
        </span>
      )}
    </div>
  );
}
