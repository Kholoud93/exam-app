import { DashboardAuthGuard } from "@/components/auth/dashboard-auth-guard"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <DashboardAuthGuard>
      <div className="flex min-h-full bg-[#f3f5f9]">
        <DashboardSidebar />
        <main className="min-w-0 flex-1 overflow-y-auto px-8 pb-[116px] pt-8">
          <div className="flex w-full max-w-[1100px] flex-col gap-8">{children}</div>
        </main>
      </div>
    </DashboardAuthGuard>
  )
}
