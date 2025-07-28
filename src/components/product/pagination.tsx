"use client"

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  return (
    <div className="col-span-2 border flex justify-center items-center pt-4 pb-3 space-x-2">
      {[...Array(totalPages).keys()].map((page) => (
        <span key={page} className="page">
          <button
            onClick={() => onPageChange(page + 1)}
            className={`px-3 py-1 rounded ${
              currentPage === page + 1
                ? "bg-gray-200 text-gray-700"
                : "text-white hover:bg-gray-200 hover:text-gray-700"
            }`}
          >
            {page + 1}
          </button>
        </span>
      ))}
    </div>
  )
}
