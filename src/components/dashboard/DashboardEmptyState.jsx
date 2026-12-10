import { Link } from "react-router-dom"
import { cn } from "cn"
import { Button } from "../ui/button"

export function DashboardEmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionTo,
  compact = false,
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-surface-subtle/40 px-4 text-center",
        compact ? "py-6" : "py-9",
      )}
      role="status"
    >
      {Icon && (
        <span className="mb-3 flex size-10 items-center justify-center rounded-xl bg-accent text-primary">
          <Icon aria-hidden="true" className="size-5" />
        </span>
      )}
      <p className="text-sm font-medium">{title}</p>
      <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground">
        {description}
      </p>
      {actionLabel && actionTo && (
        <Button
          className="mt-4"
          size="sm"
          variant="outline"
          render={<Link to={actionTo} />}
          nativeButton={false}
        >
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
