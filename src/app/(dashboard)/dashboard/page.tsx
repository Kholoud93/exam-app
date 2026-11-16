import { DiplomaCard } from "@/components/dashboard/diploma-card"
import { DiplomasHeader } from "@/components/dashboard/diplomas-header"
import { diplomas } from "@/features/diplomas/data/diplomas"

export default function DashboardPage() {
  return (
    <div className="rounded-2xl bg-background p-5 shadow-sm sm:p-6">
      <div className="space-y-5">
        <DiplomasHeader />

        <section
          aria-label="Diplomas"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {diplomas.map((diploma) => (
            <DiplomaCard key={diploma.id} diploma={diploma} />
          ))}
        </section>
      </div>
    </div>
  )
}
