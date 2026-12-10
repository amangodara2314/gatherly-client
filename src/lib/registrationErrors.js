function getValidationIssues(error) {
  const details = error?.details ?? error?.response?.data?.details
  if (Array.isArray(details)) return details
  if (Array.isArray(details?.details)) return details.details
  return []
}

export function getRegistrationError(error, fields) {
  const status = error?.status ?? error?.response?.status
  const message =
    error?.message ||
    error?.response?.data?.message ||
    "Registration could not be completed. Please try again."

  if (status === 400) {
    const fieldErrors = {}
    const generalMessages = []
    const knownKeys = new Set((fields || []).map((field) => field.key))

    for (const issue of getValidationIssues(error)) {
      const path = String(issue.path || "")
      const key = path.replace(/^body\.answers\./, "").replace(/^answers\./, "")
      if (knownKeys.has(key)) {
        fieldErrors[key] = issue.message
      } else if (issue.message) {
        generalMessages.push(issue.message)
      }
    }

    return {
      status,
      code: "validation",
      fieldErrors,
      message:
        generalMessages.join(" ") ||
        (Object.keys(fieldErrors).length ? "" : message),
    }
  }

  if (status === 404) {
    return {
      status,
      code: "event_unavailable",
      fieldErrors: {},
      message: "This event is no longer available for registration.",
    }
  }

  if (status === 409) {
    let code = "conflict"
    let friendlyMessage =
      "Registration is currently unavailable. Your answers have been kept."
    if (/already registered/i.test(message)) {
      code = "duplicate_email"
      friendlyMessage =
        "This email address is already registered for this event. Check your email for your existing registration."
    } else if (/hasn.t opened|not opened/i.test(message)) {
      code = "not_started"
      friendlyMessage =
        "Registration has not opened yet. Your answers have been kept."
    } else if (/registration.*ended|period.*ended/i.test(message)) {
      code = "ended"
      friendlyMessage =
        "The registration period has ended. Your answers have been kept."
    } else if (/registrations?.*closed/i.test(message)) {
      code = "closed"
      friendlyMessage =
        "Registration is closed for this event. Your answers have been kept."
    } else if (/sold out/i.test(message)) {
      if (/event is sold out/i.test(message)) {
        code = "event_sold_out"
        friendlyMessage =
          "This event is sold out. Your answers have been kept."
      } else {
        code = "category_sold_out"
        friendlyMessage =
          "That ticket category is sold out. Choose another available category; your answers have been kept."
      }
    } else if (/many people|contention|try again/i.test(message)) {
      code = "contention"
      friendlyMessage =
        "Registration is busy right now. Please try again in a moment; your answers have been kept."
    }

    return { status, code, fieldErrors: {}, message: friendlyMessage }
  }

  if (status === 429) {
    const retryHint = /few minutes|minutes before/i.test(message)
      ? ""
      : " Please wait a few minutes before trying again."
    return {
      status,
      code: "rate_limit",
      fieldErrors: {},
      message: `${message}${retryHint}`,
    }
  }

  return { status, code: "general", fieldErrors: {}, message }
}
