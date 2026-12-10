import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "../../constants/queryKeys";
import { useAuth } from "../auth/useAuth";
import { landingPageService } from "../../services/landingPageService";

export function useLandingPage(eventId) {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: QUERY_KEYS.LANDING_PAGE.DETAIL(eventId),
    queryFn: () => landingPageService.getLandingPage(eventId),
    enabled: isAuthenticated && Boolean(eventId),
  });
}
