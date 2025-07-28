"use client"

import type { Filters, SelectedFilters, Product } from "~/types/product"
import { Accordion } from "./accordion"
import { Slider } from "../ui/slider"

interface DesktopSidebarProps {
  isSidebarHidden: boolean
  filters: Filters
  selectedFilters: SelectedFilters
  toggleFilter: (category: keyof SelectedFilters, value: string) => void
  priceRange: [number, number]
  handlePriceChange: (range: [number, number]) => void
  products: Product[]
}

export const DesktopSidebar = ({
  isSidebarHidden,
  filters,
  selectedFilters,
  toggleFilter,
  priceRange,
  handlePriceChange,
  products,
}: DesktopSidebarProps) => {
  const getProductCount = (filterType: string, value: string) => {
    return products.filter((product) => {
      switch (filterType) {
        case "brand":
          return product.markname === value;
        case "type":
          return product.category === value;
        case "size":
          return product.sizes?.includes(value) || false;
        case "gender":
          return product.gender === value;
        default:
          return false;
      }
    }).length;
  };

  return (
    <aside
      className={`fixed sm:relative top-0 left-0 sm:h-full sm:p-4 sm:border-r border-gray-300 transform ${
        isSidebarHidden ? "-translate-x-[120%]" : "translate-x-0 sm:w-1/3"
      } transition-transform duration-1000 ease-in-out hidden sm:block z-20`}
    >
      <Accordion title="Brand">
        <ul className="mt-2 space-y-3 p-3">
          {filters.brands.map((brand, index) => {
            const productCount = getProductCount("brand", brand)
            return (
              <li key={index} className="flex justify-between items-center">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={selectedFilters.brands.includes(brand)}
                    onChange={() => toggleFilter("brands", brand)}
                    className="form-checkbox h-5 w-5 text-[#FFC100] border-gray-300 rounded-full focus:ring-[#FFC100] checked:bg-[#FFC100] checked:border-[#FFC100]"
                  />
                  <span className="text-gray-200">{brand}</span>
                </label>
                <span className="text-gray-400">({productCount})</span>
              </li>
            )
          })}
        </ul>
      </Accordion>

      <Accordion title="Type">
        <ul className="mt-2 space-y-3 p-3">
          {filters.types.map((type, index) => {
            const productCount = getProductCount("type", type)
            return (
              <li key={index} className="flex justify-between items-center">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={selectedFilters.types.includes(type)}
                    onChange={() => toggleFilter("types", type)}
                    className="form-checkbox h-5 w-5 text-[#FFC100] border-gray-300 rounded-full focus:ring-[#FFC100] checked:bg-[#FFC100] checked:border-[#FFC100]"
                  />
                  <span className="text-gray-200">{type}</span>
                </label>
                <span className="text-gray-400">({productCount})</span>
              </li>
            )
          })}
        </ul>
      </Accordion>

      <Accordion title="Size">
        <ul className="mt-2 space-y-3 p-3">
          {filters.sizes.map((size, index) => {
            const productCount = getProductCount("size", size)
            return (
              <li key={index} className="flex justify-between items-center">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={selectedFilters.sizes.includes(size)}
                    onChange={() => toggleFilter("sizes", size)}
                    className="form-checkbox h-5 w-5 text-[#FFC100] border-gray-300 rounded-full focus:ring-[#FFC100] checked:bg-[#FFC100] checked:border-[#FFC100]"
                  />
                  <span className="text-gray-200">{size}</span>
                </label>
                <span className="text-gray-400">({productCount})</span>
              </li>
            )
          })}
        </ul>
      </Accordion>

      <Accordion title="Gender">
        <ul className="mt-2 space-y-3 p-3">
          {filters.genders.map((gender, index) => {
            const productCount = getProductCount("gender", gender)
            return (
              <li key={index} className="flex justify-between items-center">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={selectedFilters.genders.includes(gender)}
                    onChange={() => toggleFilter("genders", gender)}
                    className="form-checkbox h-5 w-5 text-[#FFC100] border-gray-300 rounded-full focus:ring-[#FFC100] checked:bg-[#FFC100] checked:border-[#FFC100]"
                  />
                  <span className="text-gray-200">{gender}</span>
                </label>
                <span className="text-gray-400">({productCount})</span>
              </li>
            )
          })}
        </ul>
      </Accordion>

      <Accordion title="Price Range">
        <div className="mt-2 space-y-2 p-3">
          <Slider
            min={filters.priceRange[0]}
            max={filters.priceRange[1]}
            value={priceRange}
            onValueChange={(value) => handlePriceChange(value as [number, number])}
            className="w-full"
          />
          <div className="flex justify-between text-gray-200">
            <span>Min: DH {priceRange[0]}</span>
            <span>Max: DH {priceRange[1]}</span>
          </div>
        </div>
      </Accordion>
    </aside>
  )
}
