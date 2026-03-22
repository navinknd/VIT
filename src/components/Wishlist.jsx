import { useShop } from "../context/ShopContext";

const Wishlist = ({ onClose, onGoToCart }) => {
  const { wishlist, toggleWishlist, addToCart, cart } = useShop();

  return (
    <div className="cart-overlay">
      <div className="cart-drawer">
        <div className="cart-header">
          <h2>❤️ My Wishlist ({wishlist.length})</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {wishlist.length === 0 ? (
          <div className="cart-empty">
            <p>💔 Your wishlist is empty!</p>
            <button className="continue-btn" onClick={onClose}>Explore Products</button>
          </div>
        ) : (
          <div className="cart-items">
            {wishlist.map((item) => {
              const inCart = cart.find((c) => c.id === item.id);
              return (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-img" />
                  <div className="cart-item-info">
                    <p className="cart-item-name">{item.name}</p>
                    <div className="cart-item-price-row">
                      <span className="cart-item-price">${item.price.toFixed(2)}</span>
                      <span className="cart-item-orig">${item.originalPrice.toFixed(2)}</span>
                      <span className="cart-discount-badge">{item.discount}% off</span>
                    </div>
                    <button
                      className={`add-btn ${inCart ? "in-cart" : ""}`}
                      style={{ marginTop: "8px", fontSize: "0.8rem", padding: "6px 12px" }}
                      onClick={() => { addToCart(item); onGoToCart(); }}
                      disabled={item.stock === 0}
                    >
                      {item.stock === 0 ? "Out of Stock" : inCart ? "Go to Cart →" : "Move to Cart"}
                    </button>
                  </div>
                  <button className="remove-btn" onClick={() => toggleWishlist(item)}>🗑️</button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
