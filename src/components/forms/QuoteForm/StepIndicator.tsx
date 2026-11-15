import React from "react";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface Step {
  label: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number; // 1-indexed
}

export function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <nav aria-label="Quote form progress">
      <ol className="flex items-center justify-between">
        {steps.map((step, idx) => {
          const stepNum = idx + 1;
          const isCompleted = stepNum < currentStep;
          const isActive = stepNum === currentStep;

          return (
            <li key={step.label} className="flex flex-1 items-center">
              <div className="flex flex-col items-center w-full">
                {/* Circle */}
                <div
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition-colors",
                    isCompleted && "bg-brand-magenta text-white",
                    isActive &&
                      "bg-brand-magenta text-white ring-4 ring-brand-magenta/20",
                    !isCompleted &&
                      !isActive &&
                      "bg-brand-gray-100 text-brand-gray-500",
                  )}
                  aria-current={isActive ? "step" : undefined}
                >
                  {isCompleted ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    stepNum
                  )}
                </div>
                {/* Label — always visible (not hidden on mobile) */}
                <span
                  className={cn(
                    "mt-1 text-[10px] font-medium text-center leading-tight max-w-[56px]",
                    isActive ? "text-brand-magenta" : "text-brand-gray-500",
                    isCompleted && "text-brand-magenta",
                  )}
                >
                  {/* Show short labels on mobile, full on sm+ */}
                  <span className="sm:hidden">
                    {isActive ? step.label : ""}
                  </span>
                  <span className="hidden sm:inline">{step.label}</span>
                </span>
              </div>

              {/* Connector line */}
              {idx < steps.length - 1 && (
                <div
                  className={cn(
                    "h-0.5 flex-1 mx-1 transition-colors",
                    isCompleted ? "bg-brand-magenta" : "bg-brand-gray-200",
                  )}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
      {/* Mobile: show current step text below */}
      <p className="mt-2 text-center text-xs text-brand-gray-500 sm:hidden">
        Step {currentStep} of {steps.length}:{" "}
        <span className="font-semibold text-brand-dark">
          {steps[currentStep - 1]?.label}
        </span>
      </p>
    </nav>
  );
}
