import React, { useEffect, useState } from "react";
import { useParams, NavLink } from "react-router-dom";
import Spinner from "../components/Spinner";
import { useCart } from "../hooks/useCart";

export default function ProductDetails() {
  // Get product ID from URL params
  const { id } = useParams();
  // State for product data, loading, and error
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Cart hook to add items
  const { addItem } = useCart();

  useEffect(() => {
    // Fetch product details
    async function load() {
      try {
        setLoading(true);
        const res = await fetch(`https://fakestoreapi.com/products/${id}`); // Fetch product by ID
        // Handle API errors
        if (!res.ok) throw new Error("Product not found");
        const data = await res.json(); // Parse JSON response
        setProduct(data); // Update product state
      } catch (err) {
        setError("Failed to load product.");
      } finally {
        setLoading(false); // Set loading to false
      }
    }
    load(); // Reload when ID changes
  }, [id]); // Dependency on ID

  if (loading) return <Spinner />;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;
  if (!product) return null;

  const formatPrice = (p) => `₹${(p * 82).toFixed(2)}`; // Convert USD to INR

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white rounded shadow p-6">
        <div className="flex items-center justify-center p-4">
          <img
            src={product.image} // Product image
            alt={product.title} // Alt text
            className="max-h-80 object-contain"
          />
        </div>
        <div className="p-2 flex flex-col">
          <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
          <div className="text-xl font-semibold mb-4">
            {formatPrice(product.price)}
          </div>
          <p className="text-gray-700 mb-6">{product.description}</p>
          <div className="flex items-center gap-3 mt-auto">
            <button
              onClick={() => addItem(product, 1)}
              className="px-4 py-2 rounded bg-indigo-600 text-white"
            >
              Add to Cart
            </button>
            <NavLink to="/cart" className="px-4 py-2 border rounded">
              Go to Cart
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}
