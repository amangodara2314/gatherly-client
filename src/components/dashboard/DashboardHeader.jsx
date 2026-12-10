import { CalendarDays, Plus } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "../ui/button"
import { ROUTES } from "../../constants/appConstants"

export function DashboardHeader() {
  const now = new Date()
  const today = new Intl.DateTimeFormat("en", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(now)
  const localDate = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-")

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-1">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
          Workspace
        </p>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
          Overview
        </h1>
        <p className="text-sm text-muted-foreground">
          Here&apos;s what&apos;s happening with your events.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-card px-3 text-xs font-medium text-muted-foreground">
          <CalendarDays aria-hidden="true" className="size-4" />
          <time dateTime={localDate}>{today}</time>
        </div>
        <Button
          render={<Link to={ROUTES.DASHBOARD_CREATE_EVENT} />}
          nativeButton={false}
        >
          <Plus data-icon="inline-start" />
          Create Event
        </Button>
      </div>
    </header>
  )
}
