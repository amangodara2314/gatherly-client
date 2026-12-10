import { useQuery } from "@tanstack/react-query"
import { QUERY_KEYS } from "../../constants/queryKeys"
import { useAuth } from "../auth/useAuth"
import { registrationService } from "../../services/registrationService"

export function useEventRegistrations(eventId, filters = {}) {
  const { isAuthenticated } = useAuth()

  return useQuery({
    queryKey: QUERY_KEYS.REGISTRATIONS.BY_EVENT(eventId, filters),
    queryFn: ({ signal }) =>
      registrationService.getEventRegistrations(eventId, filters, { signal }),
    enabled: isAuthenticated && Boolean(eventId),
    staleTime: 0,
    gcTime: 0,
    refetchOnMount: "always",
    retry: false,
  })
}
