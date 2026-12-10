import {
  Activity,
  CalendarClock,
  CalendarDays,
  FilePenLine,
  History,
  Users,
} from "lucide-react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../ui/card"

const STAT_ITEMS = [
  { key: "totalEvents", label: "Total Events", icon: CalendarDays },
  { key: "activeEvents", label: "Active Events", icon: Activity },
  { key: "draftEvents", label: "Draft Events", icon: FilePenLine },
  { key: "upcomingEvents", label: "Upcoming Events", icon: CalendarClock },
  { key: "pastEvents", label: "Past Events", icon: History },
  { key: "totalRegistrations", label: "Total Registrations", icon: Users },
]

function StatCard({ item, value }) {
  const Icon = item.icon
  const displayValue =
    typeof value === "number" && Number.isFinite(value)
      ? value.toLocaleString()
      : "—"

  return (
    <Card size="sm" className="min-w-0 bg-card shadow-sm shadow-foreground/[0.02]">
      <CardHeader className="flex flex-row items-center justify-between gap-3 pb-0">
        <CardTitle className="text-xs font-medium text-muted-foreground">
          {item.label}
        </CardTitle>
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
          <Icon aria-hidden="true" className="size-4" />
        </span>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-semibold tracking-tight tabular-nums">
          {displayValue}
        </p>
      </CardContent>
    </Card>
  )
}

export function DashboardStats({ stats }) {
  return (
    <section
      aria-label="Event statistics"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 2xl:grid-cols-6"
    >
      {STAT_ITEMS.map((item) => (
        <StatCard key={item.key} item={item} value={stats?.[item.key]} />
      ))}
    </section>
  )
}
