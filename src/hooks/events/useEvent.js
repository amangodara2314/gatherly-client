import { useQuery } from "@tanstack/react-query"
import { QUERY_KEYS } from "../../constants/queryKeys"
import { useAuth } from "../auth/useAuth"
import { eventService } from "../../services/eventService"

export function useEvent(eventId) {
  const { isAuthenticated } = useAuth()

  return useQuery({
    queryKey: QUERY_KEYS.EVENTS.DETAIL(eventId),
    queryFn: () => eventService.getEventById(eventId),
    enabled: isAuthenticated && Boolean(eventId),
  })
}
