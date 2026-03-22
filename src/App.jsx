import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ShopProvider } from "./context/ShopContext";
import HomePage from "./pages/HomePage";
import LecturePage from "./pages/LecturePage";
import ProductDetailPage from "./pages/ProductDetailPage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <ShopProvider>
        <Routes>
          <Route path="/" element={<LecturePage />} />
          <Route path="/shop" element={<HomePage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
        </Routes>
      </ShopProvider>
    </BrowserRouter>
  );
}

export default App;
