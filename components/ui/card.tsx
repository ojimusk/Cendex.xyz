import { ReactNode } from "react"

interface CardProps {
  children: ReactNode
  className?: string
}

export function Card({
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`rounded-2xl bg-[#151515] border border-[#252525] p-4 ${className}`}
    >
      {children}
    </div>
  )
}
