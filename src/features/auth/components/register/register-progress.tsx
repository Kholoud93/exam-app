import { cn } from "@/lib/utils"

// Props
type RegisterProgressProps = {
  currentStep: 1 | 2 | 3 | 4
}

// Constants
const STEPS = [1, 2, 3, 4] as const

// Component
export function RegisterProgress({ currentStep }: RegisterProgressProps) {
  // Render
  return (
    <div
      className="flex items-center justify-center"
      role="list"
      aria-label={`Registration progress, step ${currentStep} of 4`}
    >
      {STEPS.map((step, index) => {
        const isActive = step <= currentStep
        const isConnectorComplete = step < currentStep

        return (
          <div key={step} className="flex items-center" role="listitem">
            <span
              className={cn(
                "size-2.5 shrink-0 rotate-45 rounded-[2px] border",
                isActive
                  ? "border-primary bg-primary"
                  : "border-primary/40 bg-transparent"
              )}
              aria-current={step === currentStep ? "step" : undefined}
            />
            {index < STEPS.length - 1 ? (
              <span
                className={cn(
                  "mx-1 h-px w-10 sm:w-14",
                  isConnectorComplete
                    ? "bg-primary"
                    : "border-t border-dashed border-primary/40"
                )}
              />
            ) : null}
          </div>
        )
      })}
    </div>
  )
}
