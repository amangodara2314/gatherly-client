import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "../ui/button"
import { ROUTES } from "../../config/brand"

export function FinalCtaSection() {
  return (
    <section className="pb-20 sm:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface-tint via-card to-accent/60 px-6 py-14 text-center shadow-sm sm:px-12 sm:py-20">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-5">
            <h2 className="text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
              Your next event starts here.
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
              Create your event, build your page and start collecting
              registrations.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
              <Button
                size="lg"
                className="h-10 px-6"
                render={<Link to={ROUTES.SIGNUP} />}
                nativeButton={false}
              >
                Get started for free
                <ArrowRight data-icon="inline-end" />
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="h-10 px-5"
                render={<Link to={ROUTES.LOGIN} />}
                nativeButton={false}
              >
                Log in
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
