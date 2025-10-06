import React, { useEffect, useState } from "react";
import Spinner from "../components/Spinner";
import ProductCard from "../components/ProductCard";

export default function ProductsPage() {
  // State variables
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    // Fetch products and categories
    async function load() {
      try {
        // Fetch products and categories in parallel
        setLoading(true); // Set loading state
        const [pRes, cRes] = await Promise.all([
          // Fetch products
          fetch("https://fakestoreapi.com/products"),
          // Fetch categories
          fetch("https://fakestoreapi.com/products/categories"),
        ]);
        // Handle API errors
        if (!pRes.ok || !cRes.ok) throw new Error("API Error");
        // Parse JSON responses
        const [pData, cData] = await Promise.all([pRes.json(), cRes.json()]);
        setProducts(pData); // Update products state
        setFiltered(pData); // Initialize filtered products
        setCategories(["all", ...cData]); // Update categories state
      } catch (err) {
        setError("Failed to load products.");
      } finally {
        setLoading(false);
      }
    }
    load(); // Load data on component mount
  }, []); // Empty dependency array ensures this runs once

  useEffect(() => {
    // Filter products based on active category and search term
    let data = [...products];
    // Apply category filter
    if (activeCategory !== "all")
      data = data.filter((p) => p.category === activeCategory); // Apply search filter
    if (search.trim())
      data = data.filter(
        (p) => p.title.toLowerCase().includes(search.toLowerCase()) // Case-insensitive search
      ); // Update filtered products state
    setFiltered(data);
  }, [activeCategory, search, products]);

  if (loading) return <Spinner />;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div className="flex items-center gap-2 flex-wrap">
          {categories.map((cat) => (
            // Category filter buttons
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 rounded ${
                activeCategory === cat
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        // Search input
        <input
          value={search} // Search term
          onChange={(e) => setSearch(e.target.value)} // Update search term
          placeholder="Search products..."
          className="px-3 py-2 border rounded w-56"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center mt-8 text-gray-500">No products found.</div>
      )}
    </div>
  );
}
