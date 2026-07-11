import {
  destinationIdentity,
  type LogoConcept,
  type LogoTone,
  type LogoVariant,
} from "@/data/destination-identity";

type DestinationLogoProps = {
  variant?: LogoVariant;
  concept?: LogoConcept;
  tone?: LogoTone;
  className?: string;
  decorative?: boolean;
};

function MarkSvg({
  concept,
  tone,
  size,
}: {
  concept: LogoConcept;
  tone: LogoTone;
  size: number;
}) {
  const onDark = tone === "on-dark";
  // Cycladic charcoal ink, deep Aegean blue accent, soft limestone — Mykonos.
  const ink = onDark ? "#f7f4ef" : "#1c2429";
  const accent = onDark ? "#8eb4d4" : "#2f5f86";
  const soft = onDark ? "rgba(247, 244, 239, 0.34)" : "#e8e2d6";

  if (concept === "harbour-arch") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        <rect x="1" y="1" width="38" height="38" rx="10" stroke={soft} strokeWidth="1.25" />
        <path
          d="M11 28.5V16.5c0-4.6 4-8.3 9-8.3s9 3.7 9 8.3v12"
          stroke={ink}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M8.5 31.2c3-1.8 6.2-2.7 11.5-2.7s8.5.9 11.5 2.7"
          stroke={accent}
          strokeWidth="1.55"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (concept === "cycladic-wall") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        <rect x="1" y="1" width="38" height="38" rx="10" stroke={soft} strokeWidth="1.25" />
        <path
          d="M10 27c2.2-7.2 5.8-11.5 10-11.5S27.8 19.8 30 27"
          stroke={ink}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M14 27V18.5M26 27V18.5"
          stroke={ink}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M8.8 31c2.8-1.5 5.2-1.5 7.2 0s4.4 1.5 7.2 0 4.4-1.5 7.2 0"
          stroke={accent}
          strokeWidth="1.45"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Active concept: windmill-m — restrained sail blades reading as a quiet M.
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="1" y="1" width="38" height="38" rx="10" stroke={soft} strokeWidth="1.25" />
      {/* Tower */}
      <path
        d="M18.2 29.5V17.2h3.6V29.5"
        stroke={ink}
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Sail cross forming a subtle M silhouette */}
      <path
        d="M12.2 12.8 20 17.1l7.8-4.3"
        stroke={ink}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 17.1V10.4"
        stroke={ink}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d="M14.5 21.2 20 17.1l5.5 4.1"
        stroke={accent}
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Aegean waterline */}
      <path
        d="M9 31.4c2.6-1.5 4.6-1.5 6.2 0 1.6 1.5 3.6 1.5 6.2 0 2.6-1.5 4.6-1.5 6.2 0"
        stroke={accent}
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * World 2.0 destination wordmark for Mykonos Shore Excursions.
 * HTML text for accessibility + inline SVG mark. MYKONOS remains dominant.
 */
export function DestinationLogo({
  variant = "full",
  concept = destinationIdentity.logoConcept,
  tone = "default",
  className = "",
  decorative = false,
}: DestinationLogoProps) {
  const { destination, descriptor, strapline, accessibleName } = destinationIdentity;
  const onDark = tone === "on-dark";
  const markSize = variant === "mark" ? 32 : variant === "compact" ? 32 : 34;
  const accent = onDark ? "#8eb4d4" : "#2f5f86";

  if (variant === "mark") {
    return (
      <span
        className={`inline-flex items-center justify-center ${className}`}
        {...(decorative
          ? { "aria-hidden": true }
          : { role: "img", "aria-label": accessibleName })}
      >
        <MarkSvg concept={concept} tone={tone} size={markSize} />
      </span>
    );
  }

  const titleClass = onDark ? "text-white" : "text-coastal-900";
  const descriptorClass = onDark ? "text-white/75" : "text-coastal-700";

  return (
    <span
      className={`inline-flex items-center gap-1.5 min-w-0 sm:gap-2 ${className}`}
      {...(decorative ? { "aria-hidden": true } : {})}
    >
      <MarkSvg concept={concept} tone={tone} size={markSize} />
      <span className="min-w-0 leading-none">
        <span
          className={`block font-display text-[1.05rem] font-semibold tracking-[0.04em] uppercase sm:text-[1.125rem] ${titleClass}`}
        >
          {destination}
        </span>
        <span
          className={`mt-0.5 block text-[0.62rem] font-semibold uppercase tracking-[0.14em] sm:text-[0.68rem] ${descriptorClass}`}
        >
          {descriptor}
        </span>
        {variant === "full" && strapline ? (
          <span
            className="mt-1 block text-[0.625rem] font-medium uppercase tracking-[0.12em] sm:text-[0.65rem]"
            style={{ letterSpacing: "0.12em", color: accent }}
          >
            {strapline}
          </span>
        ) : null}
      </span>
    </span>
  );
}
