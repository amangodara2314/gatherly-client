import { Navigate, Outlet, useLocation } from "react-router-dom"
import { PageLoader } from "../components/shared/PageLoader"
import { ROUTES, USER_ROLES } from "../constants/appConstants"
import { useAuth } from "../hooks/auth/useAuth"

function getRoleHome(role) {
  return role === USER_ROLES.ADMIN ? ROUTES.ADMIN : ROUTES.DASHBOARD
}

export function ProtectedRoute({ allowedRoles }) {
  const { isAuthenticated, isInitializing, user } = useAuth()
  const location = useLocation()

  if (isInitializing) {
    return <PageLoader label="Restoring your session..." />
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location }} />
  }

  if (
    Array.isArray(allowedRoles) &&
    allowedRoles.length > 0 &&
    !allowedRoles.includes(user?.role)
  ) {
    return <Navigate to={getRoleHome(user?.role)} replace />
  }

  return <Outlet />
}
