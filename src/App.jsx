import { Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HomePage from "@/pages/home/HomePage";
import GuidePage from "@/pages/guide/GuidePage";
import OrderPage from "@/pages/order/OrderFormPage";
import ProductsPage from "@/pages/products/ProductsPage";
import ScrollToTop from "./components/common/ScrollToTop";

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/guide" element={<GuidePage />} />
        <Route path="/pds" element={<ProductsPage />} />
        {/* <Route path="/pds/:id" element={<ProductDetailPage />} /> */}
        <Route path="/order" element={<OrderPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
