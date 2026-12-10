import { Link } from "react-router-dom"
import { Button } from "../ui/button"

export function DashboardSectionHeader({
  title,
  description,
  actionLabel,
  actionTo,
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="flex flex-col gap-1">
        <h2 className="text-base font-semibold tracking-tight">{title}</h2>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </div>
      {actionLabel && actionTo && (
        <Button
          variant="ghost"
          size="sm"
          className="-mr-2 -mt-1 text-muted-foreground"
          render={<Link to={actionTo} />}
          nativeButton={false}
        >
          {actionLabel}
        </Button>
      )}
    </div>
  )
}
