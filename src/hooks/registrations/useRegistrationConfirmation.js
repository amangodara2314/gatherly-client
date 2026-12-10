import { useQuery } from "@tanstack/react-query"
import { QUERY_KEYS } from "../../constants/queryKeys"
import { registrationService } from "../../services/registrationService"

const REGISTRATION_ID_PATTERN = /^EVT-[A-HJ-NP-Z2-9]{6}$/

export function normalizeRegistrationId(value) {
  return String(value || "").trim().toUpperCase()
}

export function isValidRegistrationId(value) {
  return REGISTRATION_ID_PATTERN.test(normalizeRegistrationId(value))
}

export function useRegistrationConfirmation(registrationId) {
  const normalizedId = normalizeRegistrationId(registrationId)
  const isValid = isValidRegistrationId(normalizedId)

  return useQuery({
    queryKey: QUERY_KEYS.REGISTRATIONS.PUBLIC_CONFIRMATION(normalizedId),
    queryFn: () => registrationService.getGuestConfirmation(normalizedId),
    enabled: isValid,
    staleTime: 0,
    gcTime: 0,
    refetchOnWindowFocus: false,
    retry: false,
  })
}
