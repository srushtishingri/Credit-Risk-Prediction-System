import { AdminOverview } from "@/components/admin/admin-overview"
import { SystemHealth } from "@/components/admin/system-health"
import { QuickActions } from "@/components/admin/quick-actions"

export default function AdminPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">System Administration</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">Admin Panel</span>
        </div>
      </div>

      <div className="space-y-4">
        <AdminOverview />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="col-span-2">
            <SystemHealth />
          </div>
          <div className="col-span-1">
            <QuickActions />
          </div>
        </div>
      </div>
    </div>
  )
}
