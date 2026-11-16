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
        <main className="min-w-0 flex-1 overflow-y-auto px-4 pb-16 pt-20 sm:px-6 sm:pb-24 lg:px-8 lg:pb-[116px] lg:pt-8">
          <div className="flex w-full max-w-[1100px] flex-col gap-6 sm:gap-8">
            {children}
          </div>
        </main>
      </div>
    </DashboardAuthGuard>
  )
}
