import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { Alert, AlertDescription, AlertTitle } from "../../ui/alert";
import { canRegisterForEvent } from "../../../lib/publicEventUtils";
import { DynamicRegistrationForm } from "./DynamicRegistrationForm";
import { RegistrationAvailability } from "./RegistrationAvailability";
import { TicketCategorySelector } from "./TicketCategorySelector";
import { ROUTES } from "../../../constants/appConstants";
import { QUERY_KEYS } from "../../../constants/queryKeys";
import { useRegisterForEvent } from "../../../hooks/registrations/useRegisterForEvent";
import { isValidRegistrationId } from "../../../hooks/registrations/useRegistrationConfirmation";
import { getRegistrationError } from "../../../lib/registrationErrors";
import {
  getRegistrationConfigurationErrors,
  validateRegistrationAnswers,
} from "../../../lib/registrationValidation";

function getRegistrationId(response) {
  return (
    response?.data?.registration?.registrationId ??
    response?.registration?.registrationId
  );
}

export function PublicEventRegistration({ event, slug }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const registrationMutation = useRegisterForEvent();
  const categories = Array.isArray(event.ticketCategories)
    ? event.ticketCategories
    : [];
  const fields = Array.isArray(event.formFields) ? event.formFields : [];
  const configurationErrors = useMemo(
    () => getRegistrationConfigurationErrors(fields),
    [fields],
  );
  const allSoldOut =
    categories.length > 0 &&
    categories.every(
      (category) =>
        Boolean(category.soldOut) || (Number(category.remaining) || 0) <= 0,
    );
  const [selectedId, setSelectedId] = useState(null);
  const [values, setValues] = useState({});
  const [touched, setTouched] = useState({});
  const [serverFieldErrors, setServerFieldErrors] = useState({});
  const [generalError, setGeneralError] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [registrationBlocked, setRegistrationBlocked] = useState(false);
  const selectedCategory = categories.find(
    (category) =>
      String(category._id) === String(selectedId) &&
      !category.soldOut &&
      (Number(category.remaining) || 0) > 0,
  );
  const registrationOpen =
    event.registration?.open === true && !registrationBlocked;
  const registrationAvailable =
    canRegisterForEvent(event) && !registrationBlocked;
  const validation = validateRegistrationAnswers(fields, values);
  const fieldErrors = Object.fromEntries(
    fields.map((field) => [
      field.key,
      serverFieldErrors[field.key] ||
        ((submitted || touched[field.key]) && validation.errors[field.key]) ||
        "",
    ]),
  );
  const canSubmit =
    registrationAvailable &&
    Boolean(selectedCategory) &&
    configurationErrors.length === 0;

  function handleFieldChange(field, value) {
    setValues((current) => ({ ...current, [field.key]: value }));
    setServerFieldErrors((current) => {
      if (!current[field.key]) return current;
      const next = { ...current };
      delete next[field.key];
      return next;
    });
    setGeneralError((current) =>
      current?.code === "duplicate_email" && field.mapsTo !== "email"
        ? current
        : null,
    );
  }

  async function handleSubmit(submitEvent) {
    submitEvent.preventDefault();
    if (registrationMutation.isPending) return;

    setSubmitted(true);
    setTouched((current) => ({
      ...current,
      ...Object.fromEntries(fields.map((field) => [field.key, true])),
    }));
    setGeneralError(null);
    setServerFieldErrors({});

    if (!selectedCategory) {
      setGeneralError({
        code: "category_required",
        message: "Choose an available ticket category before continuing.",
      });
      return;
    }
    if (configurationErrors.length) return;
    if (Object.keys(validation.errors).length) return;

    try {
      const response = await registrationMutation.mutateAsync({
        slug,
        payload: {
          ticketCategoryId: selectedCategory._id,
          answers: validation.answers,
        },
      });
      const registrationId = getRegistrationId(response);
      if (!isValidRegistrationId(registrationId)) {
        registrationMutation.reset();
        throw new Error(
          "Registration could not be confirmed. Please contact the event organizer before trying again.",
        );
      }

      setValues({});
      setTouched({});
      setServerFieldErrors({});
      setSelectedId(null);
      setSubmitted(false);
      registrationMutation.reset();
      navigate(ROUTES.REGISTRATION_CONFIRMATION(registrationId));
    } catch (error) {
      const result = getRegistrationError(error, fields);
      setServerFieldErrors(result.fieldErrors);
      setGeneralError(result.message ? result : null);
      registrationMutation.reset();
      if (result.code === "event_unavailable") setRegistrationBlocked(true);
      if ([404, 409].includes(result.status)) {
        queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.EVENTS.PUBLIC(slug),
        });
      }
    }
  }

  return (
    <section
      id="tickets"
      className="border-y"
      style={{
        borderColor: "color-mix(in srgb, var(--event-text) 12%, transparent)",
        backgroundColor:
          "color-mix(in srgb, var(--event-primary) 3%, var(--event-background))",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-[0.18em]"
              style={{ color: "var(--event-primary)" }}
            >
              Tickets
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Save your place
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 opacity-70">
              Choose the ticket category that works for you. Availability is
              updated by the event organizer.
            </p>
            <div className="mt-6">
              <RegistrationAvailability
                registration={event.registration}
                allSoldOut={allSoldOut}
                hasCategories={categories.length > 0}
              />
            </div>
            {configurationErrors.map((message) => (
              <Alert key={message} className="mt-4" variant="destructive">
                <AlertTitle>Registration form unavailable</AlertTitle>
                <AlertDescription>{message}</AlertDescription>
              </Alert>
            ))}
          </div>

          <div className="min-w-0">
            {generalError?.message && (
              <Alert className="mb-4" variant="destructive">
                <AlertTitle>Registration could not be completed</AlertTitle>
                <AlertDescription>{generalError.message}</AlertDescription>
              </Alert>
            )}
            <TicketCategorySelector
              categories={categories}
              selectedId={selectedId}
              disabled={!registrationOpen}
              onSelect={(categoryId) => {
                setSelectedId(categoryId);
                setGeneralError((current) =>
                  current?.code === "duplicate_email" ? current : null,
                );
              }}
            />
            {registrationAvailable && selectedCategory && (
              <DynamicRegistrationForm
                fields={fields}
                categoryName={selectedCategory.name}
                values={values}
                fieldErrors={fieldErrors}
                isPending={registrationMutation.isPending}
                canSubmit={canSubmit}
                onChange={handleFieldChange}
                onBlur={(fieldKey) =>
                  setTouched((current) => ({ ...current, [fieldKey]: true }))
                }
                onSubmit={handleSubmit}
              />
            )}
            {registrationAvailable &&
              !selectedCategory &&
              categories.length > 0 && (
                <p className="mt-4 text-sm opacity-65">
                  Select an available category to continue to the registration
                  form.
                </p>
              )}
          </div>
        </div>
      </div>
    </section>
  );
}
