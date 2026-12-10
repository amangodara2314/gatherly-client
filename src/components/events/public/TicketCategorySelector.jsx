import { Check } from "lucide-react"
import { cn } from "cn"
import { Badge } from "../../ui/badge"

function TicketCategoryCard({
  category,
  selected,
  disabled,
  onSelect,
}) {
  const remaining = Math.max(Number(category.remaining) || 0, 0)
  const soldOut = Boolean(category.soldOut) || remaining <= 0
  const unavailable = disabled || soldOut

  return (
    <button
      type="button"
      className={cn(
        "flex h-full w-full flex-col gap-4 rounded-xl border p-4 text-left transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:p-5",
        selected && "ring-1",
      )}
      style={{
        borderColor: selected
          ? "var(--event-primary)"
          : "color-mix(in srgb, var(--event-text) 14%, transparent)",
        backgroundColor: selected
          ? "color-mix(in srgb, var(--event-primary) 6%, var(--event-background))"
          : "color-mix(in srgb, var(--event-background) 98%, var(--event-primary))",
        "--tw-ring-color": "var(--event-primary)",
      }}
      aria-pressed={selected}
      disabled={unavailable}
      onClick={onSelect}
    >
      <span className="flex w-full items-start justify-between gap-3">
        <span className="min-w-0">
          <span className="block text-base font-semibold tracking-tight">
            {category.name}
          </span>
          {category.description && (
            <span className="mt-1.5 block text-sm leading-5 opacity-70">
              {category.description}
            </span>
          )}
        </span>
        <span
          aria-hidden="true"
          className="flex size-5 shrink-0 items-center justify-center rounded-full border"
          style={{
            borderColor: selected
              ? "var(--event-primary)"
              : "color-mix(in srgb, var(--event-text) 22%, transparent)",
            backgroundColor: selected ? "var(--event-primary)" : "transparent",
            color: "var(--event-primary-foreground)",
          }}
        >
          {selected && <Check className="size-3" />}
        </span>
      </span>
      <span
        className="mt-auto flex items-center justify-between gap-2 border-t pt-3"
        style={{
          borderColor: "color-mix(in srgb, var(--event-text) 10%, transparent)",
        }}
      >
        <Badge
          variant={soldOut ? "secondary" : "outline"}
          className="rounded-full text-xs"
          style={
            soldOut
              ? undefined
              : {
                  borderColor:
                    "color-mix(in srgb, var(--event-primary) 22%, transparent)",
                  color: "var(--event-primary)",
                }
          }
        >
          {soldOut ? "Sold out" : "Available"}
        </Badge>
        <span className="text-right text-xs font-medium opacity-70">
          {remaining.toLocaleString()} remaining
        </span>
      </span>
    </button>
  )
}

export function TicketCategorySelector({
  categories,
  selectedId,
  disabled,
  onSelect,
}) {
  if (!categories.length) {
    return (
      <div
        className="rounded-xl border border-dashed p-5 text-sm opacity-70"
        style={{
          borderColor: "color-mix(in srgb, var(--event-text) 20%, transparent)",
        }}
      >
        Ticket categories have not been added.
      </div>
    )
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {categories.map((category) => {
        const available =
          !category.soldOut && (Number(category.remaining) || 0) > 0

        return (
          <TicketCategoryCard
            key={category._id}
            category={category}
            selected={
              available && String(selectedId) === String(category._id)
            }
            disabled={disabled}
            onSelect={() => onSelect(category._id)}
          />
        )
      })}
    </div>
  )
}
