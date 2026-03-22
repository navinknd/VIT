import { useShop } from "../context/ShopContext";
import ProductCard from "./ProductCard";

const sortOptions = [
  { value: "default", label: "Relevance" },
  { value: "popularity", label: "Popularity" },
  { value: "rating", label: "Top Rated" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "discount", label: "Best Discount" },
];

const ProductList = () => {
  const {
    products,
    categories,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    searchQuery,
  } = useShop();

  return (
    <section className="product-section">
      {/* Category Filter */}
      <div className="category-filter">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`cat-btn ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Title + Sort Row */}
      <div className="list-header">
        <h2 className="section-title">
          {searchQuery
            ? `Search results for "${searchQuery}"`
            : selectedCategory === "All"
            ? "All Products"
            : selectedCategory}
          &nbsp;
          <span className="product-count">({products.length} items)</span>
        </h2>

        <div className="sort-row">
            <label className="sort-label">Sort by:</label>
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
      </div>

      {/* Grid or Empty */}
      {products.length === 0 ? (
        <div className="no-results">
          <p>😕 No products found for <strong>"{searchQuery}"</strong></p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductList;
