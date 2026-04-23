import React, { useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import productsData from "./data/products";

function App() {
  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) return;
    setCart(cart.map((item) => (item.id === id ? { ...item, qty } : item)));
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const filteredProducts = productsData.filter((p) => {
    return (
      (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div>
      <Navbar cartCount={cart.length} setPage={setPage} />

      {page === "home" && (
        <div className="p-4">
          {/* Search */}
          <input
            type="text"
            placeholder="Search..."
            className="border p-2 mb-4 w-full"
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Category Filter */}
          <div className="mb-4">
            {["All", "Fruits", "Vegetables", "Dairy"].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className="mr-2 px-3 py-1 bg-gray-200 rounded"
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} />
            ))}
          </div>
        </div>
      )}

      {page === "cart" && (
        <Cart cart={cart} updateQty={updateQty} removeItem={removeItem} setPage={setPage} />
      )}

      {page === "checkout" && <Checkout />}
    </div>
  );
}

export default App;