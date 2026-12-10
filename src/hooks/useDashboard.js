import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "../constants/queryKeys";
import { useAuth } from "./auth/useAuth";
import { dashboardService } from "../services/dashboardService";

export function useDashboard() {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: QUERY_KEYS.DASHBOARD,
    queryFn: () => dashboardService.getDashboard(),
    enabled: isAuthenticated,
  });
}
