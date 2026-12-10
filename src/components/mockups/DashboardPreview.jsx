import { useState } from "react"
import {
  BarChart3,
  CalendarDays,
  CheckCircle2,
  Download,
  ExternalLink,
  MapPin,
  Plus,
  Search,
  Ticket,
  Users,
} from "lucide-react"
import { cn } from "cn"
import { Avatar, AvatarFallback } from "../ui/avatar"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card"
import { Progress } from "../ui/progress"
import { Separator } from "../ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"
import { BRAND } from "../../config/brand"

const KPI_METRICS = [
  {
    label: "Total registrations",
    value: "1,482",
    delta: "+18% this week",
    icon: Users,
  },
  {
    label: "Active events",
    value: "4",
    delta: "3 public URLs live",
    icon: CalendarDays,
  },
  {
    label: "Ticket capacity filled",
    value: "84%",
    delta: "Free registration",
    icon: Ticket,
  },
]

const REGISTRATION_DAYS = [
  { day: "Mon", count: 44, height: "38%" },
  { day: "Tue", count: 68, height: "54%" },
  { day: "Wed", count: 92, height: "72%" },
  { day: "Thu", count: 79, height: "62%" },
  { day: "Fri", count: 124, height: "94%" },
  { day: "Sat", count: 86, height: "68%" },
  { day: "Sun", count: 108, height: "84%" },
]

const UPCOMING_EVENTS = [
  {
    name: "Frontend Architecture Workshop",
    date: "Oct 22 · Remote",
    registered: 145,
    capacity: 150,
    status: "Near capacity",
  },
  {
    name: "Community Lightning Talks",
    date: "Nov 04 · Austin, TX",
    registered: 194,
    capacity: 250,
    status: "Published",
  },
  {
    name: "Open Source Hack Night",
    date: "Nov 18 · Hybrid",
    registered: 88,
    capacity: 120,
    status: "Published",
  },
]

const PARTICIPANTS = [
  {
    initials: "AR",
    name: "Amara Reyes",
    email: "amara@northstar.design",
    ticket: "Workshop Pass",
    time: "4m ago",
  },
  {
    initials: "DK",
    name: "Daniel Kim",
    email: "dkim@lattice.org",
    ticket: "General Admission",
    time: "19m ago",
  },
  {
    initials: "NP",
    name: "Nadia Patel",
    email: "nadia@civiclab.io",
    ticket: "General Admission",
    time: "42m ago",
  },
  {
    initials: "MS",
    name: "Mateo Silva",
    email: "mateo@studioframe.co",
    ticket: "Student Pass",
    time: "1h ago",
  },
]

const TICKET_TIERS = [
  {
    name: "General Admission",
    description: "Main stage sessions and community expo access",
    claimed: 310,
    limit: 350,
    status: "Available",
  },
  {
    name: "Hands-on Workshop",
    description: "Guided afternoon lab with seat reservation",
    claimed: 82,
    limit: 100,
    status: "Available",
  },
  {
    name: "Student Pass",
    description: "Reserved seats for university & bootcamp attendees",
    claimed: 20,
    limit: 50,
    status: "Open",
  },
]

export function DashboardPreview() {
  const [activeTab, setActiveTab] = useState("overview")
  const [hoveredDay, setHoveredDay] = useState("Fri")

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-8 -top-6 -bottom-6 -z-10 rounded-3xl bg-radial from-primary/10 via-accent/30 to-transparent blur-2xl"
      />

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_20px_60px_-24px_rgba(30,27,75,0.16)]">
        {/* Browser & workspace chrome */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-subtle px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="ml-2 hidden rounded-md border border-border bg-background px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground sm:inline-flex">
              {BRAND.domain}/org/northstar-collective
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="accent">Organization Workspace</Badge>
            <Button size="xs" variant="outline" type="button" className="pointer-events-none">
              <Plus data-icon="inline-start" />
              New event
            </Button>
          </div>
        </div>

        {/* Workspace body */}
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr]">
          {/* Compact workspace rail */}
          <aside className="flex flex-col justify-between gap-4 border-b border-border bg-surface-subtle/60 p-4 lg:border-r lg:border-b-0">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2.5">
                <Avatar size="default">
                  <AvatarFallback>NC</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-foreground">
                    Northstar Collective
                  </p>
                  <p className="truncate text-[11px] text-muted-foreground">
                    Verified organizer
                  </p>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-3 gap-1.5 lg:grid-cols-1">
                <button
                  type="button"
                  onClick={() => setActiveTab("overview")}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors",
                    activeTab === "overview"
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <BarChart3 className="size-3.5 shrink-0" />
                  <span className="truncate">Overview</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("participants")}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors",
                    activeTab === "participants"
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Users className="size-3.5 shrink-0" />
                  <span className="truncate">Participants</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("tickets")}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors",
                    activeTab === "tickets"
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Ticket className="size-3.5 shrink-0" />
                  <span className="truncate">Ticket tiers</span>
                </button>
              </div>
            </div>

            <div className="hidden rounded-xl border border-border bg-card p-3 lg:flex lg:flex-col lg:gap-1.5">
              <div className="flex items-center justify-between text-[11px] font-medium text-foreground">
                <span>Public URL active</span>
                <CheckCircle2 className="size-3.5 text-primary" />
              </div>
              <p className="truncate text-[11px] text-muted-foreground">
                {BRAND.domain}/e/design-summit-26
              </p>
            </div>
          </aside>

          {/* Main dashboard view */}
          <div className="flex flex-col gap-5 p-4 sm:p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5 text-left">
                  <p className="text-sm font-semibold text-foreground">
                    Organizer Dashboard
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Live registration activity across your published events
                  </p>
                </div>

                <TabsList>
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="participants">Participants</TabsTrigger>
                  <TabsTrigger value="tickets">Tickets</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="overview" className="mt-4 flex flex-col gap-4">
                {/* KPI strip */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {KPI_METRICS.map((metric) => {
                    const Icon = metric.icon
                    return (
                      <Card key={metric.label} size="sm" className="bg-surface-subtle/50">
                        <CardHeader className="flex flex-row items-center justify-between gap-2 pb-1">
                          <CardDescription className="text-xs">
                            {metric.label}
                          </CardDescription>
                          <Icon className="size-3.5 text-muted-foreground" />
                        </CardHeader>
                        <CardContent className="flex items-baseline justify-between gap-2">
                          <span className="text-xl font-semibold tracking-tight text-foreground tabular-nums">
                            {metric.value}
                          </span>
                          <span className="text-[11px] font-medium text-primary">
                            {metric.delta}
                          </span>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>

                {/* Featured event + registration stats */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                  {/* Featured Event Card with custom SVG banner */}
                  <Card size="sm" className="md:col-span-7">
                    <div className="relative h-24 w-full overflow-hidden border-b border-border bg-gradient-to-br from-primary/15 via-accent to-surface-tint px-4 py-3">
                      <svg
                        viewBox="0 0 360 100"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 size-full opacity-55"
                      >
                        <circle
                          cx="310"
                          cy="20"
                          r="68"
                          stroke="currentColor"
                          className="text-primary/25"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="310"
                          cy="20"
                          r="42"
                          stroke="currentColor"
                          className="text-primary/30"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M0 84C72 52 140 94 220 62C265 44 310 56 360 32"
                          stroke="currentColor"
                          className="text-primary/30"
                          strokeWidth="1.5"
                        />
                      </svg>
                      <div className="relative flex h-full flex-col justify-between">
                        <div className="flex items-center justify-between gap-2">
                          <Badge variant="default">Published</Badge>
                          <span className="inline-flex items-center gap-1 rounded-full bg-background/85 px-2 py-0.5 text-[11px] font-medium text-foreground ring-1 ring-border">
                            Free Registration
                          </span>
                        </div>
                        <p className="truncate text-left text-xs font-medium text-muted-foreground">
                          {BRAND.domain}/e/design-summit-26
                        </p>
                      </div>
                    </div>

                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-col gap-1 text-left">
                          <CardTitle>Design Systems Summit 2026</CardTitle>
                          <CardDescription className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                            <span className="inline-flex items-center gap-1">
                              <CalendarDays className="size-3" />
                              Oct 14, 2026
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="size-3" />
                              Austin &amp; Livestream
                            </span>
                          </CardDescription>
                        </div>
                        <ExternalLink className="size-3.5 shrink-0 text-muted-foreground" />
                      </div>
                    </CardHeader>

                    <CardContent className="flex flex-col gap-3">
                      <Progress value={82}>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-foreground">
                            Registration capacity
                          </span>
                          <span className="text-muted-foreground tabular-nums">
                            412 / 500 spots (82%)
                          </span>
                        </div>
                      </Progress>
                    </CardContent>
                  </Card>

                  {/* Registration velocity card */}
                  <Card size="sm" className="md:col-span-5">
                    <CardHeader>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-col gap-0.5 text-left">
                          <CardTitle>Registration velocity</CardTitle>
                          <CardDescription className="text-xs">
                            Last 7 days · {hoveredDay}:{" "}
                            {
                              REGISTRATION_DAYS.find((d) => d.day === hoveredDay)
                                ?.count
                            }{" "}
                            signups
                          </CardDescription>
                        </div>
                        <Badge variant="secondary">+24%</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-3">
                      <div
                        className="flex h-28 items-end justify-between gap-2 rounded-lg border border-border/70 bg-surface-subtle/60 px-3 pt-4 pb-2"
                        role="img"
                        aria-label="Weekly registration bar chart"
                      >
                        {REGISTRATION_DAYS.map((item) => {
                          const isSelected = hoveredDay === item.day
                          return (
                            <button
                              key={item.day}
                              type="button"
                              onMouseEnter={() => setHoveredDay(item.day)}
                              onFocus={() => setHoveredDay(item.day)}
                              onClick={() => setHoveredDay(item.day)}
                              className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5 outline-none"
                              aria-label={`${item.day}: ${item.count} registrations`}
                            >
                              <span
                                style={{ height: item.height }}
                                className={cn(
                                  "w-full max-w-6 rounded-t-md transition-all",
                                  isSelected
                                    ? "bg-primary"
                                    : "bg-primary/30 group-hover:bg-primary/65"
                                )}
                              />
                              <span
                                className={cn(
                                  "text-[10px] font-medium",
                                  isSelected
                                    ? "text-foreground"
                                    : "text-muted-foreground"
                                )}
                              >
                                {item.day}
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Upcoming events row */}
                <div className="rounded-xl border border-border bg-surface-subtle/40 p-3.5">
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-foreground">
                      Upcoming events
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      3 scheduled
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {UPCOMING_EVENTS.map((ev) => {
                      const pct = Math.round((ev.registered / ev.capacity) * 100)
                      return (
                        <div
                          key={ev.name}
                          className="flex flex-col gap-2 rounded-lg border border-border/80 bg-card p-3 text-left"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="truncate text-xs font-medium text-foreground">
                              {ev.name}
                            </p>
                            <Badge variant="outline" className="shrink-0 text-[10px]">
                              {ev.status}
                            </Badge>
                          </div>
                          <p className="text-[11px] text-muted-foreground">
                            {ev.date}
                          </p>
                          <Progress value={pct}>
                            <div className="flex items-center justify-between text-[11px] text-muted-foreground tabular-nums">
                              <span>{ev.registered} registered</span>
                              <span>{ev.capacity} cap</span>
                            </div>
                          </Progress>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="participants" className="mt-4">
                <Card size="sm">
                  <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Search className="size-3.5" />
                      <span>Search 412 participants...</span>
                    </div>
                    <Badge variant="outline" className="gap-1">
                      <Download className="size-3" />
                      Export CSV
                    </Badge>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-2 pt-3">
                    {PARTICIPANTS.map((person) => (
                      <div
                        key={person.email}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border/70 bg-surface-subtle/40 px-3 py-2 text-left"
                      >
                        <div className="flex items-center gap-2.5">
                          <Avatar size="sm">
                            <AvatarFallback>{person.initials}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-xs font-medium text-foreground">
                              {person.name}
                            </p>
                            <p className="text-[11px] text-muted-foreground">
                              {person.email}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="accent">{person.ticket}</Badge>
                          <span className="text-[11px] text-muted-foreground tabular-nums">
                            {person.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="tickets" className="mt-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {TICKET_TIERS.map((tier) => {
                    const pct = Math.round((tier.claimed / tier.limit) * 100)
                    return (
                      <Card key={tier.name} size="sm">
                        <CardHeader>
                          <div className="flex items-center justify-between gap-2">
                            <Badge variant="accent">Free</Badge>
                            <span className="text-[11px] font-medium text-muted-foreground">
                              {tier.status}
                            </span>
                          </div>
                          <CardTitle className="pt-1 text-left">
                            {tier.name}
                          </CardTitle>
                          <CardDescription className="text-left text-xs">
                            {tier.description}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <Progress value={pct}>
                            <div className="flex items-center justify-between text-xs tabular-nums">
                              <span className="font-medium text-foreground">
                                {tier.claimed} claimed
                              </span>
                              <span className="text-muted-foreground">
                                {tier.limit} max
                              </span>
                            </div>
                          </Progress>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
