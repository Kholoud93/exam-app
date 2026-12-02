import { BookOpen, CodeXml, MessageSquare, ScrollText } from "lucide-react"

// Constants
const features = [
  {
    title: "Tailored Diplomas",
    description:
      "Choose from specialized tracks like Frontend, Backend, and Mobile Development.",
    icon: ScrollText,
  },
  {
    title: "Focused Exams",
    description:
      "Access topic-specific tests including HTML, CSS, JavaScript, and more.",
    icon: BookOpen,
  },
  {
    title: "Smart Multi-Step Forms",
    description:
      "Progress through guided assessments with clear steps and instant feedback.",
    icon: MessageSquare,
  },
]

// Component
export function AuthBrandingPanel() {
  // Render
  return (
    <aside className="relative hidden h-full flex-col justify-center bg-linear-to-br from-auth-panel-from to-auth-panel-to px-8 py-18 md:flex md:px-12 lg:px-16 xl:px-20">
      <div className="mx-auto w-full max-w-lg space-y-8 lg:space-y-10">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <CodeXml className="size-5" aria-hidden="true" />
          </div>
          <span className="text-xl font-bold text-primary">Exam App</span>
        </div>

        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-[2.5rem] lg:leading-tight">
          Empower your learning journey with our smart exam platform.
        </h1>

        <ul className="space-y-5 lg:space-y-6">
          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <li key={feature.title} className="flex gap-3 sm:gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-primary/30 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 space-y-1">
                  <h2 className="font-semibold text-primary">{feature.title}</h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </aside>
  )
}
