import { useQuery } from "@tanstack/react-query"
import { QUERY_KEYS } from "../../constants/queryKeys"
import { useAuth } from "../auth/useAuth"
import { eventService } from "../../services/eventService"

export function useEvents(filters = {}) {
  const { isAuthenticated } = useAuth()

  return useQuery({
    queryKey: QUERY_KEYS.EVENTS.LIST(filters),
    queryFn: () => eventService.getEvents(filters),
    enabled: isAuthenticated,
  })
}
