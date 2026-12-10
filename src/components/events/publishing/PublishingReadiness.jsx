import { Alert, AlertDescription, AlertTitle } from "../../ui/alert"
import { Link } from "react-router-dom"
import { ROUTES } from "../../../constants/appConstants"

const READINESS_GUIDANCE = [
  {
    matches: ["ticketCategories"],
    guidance: "Add at least one ticket category before publishing.",
    getHref: (eventId) => ROUTES.EVENT_TICKETS(eventId),
    linkLabel: "Manage ticket categories",
  },
  {
    matches: ["registrationEnd"],
    guidance: "Set a future registration end date or clear the current date.",
    getHref: (eventId) => ROUTES.EVENT_REGISTRATION_SETTINGS(eventId),
    linkLabel: "Review registration settings",
  },
  {
    matches: ["landingPage.hero.heading", "landingPage.heroHeading"],
    guidance: "Add a heading to the event landing page.",
  },
]

function getProblems(error) {
  const details = error?.details
  if (Array.isArray(details?.details)) return details.details
  if (Array.isArray(details)) return details
  return []
}

function getGuidance(path) {
  return READINESS_GUIDANCE.find((item) => item.matches.includes(path))
}

export function PublishingReadiness({ error, eventId }) {
  if (!error) return null

  const problems = getProblems(error)
  const isRestricted = error.status === 403
  const title =
    isRestricted
      ? "Publishing is restricted"
      : error.status === 409
        ? "Event status could not be changed"
        : error.status === 404
          ? "Event is unavailable"
          : problems.length
            ? "Complete these items before publishing"
            : "Publishing action failed"

  return (
    <Alert variant="destructive">
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription className="flex flex-col gap-3">
        <p>
          {error.message ||
            "The event status could not be changed. Please try again."}
        </p>
        {problems.length > 0 && (
          <ul className="flex list-disc flex-col gap-3 pl-5">
            {problems.map((problem, index) => {
              const guidance = getGuidance(problem.path)
              return (
                <li key={`${problem.path || "readiness"}-${index}`}>
                  <p className="font-medium text-destructive">
                    {problem.message || "This event needs an update."}
                  </p>
                  {guidance && (
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span>{guidance.guidance}</span>
                      {guidance.getHref && (
                        <Link
                          to={guidance.getHref(eventId)}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium underline underline-offset-4"
                        >
                          {guidance.linkLabel}
                        </Link>
                      )}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </AlertDescription>
    </Alert>
  )
}
