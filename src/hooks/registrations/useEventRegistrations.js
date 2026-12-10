import { useQuery } from "@tanstack/react-query"
import { QUERY_KEYS } from "../../constants/queryKeys"
import { useAuth } from "../auth/useAuth"
import { registrationService } from "../../services/registrationService"

export function useEventRegistrations(eventId) {
  const { isAuthenticated } = useAuth()

  return useQuery({
    queryKey: QUERY_KEYS.REGISTRATIONS.BY_EVENT(eventId),
    queryFn: () => registrationService.getEventRegistrations(eventId),
    enabled: isAuthenticated && Boolean(eventId),
  })
}
