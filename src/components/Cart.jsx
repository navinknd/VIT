import { useShop } from "../context/ShopContext";

const Cart = ({ onClose, onCheckout }) => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    cartOriginalTotal,
    cartSavings,
  } = useShop();

  return (
    <div className="cart-overlay">
      <div className="cart-drawer">
        <div className="cart-header">
          <h2>🛒 My Cart ({cart.length} item{cart.length !== 1 ? "s" : ""})</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <p>🛍️ Your cart is empty!</p>
            <button className="continue-btn" onClick={onClose}>Continue Shopping</button>
          </div>
        ) : (
          <>
            {/* Savings banner */}
            {parseFloat(cartSavings) > 0 && (
              <div className="savings-banner">
                🎉 You're saving <strong>${cartSavings}</strong> on this order!
              </div>
            )}

            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-img" />
                  <div className="cart-item-info">
                    <p className="cart-item-name">{item.name}</p>
                    <div className="cart-item-price-row">
                      <span className="cart-item-price">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      <span className="cart-item-orig">
                        ${(item.originalPrice * item.quantity).toFixed(2)}
                      </span>
                      <span className="cart-discount-badge">{item.discount}% off</span>
                    </div>
                    <div className="qty-controls">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>🗑️</button>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              {/* Price breakdown */}
              <div className="price-breakdown">
                <div className="breakdown-row">
                  <span>Price ({cart.length} item{cart.length !== 1 ? "s" : ""})</span>
                  <span>${cartOriginalTotal}</span>
                </div>
                <div className="breakdown-row discount-row">
                  <span>Discount</span>
                  <span>− ${cartSavings}</span>
                </div>
                <div className="breakdown-row">
                  <span>Delivery</span>
                  <span className="free-tag">FREE</span>
                </div>
                <div className="breakdown-divider" />
                <div className="breakdown-row total-row">
                  <span>Total Amount</span>
                  <span className="total-amount">${cartTotal}</span>
                </div>
                {parseFloat(cartSavings) > 0 && (
                  <p className="savings-note">
                    You will save ${cartSavings} on this order 🎉
                  </p>
                )}
              </div>

              <button className="checkout-btn" onClick={onCheckout}>Proceed to Checkout →</button>
              <button className="clear-btn" onClick={clearCart}>Clear Cart</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
