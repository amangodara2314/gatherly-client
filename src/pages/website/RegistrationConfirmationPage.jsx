import { useParams } from "react-router-dom"
import { Skeleton } from "../../components/ui/skeleton"
import { RegistrationConfirmation } from "../../components/registration/RegistrationConfirmation"
import { RegistrationUnavailable } from "../../components/registration/RegistrationUnavailable"
import {
  isValidRegistrationId,
  normalizeRegistrationId,
  useRegistrationConfirmation,
} from "../../hooks/registrations/useRegistrationConfirmation"

function ConfirmationLoading() {
  return (
    <main
      className="mx-auto flex min-h-screen w-full max-w-3xl items-center px-4 py-10 sm:px-6"
      aria-label="Loading registration confirmation"
      aria-busy="true"
    >
      <div className="flex w-full flex-col gap-5 rounded-xl border p-6">
        <Skeleton className="mx-auto size-14 rounded-full" />
        <Skeleton className="mx-auto h-8 w-64" />
        <Skeleton className="h-24 w-full rounded-xl" />
        <Skeleton className="h-32 w-full rounded-xl" />
      </div>
    </main>
  )
}

export function RegistrationConfirmationPage() {
  const { registrationId: routeId } = useParams()
  const registrationId = normalizeRegistrationId(routeId)
  const isValid = isValidRegistrationId(registrationId)
  const confirmationQuery = useRegistrationConfirmation(registrationId)

  if (!isValid) {
    return (
      <RegistrationUnavailable message="This registration ID is not in the expected format. Check the ID and try again." />
    )
  }
  if (confirmationQuery.isLoading) return <ConfirmationLoading />

  if (confirmationQuery.isError) {
    const notFound =
      confirmationQuery.error?.status === 404 ||
      confirmationQuery.error?.response?.status === 404
    return (
      <RegistrationUnavailable
        message={
          notFound
            ? "We couldn’t find a registration with this ID."
            : confirmationQuery.error?.message ||
              "Please try again in a moment."
        }
        onRetry={notFound ? undefined : () => confirmationQuery.refetch()}
      />
    )
  }

  const response = confirmationQuery.data?.data ?? confirmationQuery.data
  const registration = response?.registration
  const event = response?.event

  if (!registration || !event) {
    return (
      <RegistrationUnavailable message="The confirmation details are incomplete or no longer available." />
    )
  }

  return (
    <RegistrationConfirmation
      registration={registration}
      event={event}
    />
  )
}
