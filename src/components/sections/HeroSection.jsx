import { ArrowRight, Check } from "lucide-react"
import { Link } from "react-router-dom"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { ROUTES } from "../../config/brand"
import { DashboardPreview } from "../mockups/DashboardPreview"

const HERO_PILLARS = [
  "No payment setup required",
  "Unique public event URLs",
  "Instant CSV participant export",
]

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/60 pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-gradient-to-b from-surface-tint/65 via-background to-background"
      />

      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6 lg:gap-16 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center animate-fade-up">
          <Badge variant="accent" className="h-7 px-3 text-xs">
            Free event registration &amp; page builder
          </Badge>

          <h1 className="text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Create events. Build experiences. Bring people together.
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            Everything you need to create beautiful event pages, collect
            registrations, and manage participants — all from one simple
            platform.
          </p>

          <div className="flex w-full flex-col items-center justify-center gap-3 pt-1 sm:w-auto sm:flex-row">
            <Button
              size="lg"
              className="h-10 w-full px-5 sm:w-auto"
              render={<Link to={ROUTES.SIGNUP} />}
              nativeButton={false}
            >
              Create your event
              <ArrowRight data-icon="inline-end" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-10 w-full px-5 sm:w-auto"
              render={<a href="#features" />}
              nativeButton={false}
            >
              Explore features
            </Button>
          </div>

          <div className="flex flex-col items-center gap-2.5 pt-2">
            <p className="text-xs font-medium text-foreground/80">
              Everything you need to run your next event, in one place.
            </p>
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs text-muted-foreground">
              {HERO_PILLARS.map((pillar) => (
                <li key={pillar} className="inline-flex items-center gap-1.5">
                  <Check className="size-3.5 text-primary" />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="animate-fade-up-delay-1">
          <DashboardPreview />
        </div>
      </div>
    </section>
  )
}
