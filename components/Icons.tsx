type IconProps = { size?: number; className?: string; style?: React.CSSProperties };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function IconDumbbell({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} style={style}>
      <path d="M4 9v6M2 10.5v3M20 9v6M22 10.5v3" />
      <path d="M7 7v10M17 7v10" />
      <path d="M7 12h10" />
    </svg>
  );
}

export function IconLotus({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} style={style}>
      <path d="M12 21c-4-1.5-7-5-7-9 3 0 5.5 1.6 7 4 1.5-2.4 4-4 7-4 0 4-3 7.5-7 9Z" />
      <path d="M12 12c-1.5-2-1.5-5 0-8 1.5 3 1.5 6 0 8Z" />
      <path d="M12 16c-2-1-3.5-3-4-5.5 2.3.2 4 1.3 4.8 3M12 16c2-1 3.5-3 4-5.5-2.3.2-4 1.3-4.8 3" />
    </svg>
  );
}

export function IconGlove({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} style={style}>
      <path d="M7 12V6.5a1.5 1.5 0 0 1 3 0V11M10 11V5.5a1.5 1.5 0 0 1 3 0V11M13 11V6a1.5 1.5 0 0 1 3 0v6" />
      <path d="M16 9.5a1.5 1.5 0 0 1 3 0V14c0 4-3 7-7 7h-1c-3 0-5-2-5-5v-3.5" />
      <path d="M6 11.5c-1.2 0-2 .9-2 2v1.5" />
    </svg>
  );
}

export function IconPulse({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} style={style}>
      <path d="M3 12h4l2-7 4 14 2-7h6" />
    </svg>
  );
}

export function IconLeaf({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} style={style}>
      <path d="M20 4c0 9-6 15-15 15-.5-9 6-15 15-15Z" />
      <path d="M13 11 6 18" />
    </svg>
  );
}

export function IconTrophy({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} style={style}>
      <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
      <path d="M8 5H5.5A1.5 1.5 0 0 0 4 6.5C4 9 6 10 8 9M16 5h2.5A1.5 1.5 0 0 1 20 6.5c0 2.5-2 3.5-4 2.5" />
      <path d="M12 13v3M9 20h6M9.5 20c0-2 .8-3 2.5-4 1.7 1 2.5 2 2.5 4" />
    </svg>
  );
}

export function IconPin({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} style={style}>
      <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.25" />
    </svg>
  );
}

export function IconPhone({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} style={style}>
      <path d="M5 4h3l1.5 4L7.5 9.5a12 12 0 0 0 7 7L16 14.5l4 1.5v3a1.5 1.5 0 0 1-1.6 1.5C11 20 4 13 4.5 5.6A1.5 1.5 0 0 1 6 4" />
    </svg>
  );
}

export function IconMail({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} style={style}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4.5 7 12 12.5 19.5 7" />
    </svg>
  );
}

export function IconClock({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} style={style}>
      <circle cx="12" cy="12" r="8.25" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function IconUser({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} style={style}>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M4.5 20c1-4 4-6 7.5-6s6.5 2 7.5 6" />
    </svg>
  );
}

export function IconCamera({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} style={style}>
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M8 7 9.5 4.5h5L16 7" />
      <circle cx="12" cy="13.5" r="3.5" />
    </svg>
  );
}

export function IconDocument({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} style={style}>
      <path d="M6.5 3h8L19 6.5V21h-12.5V3Z" />
      <path d="M14.5 3v3.5H19" />
      <path d="M9 12h6M9 15.5h6" />
    </svg>
  );
}

export function IconNewspaper({ size = 24, className, style }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} className={className} style={style}>
      <path d="M4 5h13a2 2 0 0 1 2 2v11.5a1.5 1.5 0 0 1-1.5 1.5H6a2 2 0 0 1-2-2V5Z" />
      <path d="M19 8.5a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-3 0" />
      <path d="M7 8.5h6M7 11.5h6M7 14.5h4" />
    </svg>
  );
}
