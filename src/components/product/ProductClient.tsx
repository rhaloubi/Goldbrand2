'use client';

import { useEffect, useState } from 'react';
import type { Product, Filters, SelectedFilters } from '../../types/product';
import { FilterSidebar } from './filter-sidebar';
import { DesktopSidebar } from './desktop-sidebar';
import { FilterToggleButton } from './filter-toggle-button';
import { ProductCard } from './product-card';
import { Pagination } from './pagination';

type ProductClientProps = {
  initialProducts: Product[];
};

export default function ProductClient({ initialProducts }: ProductClientProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [currentPage, setCurrentPage] = useState(1);
  const [isSidebarVisible, setSidebarVisible] = useState(false);
  const [isSidebarHidden, setIsSidebarHidden] = useState(false);
  const [sortOption, setSortOption] = useState('new-to-old');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const productsPerPage = 8;

  const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>({
    brands: [],
    types: [],
    sizes: [],
    genders: [],
  });

  const [filters, setFilters] = useState<Filters>({
    brands: [],
    types: [],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'],
    genders: ['men', 'women', 'kids'],
    priceRange: [0, 100000],
  });

  // Load filters from localStorage
  useEffect(() => {
    const categoryFromStorage = localStorage.getItem('selectedCategory');
    const genderFromStorage = localStorage.getItem('selectedGender');
    if (categoryFromStorage) setSelectedFilters((prev) => ({ ...prev, types: [categoryFromStorage] }));
    if (genderFromStorage) setSelectedFilters((prev) => ({ ...prev, genders: [genderFromStorage] }));
    return () => {
      localStorage.removeItem('selectedCategory');
      localStorage.removeItem('selectedGender');
    };
  }, []);

  // Update filters from initial products
  useEffect(() => {
    const brands = [...new Set(initialProducts.map((p) => p.markname))];
    const types = [...new Set(initialProducts.map((p) => p.category))];
    const minPrice = Math.min(...initialProducts.map((p) => p.price));
    const maxPrice = Math.max(...initialProducts.map((p) => p.price));
    setFilters((prev) => ({ ...prev, brands, types, priceRange: [minPrice, maxPrice] }));
    setPriceRange([minPrice, maxPrice]);
    setProducts(sortProducts(initialProducts, sortOption));
  }, [sortOption, initialProducts]);

  const sortProducts = (prods: Product[], option: string) => {
    return [...prods].sort((a, b) => {
      switch (option) {
        case 'new-to-old':
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
        case 'old-to-new':
          return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
        case 'price-low-to-high':
          return a.price - b.price;
        case 'price-high-to-low':
          return b.price - a.price;
        default:
          return 0;
      }
    });
  };

  const filterProducts = (prods: Product[]) => {
    if (!Array.isArray(prods)) {
      console.error('prods is not an array:', prods);
      return [];
    }
    return prods.filter((product) => {
      const matchesBrand = selectedFilters.brands.length === 0 || selectedFilters.brands.includes(product.markname);
      const matchesType = selectedFilters.types.length === 0 || selectedFilters.types.includes(product.category);
      const matchesSize = selectedFilters.sizes.length === 0 || (product.sizes && selectedFilters.sizes.some((size) => product.sizes.includes(size)));
      const matchesGender = selectedFilters.genders.length === 0 || selectedFilters.genders.includes(product.gender);
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesSearchQuery = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || product.markname.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesBrand && matchesType && matchesSize && matchesGender && matchesPrice && matchesSearchQuery;
    });
  };

  const toggleFilter = (category: keyof SelectedFilters, value: string) => {
    setSelectedFilters((prevFilters) => {
      const isSelected = prevFilters[category].includes(value)
      if (isSelected) {
        return {
          ...prevFilters,
          [category]: prevFilters[category].filter((item) => item !== value),
        }
      } else {
        return {
          ...prevFilters,
          [category]: [...prevFilters[category], value],
        }
      }
    })
  };



  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortOption(e.target.value)
  }

  const handlePriceChange = (range: [number, number]) => {
    setPriceRange(range)
  }

  const toggleSidebarVisibility = () => {
    setSidebarVisible(!isSidebarVisible)
  }

  const toggleHideSidebar = () => {
    setIsSidebarHidden(!isSidebarHidden)
  }



  const filteredProducts = filterProducts(products);
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  if (initialProducts.length === 0) {
    return <div className="text-white">Error fetching products. Please try again later.</div>;
  }

  return (
    <>
      {/* Search Bar */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search products"
          className="border-b pt-2 pb-2 pr-3 mr-4 ml-4 pl-7 sm:ml-5 sm:mr-7 w-full bg-black text-white"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      {/* Controls */}
      <div className="border-b flex flex-col sm:flex-row items-center sm:justify-between sm:pr-8 sm:pl-8 pb-4">
        <FilterToggleButton toggleVisibility={() => setSidebarVisible(!isSidebarVisible)} />
        <FilterSidebar
          isVisible={isSidebarVisible}
          toggleVisibility={() => setSidebarVisible(!isSidebarVisible)}
          filters={filters}
          selectedFilters={selectedFilters}
          toggleFilter={toggleFilter}
          priceRange={priceRange}
          handlePriceChange={setPriceRange}
          products={products}
        />
        <div className="flex-1 flex justify-center">
          <button className="text-sm hidden sm:block" onClick={() => setIsSidebarHidden(!isSidebarHidden)}>
            <h2 className="text-gray-400 hover:underline hover:text-[#F9D00F]" style={{ fontSize: '20px' }}>
              {isSidebarHidden ? 'Show Sidebar' : 'Hide Sidebar'}
            </h2>
          </button>
        </div>
        <div className="w-full sm:w-auto p-3 sm:flex-row sm:justify-end gap-4 sm:gap-6 border-b border-t sm:border-none">
          <select
            className="font-formula-condensed font-bold uppercase text-white bg-black text-lg leading-tight"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="new-to-old">Date, new to old</option>
            <option value="old-to-new">Date, old to new</option>
            <option value="price-low-to-high">Price, low to high</option>
            <option value="price-high-to-low">Price, high to low</option>
          </select>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row mb-10">
        <DesktopSidebar
          isSidebarHidden={isSidebarHidden}
          filters={filters}
          selectedFilters={selectedFilters}
          toggleFilter={toggleFilter}
          priceRange={priceRange}
          handlePriceChange={setPriceRange}
          products={products}
        />
        <div
          className={`w-full ${isSidebarHidden ? 'sm:w-full' : 'sm:w-2/3'} border grid grid-cols-2 ${isSidebarHidden ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} transition-all duration-1400 ease-in-out`}
        >
          {currentProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        </div>
      </div>
    </>
  );
}