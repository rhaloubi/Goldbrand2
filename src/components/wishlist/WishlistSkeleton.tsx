export function WishlistSkeleton() {
  return (
    <div className="border rounded-lg shadow-lg p-4 bg-gray-800">
      <div className="relative">
        <div className="w-full h-[300px] bg-gray-700 rounded-md mb-4" />
      </div>
      <div className="space-y-4">
        <div className="h-6 bg-gray-700 rounded w-3/4 mx-auto" />
        <div className="h-5 bg-gray-700 rounded w-1/2 mx-auto" />
      </div>
    </div>
  )
}