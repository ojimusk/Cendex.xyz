import { ButtonHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "success" | "danger"
}

export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "rounded-xl px-4 py-3 font-medium transition-all active:scale-95",
        variant === "primary" &&
          "bg-blue-500 text-white hover:bg-blue-600",
        variant === "success" &&
          "bg-emerald-500 text-white",
        variant === "danger" &&
          "bg-red-500 text-white",
        className
      )}
      {...props}
    />
  )
}
