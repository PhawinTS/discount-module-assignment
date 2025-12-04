import * as React from "react"
import { cn } from "../../../lib/utils"

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical"
}

export const Separator = ({
  className,
  orientation = "horizontal",
  ...props
}: SeparatorProps) => (
  <div
    className={cn(
      "bg-gray-200",
      orientation === "horizontal" ? "h-px w-full" : "w-px h-full",
      className
    )}
    {...props}
  />
)
