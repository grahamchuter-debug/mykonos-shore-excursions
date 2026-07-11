import {
  type EditorialBadge as EditorialBadgeType,
  editorialBadgeLabels,
  isPublicBadge,
} from "@/data/badges";
import { signatureTour } from "@/data/signature-tour";

type EditorialBadgeProps = {
  badge: EditorialBadgeType;
  /** Override the default label text. */
  label?: string;
  className?: string;
};

/**
 * A small Aegean-accented compass/seal mark for the Signature Tour tier.
 * Deliberately restrained — no gradient, no emoji, no oversized gold.
 */
function SignatureSeal({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="8" cy="8" r="6" />
      <path d="M8 4.4l1 2.6 2.6 1-2.6 1-1 2.6-1-2.6-2.6-1 2.6-1z" />
    </svg>
  );
}

/**
 * Reusable editorial badge covering the World 2.0 hierarchy for Mykonos.
 *
 * Uses `isPublicBadge` for customer-facing tiers. Signature Tour only renders
 * when `signatureTour.enabled` is true (currently false at launch).
 */
export function EditorialBadge({ badge, label, className = "" }: EditorialBadgeProps) {
  if (badge === "signature-tour") {
    if (!signatureTour.enabled) return null;
  } else if (!isPublicBadge(badge)) {
    return null;
  }

  const text = label ?? editorialBadgeLabels[badge];

  if (badge === "signature-tour") {
    return (
      <span className={`badge-signature ${className}`}>
        <SignatureSeal className="h-3.5 w-3.5 text-coastal-600" />
        <span>{text}</span>
      </span>
    );
  }

  if (badge === "editors-choice") {
    return (
      <span className={`badge-editors-choice ${className}`}>
        <span>{text}</span>
      </span>
    );
  }

  return (
    <span className={`badge-secondary ${className}`}>
      <span>{text}</span>
    </span>
  );
}
