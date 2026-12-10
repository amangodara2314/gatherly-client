import { LogOut, ShieldAlert } from "lucide-react"
import { BrandMark } from "../../components/BrandMark"
import { Badge } from "../../components/ui/badge"
import { Button } from "../../components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card"
import { useAuth } from "../../hooks/auth/useAuth"

export function AdminDashboardPage() {
  const { user, logout } = useAuth()

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <header className="border-b border-border bg-surface-subtle">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <BrandMark />
            <Badge variant="accent">Admin</Badge>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={logout}>
            <LogOut data-icon="inline-start" />
            Log out
          </Button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <ShieldAlert className="size-4 text-primary" />
              <CardTitle>Platform Administration</CardTitle>
            </div>
            <CardDescription>
              Role-gated administration console for platform operators.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Signed in as{" "}
            <span className="font-medium text-foreground">
              {user?.email || user?.id || "Administrator"}
            </span>
            .
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
