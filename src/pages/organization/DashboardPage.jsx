import { DashboardError } from "../../components/dashboard/DashboardError"
import { DashboardHeader } from "../../components/dashboard/DashboardHeader"
import { DashboardSkeleton } from "../../components/dashboard/DashboardSkeleton"
import { DashboardStats } from "../../components/dashboard/DashboardStats"
import { PastEvents } from "../../components/dashboard/PastEvents"
import { RecentRegistrations } from "../../components/dashboard/RecentRegistrations"
import { UpcomingEvents } from "../../components/dashboard/UpcomingEvents"
import { useDashboard } from "../../hooks/useDashboard"

export function DashboardPage() {
  const dashboardQuery = useDashboard()

  if (dashboardQuery.isLoading) {
    return <DashboardSkeleton />
  }

  if (dashboardQuery.isError) {
    return (
      <DashboardError
        error={dashboardQuery.error}
        onRetry={() => dashboardQuery.refetch()}
        isRetrying={dashboardQuery.isFetching}
      />
    )
  }

  const dashboard = dashboardQuery.data?.data ?? {}
  const stats = dashboard.stats ?? {}
  const upcoming = Array.isArray(dashboard.upcoming) ? dashboard.upcoming : []
  const past = Array.isArray(dashboard.past) ? dashboard.past : []
  const recentRegistrations = Array.isArray(dashboard.recentRegistrations)
    ? dashboard.recentRegistrations
    : []

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 pb-8">
      <DashboardHeader />
      <DashboardStats stats={stats} />
      <div className="grid items-start gap-4 2xl:grid-cols-[minmax(0,1.55fr)_minmax(18rem,0.85fr)]">
        <UpcomingEvents events={upcoming} />
        <PastEvents events={past} />
      </div>
      <RecentRegistrations registrations={recentRegistrations} />
    </div>
  )
}
