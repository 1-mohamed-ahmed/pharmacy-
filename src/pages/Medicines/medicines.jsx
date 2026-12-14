import { Link } from "react-router-dom";
import { useState } from "react";
import {
  Search,
  ShoppingCart,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { useCart } from "../../context/useCart";
import { medicines } from "../../data/medicines";

function Medicines() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const { addToCart } = useCart();

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("default");
    setMinPrice("");
    setMaxPrice("");
    setCurrentPage(1);
  };

  // Products per page
  const productsPerPage = 8;

  // Filter medicines
  const filteredMedicines = medicines.filter((medicine) => {
    const matchesSearch = medicine.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || medicine.category === category;

    const matchesMinPrice =
      minPrice === "" || medicine.price >= Number(minPrice);

    const matchesMaxPrice =
      maxPrice === "" || medicine.price <= Number(maxPrice);

    return (
      matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice
    );
  });

  // Sort medicines
  const sortedMedicines = [...filteredMedicines].sort((a, b) => {
    if (sort === "low-high") {
      return a.price - b.price;
    }

    if (sort === "high-low") {
      return b.price - a.price;
    }

    if (sort === "rating") {
      return b.rating - a.rating;
    }

    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(sortedMedicines.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;

  const currentMedicines = sortedMedicines.slice(
    startIndex,
    startIndex + productsPerPage,
  );

  const invalidPriceRange =
    minPrice !== "" && maxPrice !== "" && Number(minPrice) > Number(maxPrice);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-800">Our Medicines</h1>

        <p className="text-gray-500 mt-2">
          Find the healthcare products you need.
        </p>

        {/* Search */}
        <div className="mt-8 flex items-center bg-white border rounded-xl px-4 py-3">
          <Search className="text-gray-400" />

          <input
            type="text"
            placeholder="Search medicines..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="outline-none w-full ml-3"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 mt-8 mb-8">
          <SlidersHorizontal className="text-green-600" />

          {[
            "All",
            "Vitamins",
            "Supplements",
            "Healthcare",
            "Personal Care",
          ].map((item) => (
            <button
              key={item}
              onClick={() => {
                setCategory(item);
                setCurrentPage(1);
              }}
              className={`px-4 py-2 rounded-full text-sm transition ${
                category === item
                  ? "bg-green-600 text-white"
                  : "bg-white text-gray-600 border hover:border-green-600"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Sorting */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <p className="text-gray-500 text-sm">
            Showing {sortedMedicines.length} products
          </p>

          <div className="flex items-center gap-3">
            <label htmlFor="sort" className="text-gray-600 text-sm font-medium">
              Sort by:
            </label>

            <select
              id="sort"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-white border border-gray-300 rounded-lg px-4 py-2 outline-none focus:border-green-600"
            >
              <option value="default">Default</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <span className="font-medium text-gray-700">Price Range:</span>

          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => {
              setMinPrice(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Min Price"
            className="w-32 rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-green-600"
          />

          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Max Price"
            className="w-32 rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-green-600"
          />
          <button
            onClick={clearFilters}
            className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 transition"
          >
            Clear Filters
          </button>
        </div>

        {/* Medicines */}
        {!invalidPriceRange && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {currentMedicines.map((medicine) => (
              <div
                key={medicine.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition"
              >
                <Link to={`/medicines/${medicine.id}`}>
                  <img
                    src={medicine.image}
                    alt={medicine.name}
                    className="w-full h-48 object-contain"
                    loading="lazy"
                  />
                </Link>

                <div className="p-5">
                  <p className="text-green-600 text-sm">{medicine.category}</p>

                  <Link
                    to={`/medicines/${medicine.id}`}
                    className="font-bold text-lg hover:text-green-600"
                  >
                    {medicine.name}
                  </Link>

                  <div className="flex justify-between items-center mt-5">
                    <span className="text-green-600 font-bold text-xl">
                      {medicine.price} EGP
                    </span>

                    <button
                      onClick={() => addToCart(medicine)}
                      aria-label={`Add ${medicine.name} to cart`}
                      className="bg-green-600 text-white p-3 rounded-xl hover:bg-green-700 transition"
                    >
                      <ShoppingCart size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {invalidPriceRange ? (
          <p className="text-center text-red-500 mt-12">
            Minimum price cannot be greater than maximum price.
          </p>
        ) : sortedMedicines.length === 0 ? (
          <p className="text-center text-gray-500 mt-12">No medicines found.</p>
        ) : null}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-12">
            <button
              onClick={() => setCurrentPage((prev) => prev - 1)}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border bg-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-green-50"
              aria-label="Previous page"
            >
              <ChevronLeft size={20} />
            </button>

            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index + 1}
                onClick={() => setCurrentPage(index + 1)}
                className={`w-10 h-10 rounded-lg transition ${
                  currentPage === index + 1
                    ? "bg-green-600 text-white"
                    : "bg-white border text-gray-600 hover:bg-green-50"
                }`}
              >
                {index + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((prev) => prev + 1)}
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border bg-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-green-50"
              aria-label="Next page"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Medicines;
