"use client"

interface FilterToggleButtonProps {
  toggleVisibility: () => void
}

export const FilterToggleButton = ({ toggleVisibility }: FilterToggleButtonProps) => {
  return (
    <button onClick={toggleVisibility} className="w-full sm:hidden border-t p-3 font-bold rounded">
      <h2 className="text-lg text-white">Filter By</h2>
    </button>
  )
}
