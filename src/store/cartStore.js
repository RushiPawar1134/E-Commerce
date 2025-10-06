import { create } from "zustand";

const LOCAL_KEY = "react-ecom-cart-v1";

const useCartStore = create((set, get) => ({
  items: JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]"),

  addItem: (product, qty = 1) => {
    const items = [...get().items];
    const index = items.findIndex((i) => i.id === product.id);
    if (index > -1) {
      items[index].quantity += qty;
    } else {
      items.push({ ...product, quantity: qty });
    }
    set({ items });
    localStorage.setItem(LOCAL_KEY, JSON.stringify(items));
  },

  removeItem: (id) => {
    const items = get().items.filter((i) => i.id !== id);
    set({ items });
    localStorage.setItem(LOCAL_KEY, JSON.stringify(items));
  },

  updateQuantity: (id, quantity) => {
    const items = get().items.map((i) =>
      i.id === id ? { ...i, quantity } : i
    );
    set({ items });
    localStorage.setItem(LOCAL_KEY, JSON.stringify(items));
  },

  clearCart: () => {
    set({ items: [] });
    localStorage.removeItem(LOCAL_KEY);
  },

  getTotalItems: () => get().items.reduce((s, i) => s + i.quantity, 0),
  getTotalPrice: () =>
    get().items.reduce((s, i) => s + i.quantity * i.price, 0),
}));

export default useCartStore;
