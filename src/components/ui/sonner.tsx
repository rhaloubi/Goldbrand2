"use client"

import type React from "react"
import { Toaster as Sonner } from "sonner"

type ToasterProps = React.ComponentProps<typeof Sonner>

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-black group-[.toaster]:text-white group-[.toaster]:border-yellow-300 group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-gray-300",
          actionButton: "group-[.toast]:bg-yellow-400 group-[.toast]:text-black",
          cancelButton: "group-[.toast]:bg-gray-600 group-[.toast]:text-white",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
