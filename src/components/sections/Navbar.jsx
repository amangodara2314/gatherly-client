import { useState } from "react"
import { ArrowRight, Menu } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "../ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog"
import { Separator } from "../ui/separator"
import { BRAND, NAV_LINKS, ROUTES } from "../../config/brand"
import { BrandMark } from "../BrandMark"

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleMobileNavClick = (href) => {
    setMobileOpen(false)
    const id = href.replace("#", "")
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label={`${BRAND.name} home`}
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <BrandMark />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Button
              key={item.href}
              variant="ghost"
              size="sm"
              render={<a href={item.href} />}
              nativeButton={false}
            >
              {item.label}
            </Button>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            variant="ghost"
            size="sm"
            render={<Link to={ROUTES.LOGIN} />}
            nativeButton={false}
          >
            Log in
          </Button>
          <Button
            size="sm"
            render={<Link to={ROUTES.SIGNUP} />}
            nativeButton={false}
          >
            Get started
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Button
            size="sm"
            render={<Link to={ROUTES.SIGNUP} />}
            nativeButton={false}
          >
            Get started
          </Button>
          <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
            <DialogTrigger
              render={
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Open navigation menu"
                />
              }
            >
              <Menu />
            </DialogTrigger>
            <DialogContent className="top-4 translate-y-0 sm:max-w-sm">
              <DialogHeader>
                <DialogTitle className="flex items-center">
                  <BrandMark />
                </DialogTitle>
              </DialogHeader>
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-1 pt-2"
              >
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(event) => {
                      event.preventDefault()
                      handleMobileNavClick(item.href)
                    }}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <Separator />
              <div className="flex flex-col gap-2">
                <Button
                  variant="outline"
                  className="w-full justify-center"
                  render={<Link to={ROUTES.LOGIN} />}
                  nativeButton={false}
                  onClick={() => setMobileOpen(false)}
                >
                  Log in
                </Button>
                <Button
                  className="w-full justify-center"
                  render={<Link to={ROUTES.SIGNUP} />}
                  nativeButton={false}
                  onClick={() => setMobileOpen(false)}
                >
                  Get started
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  )
}
