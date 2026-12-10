import { Link } from "react-router-dom"
import { Alert, AlertDescription, AlertTitle } from "../ui/alert"
import { Button } from "../ui/button"
import { ROUTES } from "../../constants/appConstants"

export function RegistrationUnavailable({ message, onRetry }) {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-4 py-16 sm:px-6">
      <Alert variant="destructive">
        <AlertTitle>Registration details are unavailable</AlertTitle>
        <AlertDescription className="flex flex-col gap-4">
          <span>{message}</span>
          <div className="flex flex-wrap gap-2">
            {onRetry && (
              <Button type="button" variant="outline" onClick={onRetry}>
                Try again
              </Button>
            )}
            <Button render={<Link to={ROUTES.HOME} />} nativeButton={false}>
              Return to Gatherly
            </Button>
          </div>
        </AlertDescription>
      </Alert>
    </main>
  )
}
