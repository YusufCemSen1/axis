type LogoProps = {
  variant?: "mark" | "full";
  size?: number;
  className?: string;
};

export function LogoMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <line x1="22" y1="22" x2="78" y2="78" stroke="#94a3b8" strokeWidth="16" strokeLinecap="round" />
      <line x1="78" y1="22" x2="22" y2="78" stroke="#3CC8C8" strokeWidth="16" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ variant = "full", size = 40, className = "" }: LogoProps) {
  if (variant === "mark") {
    return <LogoMark size={size} className={className} />;
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <LogoMark size={size} />
      <div className="leading-none">
        <div
          className="font-black tracking-wide"
          style={{ fontSize: size * 0.42, color: "inherit" }}
        >
          AXIS
        </div>
        <div
          className="uppercase"
          style={{
            fontSize: size * 0.18,
            letterSpacing: "0.18em",
            color: "var(--axis-gray)",
          }}
        >
          training studio
        </div>
      </div>
    </div>
  );
}
