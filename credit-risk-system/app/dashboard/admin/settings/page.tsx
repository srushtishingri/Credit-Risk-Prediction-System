import { SystemSettings } from "@/components/admin/system-settings"
import { ModelConfiguration } from "@/components/admin/model-configuration"
import { RiskThresholds } from "@/components/admin/risk-thresholds"

export default function SettingsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">System Settings</h2>
      </div>

      <div className="space-y-6">
        <SystemSettings />
        <ModelConfiguration />
        <RiskThresholds />
      </div>
    </div>
  )
}
