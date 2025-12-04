import { cn } from "../../../lib/utils"
import * as React from "react"

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline"
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-full px-2 py-1 text-xs font-medium",
          variant === "default" &&
            "bg-gray-800 text-white border border-transparent",
          variant === "outline" &&
            "border border-gray-300 text-gray-700 bg-white",
          className
        )}
        {...props}
      />
    )
  }
)

Badge.displayName = "Badge"
