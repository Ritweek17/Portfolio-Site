/**
 * Project identity vector marks informed by actual project websites and color palettes.
 * Supports both `currentColor` (for vibrant circular radial menu buttons) and
 * `variant="brand"` (for project showcases and editorial headers).
 */

/** ClearFiling — Clean architectural CF monogram inspired by ClearFiling's royal-blue identity */
export function ClearFilingMark({ className = "h-5 w-5", variant = "mono" }) {
  if (variant === "brand") {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" rx="8" fill="#1D4ED8" />
        <rect
          x="2.75"
          y="2.75"
          width="26.5"
          height="26.5"
          rx="7.25"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.2"
        />
        <text
          x="16"
          y="20.4"
          textAnchor="middle"
          fill="#FFFFFF"
          style={{
            fontFamily: "var(--font-sans-body)",
            fontSize: "12.5px",
            fontWeight: 800,
            letterSpacing: "-0.04em",
          }}
        >
          CF
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect
        x="3.2"
        y="3.2"
        width="17.6"
        height="17.6"
        rx="4.8"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeOpacity="0.65"
      />
      <text
        x="12"
        y="15.3"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: "var(--font-sans-body)",
          fontSize: "9.4px",
          fontWeight: 800,
          letterSpacing: "-0.04em",
        }}
      >
        CF
      </text>
    </svg>
  );
}

/** MeowMaze — Playful cat-ear crest + 2x2 colored logic puzzle board inspired by meowmaze-ruby.vercel.app */
export function MeowMazeMark({ className = "h-5 w-5", variant = "mono" }) {
  if (variant === "brand") {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        {/* Cat ears silhouette */}
        <path
          d="M7.5 11.2 L8.2 4.6 L13.4 8.4 C14.2 8.1 15.1 8 16 8 C16.9 8 17.8 8.1 18.6 8.4 L23.8 4.6 L24.5 11.2"
          stroke="#7C5CFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* 2x2 logic puzzle board with MeowMaze region colors */}
        <rect x="6.5" y="10.5" width="8.6" height="8.6" rx="2.4" fill="#EAB308" />
        <rect x="16.9" y="10.5" width="8.6" height="8.6" rx="2.4" fill="#22C55E" />
        <rect x="6.5" y="20.9" width="8.6" height="8.6" rx="2.4" fill="#EF4444" />
        <rect x="16.9" y="20.9" width="8.6" height="8.6" rx="2.4" fill="#3B82F6" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      {/* Cat ears crest */}
      <path
        d="M5.8 9.2 L6.4 4.2 L10.2 7.1 C10.8 6.9 11.4 6.8 12 6.8 C12.6 6.8 13.2 6.9 13.8 7.1 L17.6 4.2 L18.2 9.2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* 2x2 logic grid tiles */}
      <rect x="5.4" y="9.4" width="5.8" height="5.4" rx="1.4" fill="currentColor" fillOpacity="0.95" />
      <rect x="12.8" y="9.4" width="5.8" height="5.4" rx="1.4" fill="currentColor" fillOpacity="0.58" />
      <rect x="5.4" y="16.2" width="5.8" height="5.4" rx="1.4" fill="currentColor" fillOpacity="0.58" />
      <rect x="12.8" y="16.2" width="5.8" height="5.4" rx="1.4" fill="currentColor" fillOpacity="0.95" />
    </svg>
  );
}

/** Personal Developer Portfolio — Custom RD architectural monogram */
export function RitweekPortfolioMark({ className = "h-5 w-5", variant = "mono" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="9.4"
        fill={variant === "brand" ? "#151D29" : "none"}
        stroke={variant === "brand" ? "#7D9AB6" : "currentColor"}
        strokeWidth="1.4"
        strokeOpacity={variant === "brand" ? "0.9" : "0.45"}
      />
      <text
        x="12"
        y="15.3"
        textAnchor="middle"
        fill={variant === "brand" ? "#F0EAE0" : "currentColor"}
        style={{
          fontFamily: "var(--font-wordmark-condensed)",
          fontSize: "10.2px",
          fontWeight: 900,
          letterSpacing: "-0.02em",
        }}
      >
        RD
      </text>
    </svg>
  );
}

/** Amazon Clone — Clean storefront shopping tote mark */
export function AmazonCloneMark({ className = "h-5 w-5", variant = "mono" }) {
  if (variant === "brand") {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" rx="8" fill="#D97706" />
        <path
          d="M9.5 12.2 H22.5 L23.5 23.2 C23.6 24.2 22.8 25 21.8 25 H10.2 C9.2 25 8.4 24.2 8.5 23.2 L9.5 12.2 Z"
          stroke="#FFFFFF"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M12.7 12.2 V10.3 C12.7 8.4 14.2 7 16 7 C17.8 7 19.3 8.4 19.3 10.3 V12.2"
          stroke="#FFFFFF"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M13.2 17.5 C14.2 19 17.8 19 18.8 17.5"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M6.2 8.8 H17.8 L18.8 18.8 C18.9 19.7 18.2 20.5 17.3 20.5 H6.7 C5.8 20.5 5.1 19.7 5.2 18.8 L6.2 8.8 Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9.1 8.8 V7.1 C9.1 5.4 10.4 4.1 12 4.1 C13.6 4.1 14.9 5.4 14.9 7.1 V8.8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M9.6 13.6 C10.4 14.8 13.6 14.8 14.4 13.6"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </svg>
  );
}
