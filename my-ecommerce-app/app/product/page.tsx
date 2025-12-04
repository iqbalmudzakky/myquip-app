"use client";

import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";

import ProductListCard from "@/components/ProductListPage/ProductListCard";
import { ProductType } from "@/types";

export default function ProductPage() {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [priceRanges, setPriceRanges] = useState<string[]>([]);

  // Fetch initial data
  useEffect(() => {
    setPage(1);
    setProducts([]);
    fetchProducts(1, searchQuery, sortOrder, priceRanges);
  }, [searchQuery, sortOrder, priceRanges]);

  const fetchProducts = async (
    pageNum: number,
    searchQuery: string,
    sortOrder: "asc" | "desc",
    priceRanges: string[]
  ) => {
    try {
      setIsLoading(true);

      const priceParam = priceRanges.join(",");
      const response = await fetch(
        `/api/product?page=${pageNum}&limit=3&q=${searchQuery}&sort=${sortOrder}&priceRanges=${priceParam}`
      );
      const data = await response.json();

      if (pageNum === 1) {
        setProducts(data.metadata.data);
      } else {
        setProducts((prev) => [...prev, ...data.metadata.data]);
      }

      setHasMore(data.metadata.hasMore);
      setPage(pageNum);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchMoreData = () => {
    if (!isLoading) {
      fetchProducts(page + 1, searchQuery, sortOrder, priceRanges);
    }
  };

  const handlePriceRangeChange = (range: string, checked: boolean) => {
    if (checked) {
      setPriceRanges([...priceRanges, range]);
    } else {
      setPriceRanges(priceRanges.filter((r) => r !== range));
    }
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-quip-gray py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center text-sm text-gray-600">
            <a href="index.html" className="hover:text-quip-blue">
              Home
            </a>
            <i className="fas fa-chevron-right mx-2 text-xs" />
            <span className="text-gray-900">Electric Toothbrushes</span>
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 shrink-0">
            <div className="bg-white rounded-lg p-6 sticky top-24">
              <h2 className="text-lg font-semibold mb-4">Filters</h2>
              {/* Search Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="searchInput"
                    placeholder="Search products..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-quip-blue focus:border-transparent"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <i className="fas fa-search absolute right-3 top-3 text-gray-400" />
                </div>
              </div>
              {/* Price Range */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-900 mb-3">
                  Price Range
                </h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="price-filter rounded text-quip-blue focus:ring-quip-blue"
                      checked={priceRanges.includes("0-50")}
                      onChange={(e) =>
                        handlePriceRangeChange("0-50", e.target.checked)
                      }
                    />
                    <span className="ml-2 text-sm text-gray-700">
                      Under $50
                    </span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="price-filter rounded text-quip-blue focus:ring-quip-blue"
                      checked={priceRanges.includes("50-100")}
                      onChange={(e) =>
                        handlePriceRangeChange("50-100", e.target.checked)
                      }
                    />
                    <span className="ml-2 text-sm text-gray-700">
                      $50 - $100
                    </span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="price-filter rounded text-quip-blue focus:ring-quip-blue"
                      checked={priceRanges.includes("100-999")}
                      onChange={(e) =>
                        handlePriceRangeChange("100-999", e.target.checked)
                      }
                    />
                    <span className="ml-2 text-sm text-gray-700">
                      Over $100
                    </span>
                  </label>
                </div>
              </div>
              {/* Color Filter */}
              {/* <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-900 mb-3">
                  Color
                </h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="color-filter rounded text-quip-blue focus:ring-quip-blue"
                      defaultValue="slate"
                    />
                    <span className="ml-2 text-sm text-gray-700">Slate</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="color-filter rounded text-quip-blue focus:ring-quip-blue"
                      defaultValue="copper"
                    />
                    <span className="ml-2 text-sm text-gray-700">Copper</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="color-filter rounded text-quip-blue focus:ring-quip-blue"
                      defaultValue="black"
                    />
                    <span className="ml-2 text-sm text-gray-700">Black</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="color-filter rounded text-quip-blue focus:ring-quip-blue"
                      defaultValue="white"
                    />
                    <span className="ml-2 text-sm text-gray-700">White</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="color-filter rounded text-quip-blue focus:ring-quip-blue"
                      defaultValue="pink"
                    />
                    <span className="ml-2 text-sm text-gray-700">Pink</span>
                  </label>
                </div>
              </div> */}
              {/* Features */}
              {/* <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-900 mb-3">
                  Features
                </h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="feature-filter rounded text-quip-blue focus:ring-quip-blue"
                      defaultValue="smart"
                    />
                    <span className="ml-2 text-sm text-gray-700">
                      Smart Brushing
                    </span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="feature-filter rounded text-quip-blue focus:ring-quip-blue"
                      defaultValue="rechargeable"
                    />
                    <span className="ml-2 text-sm text-gray-700">
                      Rechargeable
                    </span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="feature-filter rounded text-quip-blue focus:ring-quip-blue"
                      defaultValue="travel"
                    />
                    <span className="ml-2 text-sm text-gray-700">
                      Travel Case
                    </span>
                  </label>
                </div>
              </div> */}
              {/* Reset Button */}
              <button
                id="resetFilters"
                className="w-full bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors text-sm font-medium"
              >
                Reset Filters
              </button>
            </div>
          </aside>
          {/* Product Grid */}
          <main className="flex-1">
            {/* Header with Sort */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Electric Toothbrushes
                </h1>
                <p className="text-gray-600 mt-1" id="productCount">
                  Showing all products
                </p>
              </div>
              <div>
                <label className="text-sm text-gray-700 mr-2">Sort by:</label>
                <select
                  id="sortSelect"
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-quip-blue focus:border-transparent"
                  value={sortOrder === "asc" ? "name-asc" : "name-desc"}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (value === "name-asc") {
                      setSortOrder("asc");
                    } else if (value === "name-desc") {
                      setSortOrder("desc");
                    }
                  }}
                >
                  {/* <option value="featured">Featured</option> */}
                  {/* <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option> */}
                  <option value="name-asc">Name: A to Z</option>
                  <option value="name-desc">Name: Z to A</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            <InfiniteScroll
              dataLength={products.length}
              next={fetchMoreData}
              hasMore={hasMore}
              loader={
                <div className="col-span-full text-center py-8">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-300 border-t-quip-blue" />
                  <p className="text-gray-600 mt-2">Loading ...</p>
                </div>
              }
              // endMessage={
              //   <div className="col-span-full text-center py-8">
              //     <p className="text-gray-600">
              //       <b>You have seen all products!</b>
              //     </p>
              //   </div>
              // }
            >
              <div
                id="productsGrid"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {products.map((product: ProductType, index: number) => (
                  <ProductListCard key={index} product={product} />
                ))}
              </div>
            </InfiniteScroll>

            {/* No Results */}
            {products.length === 0 && !isLoading && (
              <div id="noResults" className="text-center py-12">
                <i className="fas fa-search text-6xl text-gray-300 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  No products found
                </h3>
                <p className="text-gray-600">
                  Try adjusting your filters or search terms
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </>
  );
}
