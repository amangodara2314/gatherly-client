import {
  CalendarPlus,
  ClipboardList,
  LayoutTemplate,
  UsersRound,
} from "lucide-react"

const CAPABILITIES = [
  {
    label: "Easy event creation",
    detail: "Launch in minutes",
    icon: CalendarPlus,
  },
  {
    label: "Beautiful event pages",
    detail: "No code required",
    icon: LayoutTemplate,
  },
  {
    label: "Custom registration forms",
    detail: "Collect what matters",
    icon: ClipboardList,
  },
  {
    label: "Real-time participant management",
    detail: "Filter and export anytime",
    icon: UsersRound,
  },
]

export function ValueStrip() {
  return (
    <section
      aria-label="Platform capabilities"
      className="border-b border-border/70 bg-surface-subtle/70"
    >
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {CAPABILITIES.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-xl border border-border/70 bg-card/80 px-4 py-3"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {item.label}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
