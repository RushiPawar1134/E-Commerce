import React from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../hooks/useCart";

export default function CartPage() {
  const {
    items,
    removeItem,
    updateQuantity,
    totalItems,
    totalPrice,
    clearCart,
  } = useCart();

  const formatPrice = (p) => `₹${(p * 82).toFixed(2)}`;

  if (items.length === 0)
    return (
      <div className="max-w-4xl mx-auto p-8 text-center">
        <h2 className="text-xl font-semibold mb-4">Your cart is empty</h2>
        <NavLink to="/" className="px-4 py-2 rounded bg-indigo-600 text-white">
          Browse products
        </NavLink>
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-4">Your Cart</h2>
      <div className="bg-white rounded shadow overflow-hidden">
        <div className="p-4 divide-y">
          {items.map((item) => (
            // Single cart item
            <div key={item.id} className="flex gap-4 py-4 items-center">
              <img
                src={item.image}
                alt={item.title}
                className="w-24 h-24 object-contain"
              />
              <div className="flex-1">
                <div className="font-medium">{item.title}</div>
                <div className="text-sm text-gray-600">
                  {formatPrice(item.price)} each
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, Math.max(1, item.quantity - 1))
                    }
                    className="px-2 py-1 border rounded"
                  >
                    -
                  </button>
                  <div className="px-3">{item.quantity}</div>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="px-2 py-1 border rounded"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="ml-4 px-3 py-1 text-sm text-red-600"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="text-right font-semibold">
                {formatPrice(item.price * item.quantity)}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-600">
              Total items: <strong>{totalItems}</strong>
            </div>
            <div className="text-lg font-semibold">
              Total: <strong>{formatPrice(totalPrice)}</strong>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => clearCart()}
              className="px-4 py-2 border rounded"
            >
              Clear
            </button>
            <button className="px-4 py-2 rounded bg-indigo-600 text-white">
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
