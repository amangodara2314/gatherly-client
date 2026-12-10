import { AlertCircle } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "../ui/alert"
import { Button } from "../ui/button"

export function DashboardError({ error, onRetry, isRetrying }) {
  return (
    <Alert variant="destructive">
      <AlertCircle />
      <AlertTitle>Dashboard data is unavailable</AlertTitle>
      <AlertDescription className="flex flex-col items-start gap-3">
        <span>
          {error?.message || "We couldn't load your organization's dashboard."}
        </span>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={isRetrying}
          onClick={onRetry}
        >
          {isRetrying ? "Retrying..." : "Try again"}
        </Button>
      </AlertDescription>
    </Alert>
  )
}
