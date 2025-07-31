import React from 'react';

export const ProductCardSkeleton = () => {
  return (
    <div className="border border-white bg-black p-2 md:p-3 min-w-[250px] md:min-w-[360px] flex-shrink-0 relative snap-start">
      <div className="animate-pulse">
        <div className="w-[230px] h-[250px] md:h-[22rem] md:w-full bg-gray-700"></div>
        <div className="block my-4 space-y-3">
          <div className="h-6 bg-gray-700 rounded w-3/4"></div>
          <div className="h-6 bg-gray-700 rounded w-1/2"></div>
        </div>
      </div>
    </div>
  );
};