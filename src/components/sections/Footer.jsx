import { Link } from "react-router-dom"
import { Separator } from "../ui/separator"
import { BRAND, ROUTES } from "../../config/brand"
import { BrandMark } from "../BrandMark"

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-subtle/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="flex max-w-sm flex-col gap-3">
            <a
              href="#top"
              aria-label={`${BRAND.name} home`}
              className="w-fit rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <BrandMark />
            </a>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {BRAND.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold tracking-wide text-foreground uppercase">
                Product
              </p>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                <li>
                  <a
                    href="#features"
                    className="transition-colors hover:text-foreground"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#for-organizers"
                    className="transition-colors hover:text-foreground"
                  >
                    For organizers
                  </a>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    className="transition-colors hover:text-foreground"
                  >
                    How it works
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold tracking-wide text-foreground uppercase">
                Account
              </p>
              <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                <li>
                  <Link
                    to={ROUTES.LOGIN}
                    className="transition-colors hover:text-foreground"
                  >
                    Log in
                  </Link>
                </li>
                <li>
                  <Link
                    to={ROUTES.SIGNUP}
                    className="transition-colors hover:text-foreground"
                  >
                    Get started
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col items-start justify-between gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            &copy; {BRAND.copyrightYear} {BRAND.name}. All rights reserved.
          </p>
          <p>Free event registration and landing page platform.</p>
        </div>
      </div>
    </footer>
  )
}
