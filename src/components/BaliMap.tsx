const BALI =
  "M14.5 40.6L63.8 29.0L136.3 43.5L188.5 37.7L205.9 23.2L237.8 14.5L275.5 29.0L324.8 55.1L350.9 72.5L377.0 89.9L385.7 107.3L368.3 124.7L345.1 139.2L327.7 145.0L295.8 153.7L266.8 171.1L255.2 191.4L243.6 211.7L246.5 223.3L237.8 237.8L208.8 234.9L205.9 220.4L226.2 214.6L229.1 200.1L217.5 179.8L203.0 171.1L165.3 145.0L92.8 107.3L34.8 78.3Z";

/** Bali drawn as one filled shape, with a pulse on Ubud. */
export default function BaliMap({ label, place }: { label: string; place: string }) {
  return (
    <svg viewBox="0 0 400 252" role="img" aria-label={label} className="w-full max-w-[360px]">
      <path d={BALI} fill="var(--color-wine-deep)" />
      <circle cx="255" cy="139" r="16" fill="var(--color-accent-hi)" opacity="0.25" className="motion-reduce:hidden">
        <animate attributeName="r" values="8;24;8" dur="3.2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.5;0;0.5" dur="3.2s" repeatCount="indefinite" />
      </circle>
      <circle cx="255" cy="139" r="6" fill="var(--color-accent-hi)" />
      <text x="268" y="126" fill="var(--color-ink)" fontSize="22" style={{ fontFamily: "var(--font-display)" }}>
        {place}
      </text>
    </svg>
  );
}
