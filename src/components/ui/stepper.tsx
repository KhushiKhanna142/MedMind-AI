import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

interface StepperProps {
    steps: {
        title: string
        description?: string
    }[]
    currentStep: number
}

export function Stepper({ steps, currentStep }: StepperProps) {
    return (
        <div className="flex w-full flex-col gap-4">
            {steps.map((step, index) => {
                const isCompleted = index < currentStep
                const isCurrent = index === currentStep

                return (
                    <div key={index} className="flex flex-1 flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <div
                                className={cn(
                                    "flex h-8 w-8 items-center justify-center rounded-full border text-sm font-medium transition-colors",
                                    isCompleted
                                        ? "border-primary bg-primary text-primary-foreground"
                                        : isCurrent
                                            ? "border-primary text-primary"
                                            : "border-muted-foreground text-muted-foreground"
                                )}
                            >
                                {isCompleted ? <Check className="h-4 w-4" /> : index + 1}
                            </div>
                            <div className="flex flex-col">
                                <span
                                    className={cn(
                                        "text-sm font-medium",
                                        isCompleted || isCurrent
                                            ? "text-foreground"
                                            : "text-muted-foreground"
                                    )}
                                >
                                    {step.title}
                                </span>
                                {step.description && (
                                    <span className="text-xs text-muted-foreground">
                                        {step.description}
                                    </span>
                                )}
                            </div>
                        </div>
                        {index < steps.length - 1 && (
                            <div
                                className={cn(
                                    "ml-4 h-full w-px",
                                    isCompleted ? "bg-primary" : "bg-muted"
                                )}
                            />
                        )}
                    </div>
                )
            })}
        </div>
    )
}
