import { useState } from "react"
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Eye,
  FileText,
  MapPin,
  Mic2,
  Palette,
  SlidersHorizontal,
} from "lucide-react"
import { cn } from "cn"
import { Avatar, AvatarFallback } from "../ui/avatar"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Separator } from "../ui/separator"
import { Switch } from "../ui/switch"
import { BRAND } from "../../config/brand"

const BUILDER_SECTIONS = [
  { id: "about", label: "About", icon: FileText },
  { id: "speakers", label: "Speakers", icon: Mic2 },
  { id: "schedule", label: "Schedule", icon: Clock },
]

const THEME_OPTIONS = [
  {
    id: "indigo",
    label: "Indigo",
    badgeClass: "bg-primary text-primary-foreground",
    bannerClass: "from-primary/18 via-accent to-surface-tint",
    ringClass: "border-primary/30",
  },
  {
    id: "violet",
    label: "Violet",
    badgeClass: "bg-chart-2 text-primary-foreground",
    bannerClass: "from-chart-2/20 via-accent to-surface-subtle",
    ringClass: "border-chart-2/30",
  },
  {
    id: "slate",
    label: "Charcoal",
    badgeClass: "bg-foreground text-background",
    bannerClass: "from-foreground/10 via-muted to-surface-subtle",
    ringClass: "border-foreground/25",
  },
]

const SPEAKERS = [
  {
    initials: "MC",
    name: "Maya Chen",
    role: "Head of Design Systems, Verve",
    bio: "Leads design infrastructure and component governance across 14 product teams.",
  },
  {
    initials: "TO",
    name: "Tariq Osei",
    role: "Staff Frontend Engineer, Beacon",
    bio: "Specializes in accessible web primitives, performance, and rapid prototyping.",
  },
]

const SCHEDULE = [
  {
    time: "09:30 AM",
    title: "Opening Keynote: Designing Calm Software",
    speaker: "Maya Chen",
  },
  {
    time: "11:00 AM",
    title: "Scaling Accessible Event Interfaces",
    speaker: "Tariq Osei",
  },
  {
    time: "02:00 PM",
    title: "Live Community Q&A & Breakout Rooms",
    speaker: "All Speakers",
  },
]

export function BuilderShowcase() {
  const [activeSection, setActiveSection] = useState("about")
  const [selectedTheme, setSelectedTheme] = useState("indigo")
  const [showSpeakerBios, setShowSpeakerBios] = useState(true)
  const [showScheduleTimes, setShowScheduleTimes] = useState(true)
  const [registrationOpen, setRegistrationOpen] = useState(true)

  const theme =
    THEME_OPTIONS.find((item) => item.id === selectedTheme) ?? THEME_OPTIONS[0]

  return (
    <section
      id="for-organizers"
      className="scroll-mt-20 border-y border-border/70 bg-surface-subtle/60 py-20 sm:py-28"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
          <Badge variant="accent">Visual Page Builder</Badge>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Your event deserves a beautiful page.
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            Build professional event pages that reflect your brand. Customize
            sections, add speakers, showcase schedules and publish your event in
            minutes.
          </p>
        </div>

        {/* Interactive SaaS Page Editor Mockup */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_20px_50px_-24px_rgba(30,27,75,0.14)]">
          {/* Editor top toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-subtle px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-7 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <SlidersHorizontal className="size-3.5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-foreground">
                  Event Page Studio
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {BRAND.domain}/e/product-craft-2026
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant="outline" className="gap-1">
                <Eye className="size-3" />
                Live preview
              </Badge>
              <Badge variant="accent" className="gap-1">
                <CheckCircle2 className="size-3" />
                Ready to publish
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr]">
            {/* Left Inspector / Controls */}
            <aside className="flex flex-col gap-5 border-b border-border bg-surface-subtle/40 p-4 sm:p-5 lg:border-r lg:border-b-0">
              {/* Section Navigation */}
              <div className="flex flex-col gap-2">
                <span className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                  Page sections
                </span>
                <div className="grid grid-cols-3 gap-1.5 lg:grid-cols-1">
                  {BUILDER_SECTIONS.map((sec) => {
                    const Icon = sec.icon
                    const isActive = activeSection === sec.id
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => setActiveSection(sec.id)}
                        className={cn(
                          "flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-all lg:justify-between",
                          isActive
                            ? "border-primary/30 bg-card text-foreground shadow-xs"
                            : "border-transparent text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                      >
                        <span className="inline-flex items-center gap-2">
                          <Icon className="size-3.5 text-primary" />
                          <span>{sec.label}</span>
                        </span>
                        <span
                          className={cn(
                            "hidden size-1.5 rounded-full lg:inline-block",
                            isActive ? "bg-primary" : "bg-border"
                          )}
                        />
                      </button>
                    )
                  })}
                </div>
              </div>

              <Separator />

              {/* Customization Controls */}
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                  <Palette className="size-3.5" />
                  <span>Customization</span>
                </div>

                {/* Theme Accent Swatches */}
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-medium text-foreground">
                    Brand accent
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {THEME_OPTIONS.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setSelectedTheme(option.id)}
                        className={cn(
                          "rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all",
                          selectedTheme === option.id
                            ? "border-primary bg-accent text-accent-foreground"
                            : "border-border bg-card text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live Switches */}
                <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-3.5">
                  <label className="flex cursor-pointer items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-foreground">
                      Show speaker bios
                    </span>
                    <Switch
                      checked={showSpeakerBios}
                      onCheckedChange={setShowSpeakerBios}
                    />
                  </label>
                  <Separator />
                  <label className="flex cursor-pointer items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-foreground">
                      Show schedule times
                    </span>
                    <Switch
                      checked={showScheduleTimes}
                      onCheckedChange={setShowScheduleTimes}
                    />
                  </label>
                  <Separator />
                  <label className="flex cursor-pointer items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-foreground">
                      Open free registration
                    </span>
                    <Switch
                      checked={registrationOpen}
                      onCheckedChange={setRegistrationOpen}
                    />
                  </label>
                </div>
              </div>
            </aside>

            {/* Right Live Event Page Preview */}
            <div className="bg-muted/35 p-4 sm:p-6">
              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                {/* Live Event Hero Banner */}
                <div
                  className={cn(
                    "border-b border-border bg-gradient-to-br p-5 sm:p-6",
                    theme.bannerClass
                  )}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex flex-col gap-2">
                      <span
                        className={cn(
                          "inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium",
                          theme.badgeClass
                        )}
                      >
                        Free Community Event
                      </span>
                      <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                        Product Craft Conference 2026
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <CalendarDays className="size-3.5" />
                          November 12, 2026
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="size-3.5" />
                          San Francisco &amp; Online
                        </span>
                      </div>
                    </div>

                    <Button
                      type="button"
                      size="sm"
                      disabled={!registrationOpen}
                      className={cn(
                        "pointer-events-none",
                        registrationOpen && theme.badgeClass
                      )}
                    >
                      {registrationOpen
                        ? "Register for free"
                        : "Registration closed"}
                    </Button>
                  </div>
                </div>

                {/* Live Page Body Sections */}
                <div className="flex flex-col gap-5 p-5 sm:p-6">
                  {/* About Section */}
                  <div
                    onClick={() => setActiveSection("about")}
                    className={cn(
                      "cursor-pointer rounded-xl border p-4 transition-all",
                      activeSection === "about"
                        ? cn("bg-surface-subtle/70", theme.ringClass)
                        : "border-border/70 bg-background hover:border-border"
                    )}
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold tracking-wide text-foreground uppercase">
                        About the event
                      </span>
                      {activeSection === "about" && (
                        <Badge variant="accent">Editing section</Badge>
                      )}
                    </div>
                    <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      A one-day gathering for product builders, designers, and
                      community organizers sharing practical workflows on
                      launching memorable experiences.
                    </p>
                  </div>

                  {/* Speakers Section */}
                  <div
                    onClick={() => setActiveSection("speakers")}
                    className={cn(
                      "cursor-pointer rounded-xl border p-4 transition-all",
                      activeSection === "speakers"
                        ? cn("bg-surface-subtle/70", theme.ringClass)
                        : "border-border/70 bg-background hover:border-border"
                    )}
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold tracking-wide text-foreground uppercase">
                        Featured speakers
                      </span>
                      {activeSection === "speakers" && (
                        <Badge variant="accent">Editing section</Badge>
                      )}
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {SPEAKERS.map((speaker) => (
                        <div
                          key={speaker.name}
                          className="flex items-start gap-3 rounded-lg border border-border/80 bg-card p-3"
                        >
                          <Avatar size="default">
                            <AvatarFallback>{speaker.initials}</AvatarFallback>
                          </Avatar>
                          <div className="flex min-w-0 flex-col gap-1">
                            <p className="truncate text-xs font-semibold text-foreground">
                              {speaker.name}
                            </p>
                            <p className="truncate text-[11px] text-muted-foreground">
                              {speaker.role}
                            </p>
                            {showSpeakerBios && (
                              <p className="pt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                                {speaker.bio}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Schedule Section */}
                  <div
                    onClick={() => setActiveSection("schedule")}
                    className={cn(
                      "cursor-pointer rounded-xl border p-4 transition-all",
                      activeSection === "schedule"
                        ? cn("bg-surface-subtle/70", theme.ringClass)
                        : "border-border/70 bg-background hover:border-border"
                    )}
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold tracking-wide text-foreground uppercase">
                        Event schedule
                      </span>
                      {activeSection === "schedule" && (
                        <Badge variant="accent">Editing section</Badge>
                      )}
                    </div>
                    <div className="flex flex-col gap-2">
                      {SCHEDULE.map((slot) => (
                        <div
                          key={slot.title}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/80 bg-card px-3 py-2"
                        >
                          <div className="flex flex-wrap items-center gap-2.5">
                            {showScheduleTimes && (
                              <Badge variant="secondary" className="tabular-nums">
                                {slot.time}
                              </Badge>
                            )}
                            <span className="text-xs font-medium text-foreground">
                              {slot.title}
                            </span>
                          </div>
                          <span className="text-[11px] text-muted-foreground">
                            {slot.speaker}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
