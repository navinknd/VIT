import { useState } from "react";
import LectureSlide from "./LectureSlide";

const TOPICS = [
  {
    id: 1,
    emoji: "⚙️",
    title: "Environment Setup",
    duration: "10 min",
    theory: [
      "Node.js (v18+) — JavaScript runtime needed to run React tooling",
      "npm / yarn — Package managers to install dependencies",
      "Vite — Blazing fast build tool (used in this project!)",
      "VS Code — Recommended editor with ESLint + Prettier extensions",
    ],
    code: `// 1. Install Node.js from nodejs.org

// 2. Create a new React app with Vite
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev

// 3. Project structure
my-app/
├── src/
│   ├── App.jsx        ← Root component
│   ├── main.jsx       ← Entry point
│   └── index.css
├── index.html
└── vite.config.js`,
  },
  {
    id: 2,
    emoji: "⚛️",
    title: "ReactJS Basics",
    duration: "10 min",
    theory: [
      "React is a JavaScript library for building user interfaces",
      "Developed by Facebook (Meta) in 2013",
      "Uses a Virtual DOM to efficiently update the real DOM",
      "Everything in React is a Component — reusable, independent pieces of UI",
      "Unidirectional data flow — data flows from parent to child",
    ],
    code: `// React uses a Virtual DOM
// Instead of updating DOM directly, React:
// 1. Creates a Virtual DOM tree
// 2. Diffs it with the previous tree
// 3. Only updates what changed (reconciliation)

// Why React?
// ✅ Component-based
// ✅ Fast (Virtual DOM)
// ✅ Large ecosystem
// ✅ Used by: Facebook, Instagram, Netflix, Airbnb`,
  },
  {
    id: 3,
    emoji: "📝",
    title: "React JSX",
    duration: "10 min",
    theory: [
      "JSX = JavaScript XML — lets you write HTML inside JavaScript",
      "JSX is NOT HTML — it gets compiled to React.createElement() calls",
      "Must return a single root element (use <> </> fragments)",
      "Use className instead of class, htmlFor instead of for",
      "JavaScript expressions inside {} curly braces",
    ],
    code: `// JSX Example
const name = "VIT Chennai";
const isLoggedIn = true;

function Welcome() {
  return (
    <div className="container">
      <h1>Hello, {name}! 👋</h1>
      <p>{2 + 2} is four</p>
      {isLoggedIn && <p>Welcome back!</p>}
      {isLoggedIn ? <p>Logged In</p> : <p>Please Login</p>}
    </div>
  );
}

// JSX compiles to:
React.createElement("div", { className: "container" },
  React.createElement("h1", null, "Hello, VIT Chennai! 👋")
)`,
  },
  {
    id: 4,
    emoji: "🧩",
    title: "React Components",
    duration: "15 min",
    theory: [
      "Function Components — Modern way (used everywhere today)",
      "Class Components — Old way, still important to understand",
      "Component names MUST start with a Capital letter",
      "Components must return JSX (or null)",
      "Composable — components can render other components",
    ],
    code: `// ── Function Component (Modern) ──────────────
function ProductCard({ name, price }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>₹{price}</p>
      <button>Add to Cart</button>
    </div>
  );
}

// ── Class Component (Legacy) ──────────────────
class ProductCard extends React.Component {
  render() {
    return (
      <div className="card">
        <h3>{this.props.name}</h3>
        <p>₹{this.props.price}</p>
      </div>
    );
  }
}

// ── Usage / Composition ───────────────────────
function App() {
  return (
    <div>
      <ProductCard name="Smart Watch" price={4999} />
      <ProductCard name="Headphones" price={2499} />
    </div>
  );
}`,
  },
  {
    id: 5,
    emoji: "🔄",
    title: "Component Lifecycle",
    duration: "15 min",
    theory: [
      "Mounting — component is created & added to the DOM",
      "Updating — state or props change, component re-renders",
      "Unmounting — component is removed from the DOM",
      "useEffect() replaces all lifecycle methods in function components",
      "componentDidMount → useEffect(() => {}, [])",
      "componentDidUpdate → useEffect(() => {}, [dep])",
      "componentWillUnmount → useEffect(() => { return () => {} }, [])",
    ],
    code: `// Class Lifecycle (legacy)
class Timer extends React.Component {
  componentDidMount() {
    // Runs after first render (API calls here)
    this.interval = setInterval(() => this.tick(), 1000);
  }
  componentDidUpdate(prevProps) {
    // Runs after every update
  }
  componentWillUnmount() {
    // Cleanup before removal
    clearInterval(this.interval);
  }
}

// ── Hooks Equivalent (Modern) ─────────────────
import { useEffect, useState } from "react";

function Timer() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTime(t => t + 1), 1000);
    return () => clearInterval(interval); // cleanup
  }, []); // [] = run once on mount

  return <h2>⏱ {time}s</h2>;
}`,
  },
  {
    id: 6,
    emoji: "🏗️",
    title: "React Constructors",
    duration: "8 min",
    theory: [
      "Constructor is only used in Class Components",
      "Called before the component is mounted",
      "Used to initialize state and bind event handlers",
      "Must call super(props) first",
      "In Function Components — useState() replaces constructor state",
    ],
    code: `// Class Constructor
class ShoppingCart extends React.Component {
  constructor(props) {
    super(props); // Required!

    // Initialize state
    this.state = {
      items: [],
      total: 0,
    };

    // Bind event handlers
    this.addItem = this.addItem.bind(this);
  }

  addItem(item) {
    this.setState(prev => ({
      items: [...prev.items, item],
      total: prev.total + item.price,
    }));
  }

  render() {
    return <div>Cart: {this.state.items.length} items</div>;
  }
}

// Function Component equivalent (no constructor needed!)
function ShoppingCart() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);

  const addItem = (item) => {
    setItems(prev => [...prev, item]);
    setTotal(prev => prev + item.price);
  };
}`,
  },
  {
    id: 7,
    emoji: "🔧",
    title: "React Dev Tools",
    duration: "8 min",
    theory: [
      "Browser extension — Chrome & Firefox",
      "Inspect component tree — see all components in hierarchy",
      "View & edit props and state in real-time",
      "Profiler tab — measure render performance",
      "Highlight re-renders — see what components update",
      "Search components by name",
    ],
    code: `// Install React DevTools from Chrome Web Store
// Then open DevTools → "Components" tab

// What you can do:
// 🔍 Click any element → see which component rendered it
// 📋 View Props: { name: "Smart Watch", price: 4999 }
// 📦 View State: { count: 3, isOpen: false }
// ✏️ Edit state/props live to see instant changes
// 📊 Profiler → Record → interact → see render times

// Pro Tips:
// Use $r in Console to access selected component
// Look for components re-rendering too often (orange flash)
// Use React.memo() to prevent unnecessary re-renders`,
  },
  {
    id: 8,
    emoji: "📱",
    title: "React Native vs ReactJS",
    duration: "8 min",
    theory: [
      "ReactJS → Builds web applications (runs in browser)",
      "React Native → Builds mobile apps (iOS & Android)",
      "Both use the same React concepts: components, state, props, hooks",
      "ReactJS renders HTML DOM elements (div, span, button)",
      "React Native renders native mobile components (View, Text, TouchableOpacity)",
      "Same JavaScript logic — different rendering targets",
    ],
    code: `// ── ReactJS (Web) ────────────────────────────
import React from "react";

function Button({ title, onPress }) {
  return (
    <button onClick={onPress}         // DOM element
      style={{ padding: "10px" }}>
      {title}
    </button>
  );
}

// ── React Native (Mobile) ─────────────────────
import { TouchableOpacity, Text, StyleSheet } from "react-native";

function Button({ title, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}   // Native element
      style={styles.btn}>
      <Text>{title}</Text>
    </TouchableOpacity>
  );
}

// Shared: Same hooks, context, state, props logic!`,
  },
  {
    id: 9,
    emoji: "📦",
    title: "React State",
    duration: "12 min",
    theory: [
      "State = data that changes over time in a component",
      "When state changes → React re-renders the component",
      "useState(initialValue) returns [value, setter]",
      "Never mutate state directly — always use the setter",
      "State updates are asynchronous — batched for performance",
      "Lifting state up — move state to the parent to share between siblings",
    ],
    code: `import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);    // Initial value = 0
  const [name, setName] = useState("");

  // ❌ Wrong — direct mutation
  // count = count + 1;

  // ✅ Correct — use setter
  const increment = () => setCount(count + 1);

  // ✅ Functional update (safer for async)
  const decrement = () => setCount(prev => prev - 1);

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={increment}>+ Add</button>
      <button onClick={decrement}>- Remove</button>
      <input value={name} onChange={e => setName(e.target.value)} />
      <p>Hello, {name}</p>
    </div>
  );
}`,
  },
  {
    id: 10,
    emoji: "🔀",
    title: "React Props",
    duration: "12 min",
    theory: [
      "Props = Properties passed from parent to child component",
      "Props are READ-ONLY — child cannot modify them",
      "Props can be any JS value: string, number, array, object, function",
      "Default props can be set with defaultProps or default parameters",
      "Destructure props for cleaner code",
      "children prop — whatever you put between component tags",
    ],
    code: `// ── Passing Props ────────────────────────────
function App() {
  const handleBuy = (name) => alert(\`Buying: \${name}\`);

  return (
    <ProductCard
      name="Smart Watch"
      price={4999}
      discount={20}
      inStock={true}
      onBuy={handleBuy}
    />
  );
}

// ── Receiving Props (Destructured) ────────────
function ProductCard({ name, price, discount, inStock, onBuy }) {
  const finalPrice = price - (price * discount) / 100;

  return (
    <div>
      <h3>{name}</h3>
      <p>₹{finalPrice.toFixed(0)}
        <s style={{color:"gray"}}>₹{price}</s>
      </p>
      <p>{discount}% OFF</p>
      <button
        onClick={() => onBuy(name)}
        disabled={!inStock}
      >
        {inStock ? "Buy Now" : "Out of Stock"}
      </button>
    </div>
  );
}`,
  },
  {
    id: 11,
    emoji: "✅",
    title: "Props Validation",
    duration: "8 min",
    theory: [
      "PropTypes validates the type of props at runtime",
      "Gives warnings in development if wrong type is passed",
      "Install: npm install prop-types",
      "TypeScript is the modern alternative — compile-time type checking",
      "Common types: string, number, bool, func, array, object, node",
      "isRequired — throws warning if prop is missing",
    ],
    code: `import PropTypes from "prop-types";

function ProductCard({ name, price, inStock, onBuy }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>₹{price}</p>
      <button onClick={onBuy}>Buy</button>
    </div>
  );
}

// PropTypes validation
ProductCard.propTypes = {
  name: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  inStock: PropTypes.bool,
  onBuy: PropTypes.func.isRequired,
};

// Default props
ProductCard.defaultProps = {
  inStock: true,
};

// ── TypeScript (Modern Alternative) ──────────
interface ProductCardProps {
  name: string;
  price: number;
  inStock?: boolean;
  onBuy: () => void;
}

function ProductCard({ name, price }: ProductCardProps) { ... }`,
  },
  {
    id: 12,
    emoji: "🎨",
    title: "Styling React",
    duration: "10 min",
    theory: [
      "CSS Files — import './App.css' (used in this project)",
      "Inline Styles — style={{ color: 'red', fontSize: 16 }} — camelCase!",
      "CSS Modules — .module.css — scoped to component, no conflicts",
      "Tailwind CSS — utility-first, most popular in 2024",
      "Styled Components — CSS-in-JS library",
      "Conditional classes — template literals or classnames library",
    ],
    code: `// 1. CSS File (traditional)
import "./ProductCard.css";
<div className="product-card active">

// 2. Inline Styles
<div style={{ backgroundColor: "#1a1a2e", padding: "16px" }}>

// 3. CSS Modules
import styles from "./ProductCard.module.css";
<div className={styles.card}>     // Scoped!

// 4. Tailwind CSS
<div className="bg-white rounded-lg shadow-md p-4 hover:shadow-xl">

// 5. Styled Components
import styled from "styled-components";
const Card = styled.div\`
  background: white;
  border-radius: 12px;
  padding: 16px;
  &:hover { box-shadow: 0 8px 24px rgba(0,0,0,0.1); }
\`;
<Card>...</Card>

// 6. Dynamic/Conditional Classes
const className = \`btn \${isActive ? "btn-active" : ""}\`;
<button className={className}>Click</button>`,
  },
  {
    id: 13,
    emoji: "🪝",
    title: "Hooks & Routing",
    duration: "15 min",
    theory: [
      "Hooks let you use state & lifecycle in function components",
      "useState — manage local state",
      "useEffect — side effects (API calls, timers, subscriptions)",
      "useContext — consume Context API (used in this app!)",
      "useRef — access DOM elements directly",
      "useMemo / useCallback — performance optimizations",
      "React Router — client-side navigation without page reload",
    ],
    code: `import { useState, useEffect, useContext, useRef, useMemo } from "react";

// useState
const [count, setCount] = useState(0);

// useEffect — fetch on mount
useEffect(() => {
  fetch("/api/products")
    .then(res => res.json())
    .then(data => setProducts(data));
}, []); // [] = run once

// useContext (used in this ReactMart app!)
const { cart, addToCart } = useContext(ShopContext);

// useRef — focus input on mount
const inputRef = useRef(null);
useEffect(() => { inputRef.current.focus(); }, []);

// useMemo — expensive calculation only re-runs when deps change
const total = useMemo(() =>
  cart.reduce((sum, item) => sum + item.price, 0),
  [cart]
);

// ── React Router ──────────────────────────────
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </BrowserRouter>
  );
}`,
  },
  {
    id: 14,
    emoji: "🚀",
    title: "Deploying React",
    duration: "8 min",
    theory: [
      "npm run build → creates optimized /dist folder",
      "Vercel — easiest, connect GitHub → auto deploy on push",
      "Netlify — drag & drop /dist folder or GitHub integration",
      "GitHub Pages — free, perfect for demos",
      "AWS S3 + CloudFront — enterprise grade",
      "Docker — containerize and deploy anywhere",
    ],
    code: `// Step 1: Build the project
npm run build
// Creates /dist with optimized HTML, CSS, JS

// ── Vercel (Easiest) ─────────────────────────
npm install -g vercel
vercel
// Follow prompts → live URL in seconds!

// ── Netlify ──────────────────────────────────
npm install -g netlify-cli
netlify deploy --prod --dir=dist

// ── GitHub Pages ─────────────────────────────
// vite.config.js
export default { base: "/my-repo-name/" }

npm install gh-pages --save-dev

// package.json
"homepage": "https://username.github.io/my-repo",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
npm run deploy

// ── Environment Variables ─────────────────────
// .env
VITE_API_URL=https://api.myapp.com
// Usage: import.meta.env.VITE_API_URL`,
  },
  {
    id: 15,
    emoji: "🏪",
    title: "Case Study: ReactMart",
    duration: "15 min",
    theory: [
      "This app demonstrates ALL the concepts from this lecture!",
      "Context API — global state without Redux (ShopContext.jsx)",
      "useState — cart, wishlist, search, sort, modal states",
      "useEffect — side effects, data fetching, cleanup functions",
      "Props — ProductCard receives product object as prop",
      "Component Composition — Navbar > SearchBar, Cart > CartItem",
      "Conditional Rendering — cart empty state, out of stock badges",
      "Event Handling — add to cart, toggle wishlist, sort products",
    ],
    code: `// ── Context API (ShopContext.jsx) ────────────
const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const addToCart = (product) => { ... };
  const toggleWishlist = (product) => { ... };

  return (
    <ShopContext.Provider value={{ cart, addToCart, wishlist, toggleWishlist }}>
      {children}
    </ShopContext.Provider>
  );
};

// ── ProductCard consumes context ──────────────
function ProductCard({ product }) {           // Props ✅
  const { addToCart, isWishlisted }           // Context ✅
    = useContext(ShopContext);

  const inCart = cart.find(i => i.id === product.id); // Derived state ✅

  return (
    <div className={product.stock === 0 ? "oos" : ""}>  {/* Conditional ✅ */}
      <h3>{product.name}</h3>
      <p>Save {product.discount}% → \${product.price}</p>
      <button onClick={() => addToCart(product)}>  {/* Event ✅ */}
        {inCart ? "In Cart ✓" : "Add to Cart"}      {/* Ternary ✅ */}
      </button>
    </div>
  );
}`,
  },
];

const LectureDeck = ({ onClose }) => {
  const [current, setCurrent] = useState(0);
  const [showCode, setShowCode] = useState(false);

  const topic = TOPICS[current];
  const progress = ((current + 1) / TOPICS.length) * 100;

  return (
    <div className="deck-overlay">
      <div className="deck-panel">
        <div className="deck-topbar">
          <div className="deck-title-row">
            <span className="deck-label">📚 React Guest Lecture — VIT Chennai 2026</span>
            <span className="deck-lecturer">by Navinkumar · Senior Software Engineer</span>
          </div>
          <button className="close-btn" onClick={onClose}>✕ Exit Lecture</button>
        </div>

        <div className="deck-progress-bar">
          <div className="deck-progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <div className="deck-body">
          <div className="deck-sidebar">
            {TOPICS.map((t, i) => (
              <button
                key={t.id}
                className={`deck-nav-item ${i === current ? "active" : ""} ${i < current ? "done" : ""}`}
                onClick={() => { setCurrent(i); setShowCode(false); }}
              >
                <span className="deck-nav-emoji">{t.emoji}</span>
                <span className="deck-nav-text">{t.title}</span>
                <span className="deck-nav-time">{t.duration}</span>
              </button>
            ))}
          </div>

          <div className="deck-main">
            <LectureSlide
              topic={topic}
              showCode={showCode}
              onToggleCode={() => setShowCode(s => !s)}
            />
          </div>
        </div>

        <div className="deck-footer">
          <button
            className="deck-prev"
            disabled={current === 0}
            onClick={() => { setCurrent(c => c - 1); setShowCode(false); }}
          >
            ← Prev
          </button>
          <span className="deck-counter">{current + 1} / {TOPICS.length}</span>
          <button
            className="deck-next"
            disabled={current === TOPICS.length - 1}
            onClick={() => { setCurrent(c => c + 1); setShowCode(false); }}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
};

export default LectureDeck;
