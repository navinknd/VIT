import { Link, useLocation } from "react-router-dom";
import { useShop } from "../context/ShopContext";

const Navbar = ({ onCartOpen, onWishlistOpen }) => {
  const { cartCount, cartTotal, wishlist, searchQuery, setSearchQuery } = useShop();
  const location = useLocation();
  const isOnShop = location.pathname === "/shop" || location.pathname.startsWith("/product");

  return (
    <nav className="navbar">
      <Link to="/shop" className="nav-brand">
        <span className="brand-icon">🛍️</span>
        <span className="brand-name">ReactMart</span>
      </Link>

      {isOnShop && (
        <div className="nav-search">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search products, categories..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="search-clear" onClick={() => setSearchQuery("")}>✕</button>
          )}
        </div>
      )}

      <div className="nav-right">
        {isOnShop ? (
          <Link to="/" className="nav-lecture-btn">📚 Lecture Deck</Link>
        ) : (
          <Link to="/shop" className="nav-lecture-btn">🛍️ ReactMart Shop</Link>
        )}
        {isOnShop && (
          <>
            <button className="wishlist-btn" onClick={onWishlistOpen}>
              ❤️
              {wishlist.length > 0 && <span className="cart-badge">{wishlist.length}</span>}
            </button>
            <button className="cart-btn" onClick={onCartOpen}>
              🛒
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              {cartCount > 0 && <span className="cart-price">&nbsp; ₹{cartTotal}</span>}
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
