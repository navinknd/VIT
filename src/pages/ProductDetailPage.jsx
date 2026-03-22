import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Toast from "../components/Toast";
import Cart from "../components/Cart";
import Wishlist from "../components/Wishlist";
import Checkout from "../components/Checkout";
import { useShop } from "../context/ShopContext";
import products from "../data/products";

const badgeColors = {
  "Best Seller": "#ff6161",
  "Trending": "#ff9f43",
  "Top Rated": "#10ac84",
  "New Arrival": "#0984e3",
  "Limited": "#6c5ce7",
  "Out of Stock": "#888",
};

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

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart, cart, toggleWishlist, isWishlisted } = useShop();
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("overview");
  const [activeImg, setActiveImg] = useState(0);

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="pd-not-found">
        <div className="pd-nf-inner">
          <span>😕</span>
          <h2>Product not found</h2>
          <Link to="/shop" className="pd-back-link">← Back to Shop</Link>
        </div>
      </div>
    );
  }

  const inCart = cart.find((item) => item.id === product.id);
  const wishlisted = isWishlisted(product.id);
  const outOfStock = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;

  // Generate extra image seeds for the gallery
  const galleryImages = [
    product.image,
    `https://picsum.photos/seed/${product.id}_b/600/450`,
    `https://picsum.photos/seed/${product.id}_c/600/450`,
    `https://picsum.photos/seed/${product.id}_d/600/450`,
  ];

  // Related products: same category, different id, max 4
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
  };

  // Fake specs based on category
  const specs = {
    "Brand": product.name.split(" ")[0],
    "Category": product.category,
    "Rating": `${product.rating} / 5`,
    "Reviews": product.reviews.toLocaleString(),
    "Stock": outOfStock ? "Out of Stock" : `${product.stock} units`,
    "Delivery": product.freeDelivery ? "Free Delivery" : "Standard Delivery",
    "SKU": `RM-${String(product.id).padStart(4, "0")}`,
    "Warranty": "6 months",
  };

  // Fake reviews
  const fakeReviews = [
    { name: "Arjun K.", rating: 5, comment: "Absolutely love this product! Quality is top-notch and delivery was super fast.", date: "Mar 10, 2026" },
    { name: "Priya S.", rating: 4, comment: "Great value for money. Minor packaging issue but product itself is perfect.", date: "Mar 5, 2026" },
    { name: "Rahul M.", rating: 5, comment: "Bought this as a gift and the recipient loved it. Will definitely buy again.", date: "Feb 28, 2026" },
    { name: "Sneha T.", rating: 3, comment: "Good product but the description was a bit misleading. Overall satisfied.", date: "Feb 20, 2026" },
  ];

  return (
    <div className="pd-page">
      {/* Breadcrumb */}
      <div className="pd-breadcrumb">
        <Link to="/shop">Shop</Link>
        <span>›</span>
        <span>{product.category}</span>
        <span>›</span>
        <span>{product.name}</span>
      </div>

      <div className="pd-layout">
        {/* LEFT — Gallery */}
        <div className="pd-gallery">
          <div className="pd-main-img-wrap">
            {product.badge && (
              <span className="pd-badge" style={{ background: badgeColors[product.badge] || "#888" }}>
                {product.badge}
              </span>
            )}
            <img
              src={galleryImages[activeImg]}
              alt={product.name}
              className={`pd-main-img ${outOfStock ? "oos-img" : ""}`}
            />
          </div>
          <div className="pd-thumbnails">
            {galleryImages.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`view-${i}`}
                className={`pd-thumb ${activeImg === i ? "active" : ""}`}
                onClick={() => setActiveImg(i)}
              />
            ))}
          </div>
        </div>

        {/* RIGHT — Info */}
        <div className="pd-info">
          <span className="pd-category">{product.category}</span>
          <h1 className="pd-title">{product.name}</h1>

          <div className="pd-rating-row">
            {renderStars(product.rating)}
            <span className="pd-reviews">{product.reviews.toLocaleString()} reviews</span>
          </div>

          <div className="pd-price-block">
            <span className="pd-price">₹{product.price.toFixed(2)}</span>
            <span className="pd-original">₹{product.originalPrice.toFixed(2)}</span>
            <span className="pd-discount">{product.discount}% OFF</span>
          </div>

          <p className="pd-description">{product.description}</p>

          <div className="pd-tags">
            {product.freeDelivery && <span className="pd-tag green">🚚 Free Delivery</span>}
            {lowStock && <span className="pd-tag orange">⚠️ Only {product.stock} left</span>}
            {outOfStock && <span className="pd-tag red">❌ Out of Stock</span>}
            <span className="pd-tag blue">🔒 Secure Payment</span>
            <span className="pd-tag purple">🔄 7-day Returns</span>
          </div>

          {/* Quantity */}
          {!outOfStock && (
            <div className="pd-qty-row">
              <span className="pd-qty-label">Quantity:</span>
              <div className="pd-qty-ctrl">
                <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="pd-actions">
            <button
              className={`pd-add-btn ${inCart ? "in-cart" : ""}`}
              onClick={handleAddToCart}
              disabled={outOfStock}
            >
              {outOfStock ? "Out of Stock" : inCart ? `🛒 In Cart (${inCart.quantity})` : "🛒 Add to Cart"}
            </button>
            <button
              className={`pd-wish-btn ${wishlisted ? "wishlisted" : ""}`}
              onClick={() => toggleWishlist(product)}
            >
              {wishlisted ? "❤️ Wishlisted" : "🤍 Wishlist"}
            </button>
          </div>

          {/* SKU */}
          <p className="pd-sku">SKU: RM-{String(product.id).padStart(4, "0")}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="pd-tabs">
        <div className="pd-tab-header">
          {["overview", "specs", "reviews"].map((tab) => (
            <button
              key={tab}
              className={`pd-tab-btn ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === "overview" ? "📋 Overview" : tab === "specs" ? "⚙️ Specifications" : "⭐ Reviews"}
            </button>
          ))}
        </div>

        <div className="pd-tab-content">
          {activeTab === "overview" && (
            <div className="pd-overview">
              <h3>About {product.name}</h3>
              <p>{product.description}</p>
              <p>
                This {product.category.toLowerCase()} product is one of our top-selling items in the ReactMart catalog.
                Trusted by over {product.reviews.toLocaleString()} customers, it delivers excellent value with a{" "}
                {product.discount}% discount off the original price. Whether you're buying for yourself or as a gift,
                this is a great choice backed by a solid warranty and hassle-free return policy.
              </p>
              <ul className="pd-highlights">
                <li>✅ Rated {product.rating}/5 by verified buyers</li>
                <li>✅ {product.freeDelivery ? "Free delivery included" : "Standard delivery available"}</li>
                <li>✅ 7-day easy return policy</li>
                <li>✅ Genuine product with 6-month warranty</li>
                <li>✅ Secure checkout — UPI, Card, COD supported</li>
              </ul>
            </div>
          )}

          {activeTab === "specs" && (
            <div className="pd-specs">
              <table className="pd-specs-table">
                <tbody>
                  {Object.entries(specs).map(([key, val]) => (
                    <tr key={key}>
                      <td className="spec-key">{key}</td>
                      <td className="spec-val">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="pd-reviews-list">
              <div className="pd-review-summary">
                <div className="pd-review-score">
                  <span className="pd-big-score">{product.rating}</span>
                  <span className="pd-score-stars">{renderStars(product.rating)}</span>
                  <span className="pd-total-reviews">{product.reviews.toLocaleString()} ratings</span>
                </div>
                <div className="pd-rating-bars">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const pct = star === 5 ? 62 : star === 4 ? 22 : star === 3 ? 10 : star === 2 ? 4 : 2;
                    return (
                      <div key={star} className="pd-bar-row">
                        <span>{star}★</span>
                        <div className="pd-bar-track">
                          <div className="pd-bar-fill" style={{ width: `${pct}%` }} />
                        </div>
                        <span>{pct}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              {fakeReviews.map((r, i) => (
                <div key={i} className="pd-review-card">
                  <div className="pd-reviewer">
                    <span className="pd-avatar">{r.name[0]}</span>
                    <div>
                      <span className="pd-reviewer-name">{r.name}</span>
                      <span className="pd-review-date">{r.date}</span>
                    </div>
                    <span className="pd-review-stars">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
                  </div>
                  <p className="pd-review-text">{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="pd-related">
          <h2 className="pd-related-title">More from {product.category}</h2>
          <div className="pd-related-grid">
            {related.map((p) => (
              <Link to={`/product/${p.id}`} key={p.id} className="pd-related-card">
                <img src={p.image} alt={p.name} />
                <div className="pd-related-info">
                  <span className="pd-related-name">{p.name}</span>
                  <div className="pd-related-price">
                    <span>₹{p.price.toFixed(2)}</span>
                    <span className="pd-related-disc">{p.discount}% off</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Wrap with ShopProvider + layout
const ProductDetailPage = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <div className="app">
      <Navbar
          onCartOpen={() => setCartOpen(true)}
          onWishlistOpen={() => setWishlistOpen(true)}
        />
        <ProductDetail />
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
    </div>
  );
};

export default ProductDetailPage;
