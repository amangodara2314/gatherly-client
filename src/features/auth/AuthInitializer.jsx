import { useEffect, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { ROUTES } from "../../constants/appConstants";
import { QUERY_KEYS } from "../../constants/queryKeys";
import { clearAccessToken } from "../../config/axios";
import { authService } from "../../services/authService";
import { sessionRestored, sessionRestoreFailed } from "./authSlice";

function isWithinRoute(pathname, route) {
  return pathname === route || pathname.startsWith(`${route}/`);
}

export function AuthInitializer() {
  const location = useLocation();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const isInitializing = useSelector((state) => state.auth.isInitializing);
  const restoreStarted = useRef(false);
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
    const isProtectedRoute =
      isWithinRoute(location.pathname, ROUTES.DASHBOARD) ||
      isWithinRoute(location.pathname, ROUTES.ADMIN);
    if (!isInitializing) {
      restoreStarted.current = false;
      return;
    }
    if (!isProtectedRoute || restoreStarted.current) return;

    restoreStarted.current = true;
    restoreSession();
  }, [isInitializing, location.pathname, restoreSession]);

  return null;
}
