import { Link } from "react-router-dom";
import { useShop } from "../context/ShopContext";

const badgeColors = {
  "Best Seller": "#ff6161",
  "Trending": "#ff9f43",
  "Top Rated": "#10ac84",
  "New Arrival": "#0984e3",
  "Limited": "#6c5ce7",
  "Out of Stock": "#888",
};

const ProductCard = ({ product }) => {
  const { addToCart, cart, toggleWishlist, isWishlisted } = useShop();

  const inCart = cart.find((item) => item.id === product.id);
  const wishlisted = isWishlisted(product.id);
  const outOfStock = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;

  const renderStars = (rating) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    return (
      <span className="stars">
        {"★".repeat(full)}
        {half ? "½" : ""}
        {"☆".repeat(5 - full - (half ? 1 : 0))}
        <span className="rating-num"> {rating}</span>
      </span>
    );
  };

  return (
    <div className={`product-card ${outOfStock ? "oos-card" : ""}`}>
      {/* Badge */}
      {product.badge && (
        <span
          className="product-badge"
          style={{ background: badgeColors[product.badge] || "#888" }}
        >
          {product.badge}
        </span>
      )}

      {/* Wishlist Button */}
      <button
        className={`wishlist-icon-btn ${wishlisted ? "wishlisted" : ""}`}
        onClick={() => toggleWishlist(product)}
        title={wishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
      >
        {wishlisted ? "❤️" : "🤍"}
      </button>

      <Link to={`/product/${product.id}`} className="product-card-link">
        <img
          src={product.image}
          alt={product.name}
          className={`product-img ${outOfStock ? "oos-img" : ""}`}
        />
      </Link>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <Link to={`/product/${product.id}`} className="product-card-link">
          <h3 className="product-name">{product.name}</h3>
        </Link>
        <p className="product-desc">{product.description}</p>

        {/* Price Row */}
        <div className="price-row">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <span className="original-price">${product.originalPrice.toFixed(2)}</span>
          <span className="discount-tag">{product.discount}% off</span>
        </div>

        {/* Rating + Reviews */}
        <div className="rating-row">
          {renderStars(product.rating)}
          <span className="reviews">({product.reviews.toLocaleString()} reviews)</span>
        </div>

        {/* Delivery */}
        {product.freeDelivery && (
          <span className="free-delivery">🚚 Free Delivery</span>
        )}

        {/* Stock warning */}
        {lowStock && (
          <span className="low-stock">⚠️ Only {product.stock} left!</span>
        )}

        {/* Actions */}
        <div className="card-actions">
          <button
            className={`add-btn ${inCart ? "in-cart" : ""} ${outOfStock ? "oos-btn" : ""}`}
            onClick={() => !outOfStock && addToCart(product)}
            disabled={outOfStock}
          >
            {outOfStock ? "Out of Stock" : inCart ? `🛒 In Cart (${inCart.quantity})` : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
