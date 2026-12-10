import { useState } from "react"
import {
  CalendarCog,
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  Globe,
  Layers,
  ListChecks,
  Plus,
  Search,
  Ticket,
  Users,
} from "lucide-react"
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
import { BRAND } from "../../config/brand"

const EVENT_ROWS = [
  { name: "Annual Product Summit", date: "Oct 14", state: "Published" },
  { name: "Design Critique Meetup", date: "Oct 29", state: "Published" },
  { name: "Winter Member Forum", date: "Dec 03", state: "Draft" },
]

const FORM_FIELDS = [
  { label: "Full name", type: "Text", required: true },
  { label: "Organization", type: "Text", required: true },
  { label: "Session track", type: "Select", required: false },
]

const TICKET_GROUPS = [
  { name: "General Admission", filled: 240, cap: 300, status: "Open" },
  { name: "Workshop Seat", filled: 48, cap: 50, status: "2 left" },
  { name: "Community Pass", filled: 100, cap: 100, status: "Full" },
]

const ATTENDEES = [
  { initials: "EL", name: "Elena Lin", role: "General Admission" },
  { initials: "JR", name: "Jonas Reed", role: "Workshop Seat" },
  { initials: "SK", name: "Sora Kulkarni", role: "Community Pass" },
]

export function FeaturesSection() {
  const [copiedUrl, setCopiedUrl] = useState(false)

  const handleCopyUrl = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(`https://${BRAND.domain}/e/annual-summit`).catch(() => {})
    }
    setCopiedUrl(true)
    window.setTimeout(() => setCopiedUrl(false), 1800)
  }

  return (
    <section id="features" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6 lg:px-8">
        <div className="flex max-w-2xl flex-col gap-3">
          <Badge variant="outline" className="w-fit">
            Platform features
          </Badge>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Everything you need to run an event.
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            Manage the entire event lifecycle — from organization setup and
            custom landing pages to free ticket limits and participant exports —
            all in one place.
          </p>
        </div>

        {/* Varied Bento Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 1. Event Management (7 cols) */}
          <Card className="justify-between transition-shadow hover:shadow-md lg:col-span-7">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <CalendarCog className="size-4" />
                </span>
                <Badge variant="secondary">Centralized hub</Badge>
              </div>
              <CardTitle className="pt-2 text-lg">Event Management</CardTitle>
              <CardDescription>
                Create, edit and manage all your events from one dashboard.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-2 rounded-xl border border-border bg-surface-subtle p-3.5">
                {EVENT_ROWS.map((row) => (
                  <div
                    key={row.name}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border/80 bg-card px-3 py-2"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="size-2 shrink-0 rounded-full bg-primary" />
                      <span className="truncate text-xs font-medium text-foreground">
                        {row.name}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="text-[11px] text-muted-foreground">
                        {row.date}
                      </span>
                      <Badge
                        variant={row.state === "Published" ? "accent" : "outline"}
                      >
                        {row.state}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 2. Publish & Share (5 cols) */}
          <Card className="justify-between bg-gradient-to-br from-card via-card to-surface-tint/65 transition-shadow hover:shadow-md lg:col-span-5">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Globe className="size-4" />
                </span>
                <Badge variant="accent">Instant hosting</Badge>
              </div>
              <CardTitle className="pt-2 text-lg">Publish &amp; Share</CardTitle>
              <CardDescription>
                Give every event its own public URL that participants can
                access.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-border bg-background p-2.5 shadow-xs">
                <span className="truncate pl-1 text-xs font-medium text-foreground">
                  https://{BRAND.domain}/e/annual-summit
                </span>
                <Button
                  type="button"
                  size="xs"
                  variant={copiedUrl ? "default" : "secondary"}
                  onClick={handleCopyUrl}
                >
                  {copiedUrl ? (
                    <>
                      <Check data-icon="inline-start" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy data-icon="inline-start" />
                      Copy URL
                    </>
                  )}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                One click moves your event from draft to a shareable public
                page ready for registrations.
              </p>
            </CardContent>
          </Card>

          {/* 3. Custom Registration Forms (5 cols) */}
          <Card className="justify-between transition-shadow hover:shadow-md lg:col-span-5">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <ListChecks className="size-4" />
                </span>
                <Badge variant="outline">Dynamic schema</Badge>
              </div>
              <CardTitle className="pt-2 text-lg">
                Custom Registration Forms
              </CardTitle>
              <CardDescription>
                Collect exactly the information you need using configurable form
                fields.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-2 rounded-xl border border-border bg-surface-subtle p-3.5">
                {FORM_FIELDS.map((field) => (
                  <div
                    key={field.label}
                    className="flex items-center justify-between gap-2 rounded-lg border border-border/80 bg-card px-3 py-2 text-xs"
                  >
                    <span className="font-medium text-foreground">
                      {field.label}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <Badge variant="outline">{field.type}</Badge>
                      {field.required && <Badge variant="accent">Required</Badge>}
                    </div>
                  </div>
                ))}
                <div className="flex items-center justify-center gap-1.5 rounded-lg border border-dashed border-border py-1.5 text-xs font-medium text-muted-foreground">
                  <Plus className="size-3.5" />
                  Add custom question
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 4. Ticket Categories (7 cols) */}
          <Card className="justify-between transition-shadow hover:shadow-md lg:col-span-7">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Ticket className="size-4" />
                </span>
                <Badge variant="secondary">100% Free Tickets</Badge>
              </div>
              <CardTitle className="pt-2 text-lg">Ticket Categories</CardTitle>
              <CardDescription>
                Configure free ticket categories, registration limits and
                availability.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {TICKET_GROUPS.map((tier) => {
                  const pct = Math.round((tier.filled / tier.cap) * 100)
                  return (
                    <div
                      key={tier.name}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-surface-subtle p-3.5"
                    >
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[11px] font-medium text-primary">
                            Free
                          </span>
                          <Badge variant="outline">{tier.status}</Badge>
                        </div>
                        <p className="text-xs font-semibold text-foreground">
                          {tier.name}
                        </p>
                      </div>
                      <Progress value={pct}>
                        <div className="flex items-center justify-between text-[11px] text-muted-foreground tabular-nums">
                          <span>{tier.filled}</span>
                          <span>{tier.cap} limit</span>
                        </div>
                      </Progress>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* 5. Beautiful Event Pages (6 cols) */}
          <Card className="justify-between transition-shadow hover:shadow-md lg:col-span-6">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Layers className="size-4" />
                </span>
                <Badge variant="outline">No-code builder</Badge>
              </div>
              <CardTitle className="pt-2 text-lg">
                Beautiful Event Pages
              </CardTitle>
              <CardDescription>
                Build customized event landing pages without writing code.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-2.5 rounded-xl border border-border bg-surface-subtle p-3.5">
                <div className="col-span-3 flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2.5">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-medium text-foreground">
                      Hero &amp; Event Banner
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      Date, venue &amp; free RSVP CTA
                    </span>
                  </div>
                  <Badge variant="accent">Active</Badge>
                </div>
                <div className="col-span-3 grid grid-cols-2 gap-2.5 sm:col-span-3">
                  <div className="rounded-lg border border-border bg-card px-3 py-2.5">
                    <p className="text-xs font-medium text-foreground">
                      Speakers Grid
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Profiles &amp; roles
                    </p>
                  </div>
                  <div className="rounded-lg border border-border bg-card px-3 py-2.5">
                    <p className="text-xs font-medium text-foreground">
                      Schedule Blocks
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Tracks &amp; timing
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 6. Participant Management (6 cols) */}
          <Card className="justify-between transition-shadow hover:shadow-md lg:col-span-6">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <Users className="size-4" />
                </span>
                <Badge variant="secondary" className="gap-1">
                  <FileSpreadsheet className="size-3" />
                  CSV Export
                </Badge>
              </div>
              <CardTitle className="pt-2 text-lg">
                Participant Management
              </CardTitle>
              <CardDescription>
                Track registrations, search participants and export data.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-2 rounded-xl border border-border bg-surface-subtle p-3.5">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Search className="size-3.5" />
                    Filter by name or ticket type...
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-primary">
                    <Download className="size-3" />
                    Export
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  {ATTENDEES.map((attendee) => (
                    <div
                      key={attendee.name}
                      className="flex items-center justify-between gap-2 rounded-lg border border-border/80 bg-card px-3 py-1.5"
                    >
                      <div className="flex items-center gap-2">
                        <Avatar size="sm">
                          <AvatarFallback>{attendee.initials}</AvatarFallback>
                        </Avatar>
                        <span className="text-xs font-medium text-foreground">
                          {attendee.name}
                        </span>
                      </div>
                      <Badge variant="outline">{attendee.role}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
