import { useState } from "react";
import Navbar from "../components/Navbar";
import ProductList from "../components/ProductList";
import Cart from "../components/Cart";
import Wishlist from "../components/Wishlist";
import Checkout from "../components/Checkout";
import Toast from "../components/Toast";

const HomePage = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <div className="app">
        <Navbar
          onCartOpen={() => setCartOpen(true)}
          onWishlistOpen={() => setWishlistOpen(true)}
        />
        <main className="main-content">
          <div className="hero">
            <h1>Welcome to <span>ReactMart</span></h1>
            <p>A React demo app — live built for VIT Chennai 🔥</p>
            <div className="hero-badges">
              <span>🚚 Free Delivery</span>
              <span>🔄 Easy Returns</span>
              <span>🔒 Secure Payments</span>
              <span>⭐ Top Brands</span>
            </div>
          </div>
          <ProductList />
        </main>

        {cartOpen && (
          <Cart
            onClose={() => setCartOpen(false)}
            onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }}
          />
        )}
        {checkoutOpen && <Checkout onClose={() => setCheckoutOpen(false)} />}
        {wishlistOpen && (
          <Wishlist
            onClose={() => setWishlistOpen(false)}
            onGoToCart={() => { setWishlistOpen(false); setCartOpen(true); }}
          />
        )}
        <Toast />

        <footer className="footer">
          <p>© 2026 ReactMart. Built with React Demo by Navinkumar, Senior Software Engineer.</p>
        </footer>
      </div>
  );
};

export default HomePage;
