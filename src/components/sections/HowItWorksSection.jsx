import { CalendarPlus, LayoutTemplate, Share2 } from "lucide-react"
import { Badge } from "../ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card"
import { BRAND } from "../../config/brand"

const STEPS = [
  {
    number: "01",
    title: "Create your event.",
    description: "Add event details, dates, venue and branding.",
    icon: CalendarPlus,
    preview: (
      <div className="flex flex-col gap-1.5 rounded-lg border border-border bg-surface-subtle p-3 text-xs">
        <div className="flex items-center justify-between text-foreground">
          <span className="font-medium">Design Systems Meetup</span>
          <Badge variant="outline">Draft</Badge>
        </div>
        <span className="text-[11px] text-muted-foreground">
          Nov 12 · 6:00 PM · Civic Hall
        </span>
      </div>
    ),
  },
  {
    number: "02",
    title: "Customize your page.",
    description: "Design your landing page and build your registration form.",
    icon: LayoutTemplate,
    preview: (
      <div className="flex flex-col gap-1.5 rounded-lg border border-border bg-surface-subtle p-3 text-xs">
        <div className="flex items-center justify-between text-foreground">
          <span className="font-medium">Sections &amp; Form Fields</span>
          <Badge variant="accent">No-code</Badge>
        </div>
        <span className="text-[11px] text-muted-foreground">
          About · Speakers · Schedule · Free Tickets
        </span>
      </div>
    ),
  },
  {
    number: "03",
    title: "Publish and manage.",
    description:
      "Share your event link, collect registrations and manage participants.",
    icon: Share2,
    preview: (
      <div className="flex flex-col gap-1.5 rounded-lg border border-border bg-surface-subtle p-3 text-xs">
        <div className="flex items-center justify-between text-foreground">
          <span className="truncate font-medium">
            {BRAND.domain}/e/design-meetup
          </span>
          <Badge variant="default">Live</Badge>
        </div>
        <span className="text-[11px] text-muted-foreground">
          184 participants registered · CSV ready
        </span>
      </div>
    ),
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6 lg:px-8">
        <div className="flex max-w-2xl flex-col gap-3">
          <Badge variant="outline" className="w-fit">
            Simple workflow
          </Badge>
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            How it works
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            Go from an empty event draft to a published landing page and live
            participant list in three clear steps.
          </p>
        </div>

        <div className="relative grid grid-cols-1 gap-5 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon
            return (
              <Card
                key={step.number}
                className="justify-between transition-shadow hover:shadow-md"
              >
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-7 items-center rounded-full border border-border bg-surface-subtle px-2.5 text-xs font-semibold text-primary tabular-nums">
                      Step {step.number}
                    </span>
                    <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                      <Icon className="size-4" />
                    </span>
                  </div>
                  <CardTitle className="pt-2 text-lg">{step.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {step.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>{step.preview}</CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
