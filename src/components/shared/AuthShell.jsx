import { ArrowLeft, CheckCircle2 } from "lucide-react"
import { Link } from "react-router-dom"
import { ROUTES } from "../../constants/appConstants"
import { BrandMark } from "../BrandMark"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"

const AUTH_HIGHLIGHTS = [
  "Create and publish free event pages in minutes",
  "Configure dynamic registration forms and ticket limits",
  "Manage participants and export attendance lists anytime",
]

export function AuthShell({
  badge,
  title,
  description,
  children,
  footer,
}) {
  return (
    <div className="relative flex min-h-svh flex-col bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-surface-tint/65 via-background to-background"
      />

      <header className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to={ROUTES.HOME}
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <BrandMark />
        </Link>

        <Button
          variant="ghost"
          size="sm"
          render={<Link to={ROUTES.HOME} />}
          nativeButton={false}
        >
          <ArrowLeft data-icon="inline-start" />
          Back to home
        </Button>
      </header>

      <main className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-10 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-12">
        <section className="hidden flex-col gap-6 lg:col-span-5 lg:flex">
          {badge && (
            <Badge variant="accent" className="w-fit">
              {badge}
            </Badge>
          )}
          <div className="flex flex-col gap-3">
            <h1 className="text-3xl font-semibold tracking-tight text-balance text-foreground">
              {title}
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground">
              {description}
            </p>
          </div>
          <ul className="flex flex-col gap-3 pt-2">
            {AUTH_HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-muted-foreground"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto flex w-full max-w-lg flex-col gap-5 lg:col-span-7">
          {children}
          {footer}
        </section>
      </main>
    </div>
  )
}
