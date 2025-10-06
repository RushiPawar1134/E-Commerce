import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  const formatPrice = (p) => `₹${(p * 82).toFixed(2)}`;

  return (
    <div className="bg-white shadow rounded overflow-hidden flex flex-col">
      <div className="h-48 flex items-center justify-center p-4">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain"
        />
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-sm font-medium line-clamp-2">{product.title}</h3>
        <div className="mt-2 flex items-center justify-between">
          <div className="text-lg font-semibold">
            {formatPrice(product.price)}
          </div>
          <button
            onClick={() => navigate(`/products/${product.id}`)}
            className="px-3 py-1 rounded bg-indigo-600 text-white text-sm"
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
}
