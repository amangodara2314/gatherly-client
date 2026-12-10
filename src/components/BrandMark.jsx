import { cn } from "cn"
import { BRAND } from "../config/brand"

export function BrandMark({ className, showWordmark = true }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="size-4.5"
        >
          <rect
            x="4"
            y="5"
            width="16"
            height="15"
            rx="4"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M8 3.5V6.5M16 3.5V6.5M4 10.5H20"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="15" r="2.25" fill="currentColor" />
        </svg>
      </span>
      {showWordmark && (
        <span className="text-base font-semibold tracking-tight text-foreground">
          {BRAND.name}
        </span>
      )}
    </span>
  )
}
