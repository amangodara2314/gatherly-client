function getRegistrationState(event, ticketCategories) {
  if (
    event.takedown?.isTakenDown ||
    event.status === "draft" ||
    event.status === "cancelled"
  ) {
    return { open: false, reason: "unavailable" };
  }
  if (event.status === "closed") return { open: false, reason: "closed" };

  const now = Date.now();
  const registrationStart = event.registrationStart
    ? new Date(event.registrationStart).getTime()
    : null;
  const registrationEnd = event.registrationEnd
    ? new Date(event.registrationEnd).getTime()
    : null;
  if (registrationStart && now < registrationStart) {
    return { open: false, reason: "not_started" };
  }
  if (registrationEnd && now > registrationEnd) {
    return { open: false, reason: "ended" };
  }
  if (
    ticketCategories.length &&
    ticketCategories.every((category) => category.remaining <= 0)
  ) {
    return { open: false, reason: "sold_out" };
  }
  return { open: true, reason: null };
}

export function createLandingPagePreviewEvent(event, landingPage) {
  const categories = Array.isArray(event.ticketCategories)
    ? event.ticketCategories
    : [];
  const eventRemaining =
    event.maxRegistrations == null
      ? Number.POSITIVE_INFINITY
      : Math.max(
          Number(event.maxRegistrations) - (Number(event.registeredCount) || 0),
          0,
        );
  const categoryTotal = categories.reduce(
    (total, category) =>
      total +
      Math.max(
        (Number(category.quantity) || 0) - (Number(category.registered) || 0),
        0,
      ),
    0,
  );
  const seatsRemaining = Math.min(eventRemaining, categoryTotal);
  const ticketCategories = categories.map((category) => {
    const categoryRemaining = Math.max(
      (Number(category.quantity) || 0) - (Number(category.registered) || 0),
      0,
    );
    const remaining = Math.max(
      Math.min(categoryRemaining, eventRemaining),
      0,
    );
    return {
      _id: category._id,
      name: category.name,
      description: category.description || "",
      remaining,
      soldOut: remaining <= 0,
    };
  });
  const registration = getRegistrationState(event, ticketCategories);

  return {
    ...event,
    organization:
      event.organization ||
      (event.orgId && typeof event.orgId === "object"
        ? {
            name: event.orgId.name || event.orgId.organizationName,
            logoUrl: event.orgId.logoUrl,
          }
        : null),
    landingPage,
    ticketCategories,
    registration: {
      ...registration,
      opensAt: event.registrationStart || null,
      closesAt: event.registrationEnd || null,
      seatsRemaining,
    },
  };
}
