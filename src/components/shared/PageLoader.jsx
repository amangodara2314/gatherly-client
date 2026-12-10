import { Spinner } from "../ui/spinner"

export function PageLoader({ label = "Loading..." }) {
  return (
    <div className="flex min-h-svh w-full flex-col items-center justify-center gap-3 bg-background px-4 text-center">
      <Spinner className="size-6 text-primary" />
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  )
}
