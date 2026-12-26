"use client"

import * as React from "react"

const DropdownMenu = ({ children }: { children: React.ReactNode }) => {
  return <div className="relative">{children}</div>
}

const DropdownMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean }
>(({ children, asChild, ...props }, ref) => {
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { ...props, ref } as any)
  }
  return <button ref={ref} {...props}>{children}</button>
})
DropdownMenuTrigger.displayName = "DropdownMenuTrigger"

const DropdownMenuContent = ({ children, align = "start" }: { children: React.ReactNode; align?: "start" | "end" }) => {
  return (
    <div className={`absolute ${align === "end" ? "right-0" : "left-0"} mt-2 w-48 rounded-md border border-neutral-700 bg-neutral-900 p-1 shadow-lg z-50`}>
      {children}
    </div>
  )
}

const DropdownMenuItem = ({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) => {
  return (
    <div
      className="cursor-pointer rounded px-2 py-1.5 text-sm hover:bg-neutral-800"
      onClick={onClick}
    >
      {children}
    </div>
  )
}

export { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem }
