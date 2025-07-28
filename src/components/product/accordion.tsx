"use client"

import type React from "react"

import { useState } from "react"

interface AccordionProps {
  title: string
  children: React.ReactNode
}

export const Accordion = ({ title, children }: AccordionProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="py-4 px-3 md:px-1 border-b cursor-pointer">
      <h3
        className="font-semibold text-lg text-gray-200 flex justify-between items-center"
        onClick={() => setIsOpen(!isOpen)}
      >
        {title}
        <span
          className="transition-transform text-[25px] duration-200"
          style={{
            transform: isOpen ? "rotate(180deg)" : "rotate(0)",
            color: "white",
          }}
        >
          {isOpen ? "-" : "+"}
        </span>
      </h3>
      {isOpen && <div className="mt-2 text-gray-200">{children}</div>}
    </div>
  )
}
