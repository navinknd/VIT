import { createContext, useContext, useState } from "react";
import products from "../data/products";

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [toasts, setToasts] = useState([]);

  // ── Toast helpers ──────────────────────────────────────────────
  const addToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  };

  // ── Filtering & Sorting ────────────────────────────────────────
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  let filteredProducts = selectedCategory === "All"
    ? products
    : products.filter((p) => p.category === selectedCategory);

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    filteredProducts = filteredProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  if (sortBy === "price-asc") filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  else if (sortBy === "price-desc") filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  else if (sortBy === "rating") filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
  else if (sortBy === "discount") filteredProducts = [...filteredProducts].sort((a, b) => b.discount - a.discount);
  else if (sortBy === "popularity") filteredProducts = [...filteredProducts].sort((a, b) => b.reviews - a.reviews);

  // ── Cart ───────────────────────────────────────────────────────
  const addToCart = (product) => {
    if (product.stock === 0) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    addToast(`"${product.name}" added to cart 🛒`);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return removeFromCart(id);
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);
  const cartOriginalTotal = cart.reduce((sum, item) => sum + item.originalPrice * item.quantity, 0).toFixed(2);
  const cartSavings = (cartOriginalTotal - cartTotal).toFixed(2);

  // ── Wishlist ───────────────────────────────────────────────────
  const toggleWishlist = (product) => {
    const exists = wishlist.find((p) => p.id === product.id);
    if (exists) {
      setWishlist((prev) => prev.filter((p) => p.id !== product.id));
      addToast(`Removed from wishlist`, "info");
    } else {
      setWishlist((prev) => [...prev, product]);
      addToast(`"${product.name}" added to wishlist ❤️`);
    }
  };

  const isWishlisted = (id) => wishlist.some((p) => p.id === id);

  return (
    <ShopContext.Provider
      value={{
        products: filteredProducts,
        allProducts: products,
        cart,
        wishlist,
        categories,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        cartOriginalTotal,
        cartSavings,
        toggleWishlist,
        isWishlisted,
        toasts,
        addToast,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => useContext(ShopContext);
