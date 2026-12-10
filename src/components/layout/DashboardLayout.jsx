import {
  CalendarDays,
  LayoutDashboard,
  LogOut,
  PlusCircle,
} from "lucide-react";
import { Link, NavLink, Outlet, useMatch } from "react-router-dom";
import { BRAND } from "../../config/brand";
import { ROUTES } from "../../constants/appConstants";
import { useAuth } from "../../hooks/auth/useAuth";
import { BrandMark } from "../BrandMark";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "../ui/sidebar";

const ORGANIZATION_NAVIGATION = [
  {
    label: "Overview",
    to: ROUTES.DASHBOARD,
    icon: LayoutDashboard,
    end: true,
  },
  {
    label: "Events",
    to: ROUTES.DASHBOARD_EVENTS,
    icon: CalendarDays,
    end: true,
  },
];

function OrganizationNavItem({ item }) {
  const isActive = Boolean(useMatch({ path: item.to, end: item.end }));
  const Icon = item.icon;

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        render={<NavLink to={item.to} end={item.end} />}
        isActive={isActive}
        tooltip={item.label}
      >
        <Icon />
        <span>{item.label}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

export function DashboardLayout() {
  const { user, logout } = useAuth();
  const organization = user?.organization?.name || "Organization workspace";
  const initials = organization
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <div className="flex min-w-0 items-center gap-2.5 px-2 py-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
            <Avatar size="sm">
              <AvatarFallback>{initials || "OR"}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 group-data-[collapsible=icon]:hidden">
              <p className="truncate text-sm font-semibold">{organization}</p>
              <p className="truncate text-[11px] text-muted-foreground">
                Organization workspace
              </p>
            </div>
          </div>
        </SidebarHeader>

        <SidebarSeparator className="mx-0" />

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {ORGANIZATION_NAVIGATION.map((item) => (
                  <OrganizationNavItem key={item.to} item={item} />
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter>
          <div className="flex items-center gap-2 rounded-lg border border-sidebar-border bg-sidebar-accent/40 p-2 group-data-[collapsible=icon]:justify-center">
            <Avatar size="sm">
              <AvatarFallback>
                {(user?.email || "OR").slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
              <p className="truncate text-xs font-medium">
                {user?.email || "Organization account"}
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                {user?.role || "org"}
              </p>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="group-data-[collapsible=icon]:hidden"
              onClick={logout}
              aria-label="Log out"
            >
              <LogOut />
            </Button>
          </div>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <SidebarInset className="min-w-0">
        <header className="flex h-15.5 shrink-0 items-center justify-between gap-3 border-b border-border bg-background px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-5" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                Organizer Dashboard
              </p>
              <p className="hidden truncate text-xs text-muted-foreground sm:block">
                Manage your events and registrations
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Badge variant="accent" className="hidden sm:inline-flex">
              Organization Workspace
            </Badge>
            <Button
              size="sm"
              render={<Link to={ROUTES.DASHBOARD_CREATE_EVENT} />}
              nativeButton={false}
            >
              <PlusCircle data-icon="inline-start" />
              <span className="hidden sm:inline">New event</span>
              <span className="sm:hidden">Create</span>
            </Button>
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-screen-2xl flex-1 flex-col px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
