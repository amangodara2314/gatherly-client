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
      className="flex h-full w-full flex-col gap-4 rounded-2xl border p-5 text-left transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:translate-y-0"
      style={{
        borderColor: selected
          ? "var(--event-primary)"
          : "color-mix(in srgb, var(--event-text) 14%, transparent)",
        backgroundColor: selected
          ? "color-mix(in srgb, var(--event-primary) 7%, var(--event-background))"
          : "var(--event-background)",
        boxShadow: selected ? "0 0 0 1px var(--event-primary)" : undefined,
      }}
      aria-pressed={selected}
      disabled={unavailable}
      onClick={onSelect}
    >
      <span className="flex w-full items-start justify-between gap-3">
        <span className="min-w-0">
          <span className="block text-base font-semibold">{category.name}</span>
          {category.description && (
            <span className="mt-1 block text-sm leading-5 opacity-70">
              {category.description}
            </span>
          )}
        </span>
        {soldOut ? (
          <Badge variant="secondary">Sold out</Badge>
        ) : selected ? (
          <Badge
            variant="outline"
            style={{
              borderColor: "var(--event-primary)",
              color: "var(--event-primary)",
            }}
          >
            Selected
          </Badge>
        ) : null}
      </span>
      <span className="mt-auto flex items-center justify-between border-t pt-3 text-sm">
        <span className="opacity-65">Availability</span>
        <span className="font-semibold">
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
        className="rounded-2xl border border-dashed p-6 text-sm opacity-70"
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
