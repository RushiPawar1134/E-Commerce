         ┌───────────────────┐
         │      Navbar       │
         │ - Products link   │
         │ - Cart badge      │
         │ - Spinner│
         └────────┬──────────┘
                  │
          ┌───────▼────────┐
          │ ProductsPage.jsx│
          │----------------│
          │ Fetch all       │
          │ products        │
          │ Show category   │
          │ filter buttons  │
          │ Grid of Product │
          │ Cards           │
          └───────┬────────┘
                  │ Click product
                  ▼
         ┌───────────────────┐
         │ ProductDetails.jsx│
         │------------------│
         │ Fetch product by  │
         │ id from URL       │
         │ Show image, title,│
         │ price, desc       │
         │ Add to Cart btn   │
         └───────┬──────────┘
                 │ Add product
                 ▼
          ┌───────────────┐
          │ Zustand Store │
          │ - cart[]      │
          │ - addToCart() │
          │ - removeFromCart() │
          │ - updateQuantity()│
          └───────┬───────┘
                  │ Persist in
                  │ localStorage
                  ▼
          ┌───────────────┐
          │   CartPage.jsx │
          │ - Read cart[]  │
          │ - Display items│
          │ - Update qty   │
          │ - Remove items │
          │ - Show total   │
          └───────────────┘
