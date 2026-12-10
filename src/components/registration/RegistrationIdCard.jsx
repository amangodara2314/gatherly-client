import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { toast } from "sonner"
import { Button } from "../ui/button"

export function RegistrationIdCard({ registrationId }) {
  const [copied, setCopied] = useState(false)

  async function copyId() {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard access is unavailable in this browser.")
      }
      await navigator.clipboard.writeText(registrationId)
      setCopied(true)
      toast.success("Registration ID copied.")
      window.setTimeout(() => setCopied(false), 1800)
    } catch (error) {
      toast.error(error.message || "Could not copy the registration ID.")
    }
  }

  return (
    <div className="flex flex-col gap-4 rounded-xl border bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
          Registration ID
        </p>
        <p className="mt-1 font-mono text-2xl font-semibold tracking-[0.12em] sm:text-3xl">
          {registrationId}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Keep this ID to refer to your registration.
        </p>
      </div>
      <Button type="button" variant="outline" onClick={copyId}>
        {copied ? (
          <Check data-icon="inline-start" />
        ) : (
          <Copy data-icon="inline-start" />
        )}
        {copied ? "Copied" : "Copy ID"}
      </Button>
    </div>
  )
}
