import { useQuery } from "@tanstack/react-query"
import { QUERY_KEYS } from "../../constants/queryKeys"
import { eventService } from "../../services/eventService"

export function usePublicEvent(slug) {
  return useQuery({
    queryKey: QUERY_KEYS.EVENTS.PUBLIC(slug),
    queryFn: () => eventService.getPublicEvent(slug),
    enabled: Boolean(slug),
    retry: false,
  })
}
