import { useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { useLocation } from "react-router-dom";
import { ROUTES } from "../../constants/appConstants";
import { QUERY_KEYS } from "../../constants/queryKeys";
import { clearAccessToken } from "../../config/axios";
import { authService } from "../../services/authService";
import { sessionRestored, sessionRestoreFailed } from "./authSlice";

export function AuthInitializer() {
  const location = useLocation();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const { mutate: restoreSession } = useMutation({
    mutationFn: () => authService.getCurrentUser(),
    onSuccess: (session) => {
      dispatch(sessionRestored(session));
      queryClient.setQueryData(QUERY_KEYS.AUTH.CURRENT_USER, session.user);
    },
    onError: () => {
      clearAccessToken();
      dispatch(sessionRestoreFailed());
    },
  });

  useEffect(() => {
    const isGuestRoute =
      location.pathname === ROUTES.HOME ||
      location.pathname.startsWith("/event/") ||
      location.pathname.startsWith("/registration/confirmation/");
    if (isGuestRoute) return;

    restoreSession();
  }, [location.pathname, restoreSession]);

  return null;
}
