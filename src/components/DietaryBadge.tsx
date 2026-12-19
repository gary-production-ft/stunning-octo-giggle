import type { DietaryType } from "@/data/menu";

interface DietaryBadgeProps {
  type: DietaryType;
  showLabel?: boolean;
}

export function DietaryBadge({ type, showLabel = true }: DietaryBadgeProps) {
  const isVeg = type === "V";
  const label =
    type === "V" ? "Veg" : type === "N(egg)" ? "Egg" : "Non-Veg";

  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase"
      aria-label={label}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="14"
          height="14"
          rx="2.5"
          stroke={isVeg ? "#15803D" : "#B91C1C"}
          strokeWidth="1.5"
          fill="#FFFFFF"
        />
        {isVeg ? (
          <circle cx="8" cy="8" r="3.5" fill="#15803D" />
        ) : (
          <path d="M8 4.2L11.8 11.2H4.2L8 4.2Z" fill="#B91C1C" />
        )}
      </svg>
      {showLabel && (
        <span className={isVeg ? "text-[#15803D]" : "text-[#B91C1C]"}>
          {label}
        </span>
      )}
    </span>
  );
}
