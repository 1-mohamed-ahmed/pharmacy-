// importing react-router-dom
import { Routes, Route, useLocation } from "react-router-dom";

// importing pages
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Hero from "./components/common/Hero";
import Categories from "./components/common/Categories";
import FeaturedMedicines from "./components/common/FeaturedMedicines";
import Cart from "./pages/Cart/cart";
import MedicineDetails from "./pages/MedicineDetails/medicineDetails";
import Checkout from "./pages/Checkout/checkout";
import Medicines from "./pages/Medicines/medicines";
import About from "./pages/about/about";
import Contact from "./pages/Contact/contact";
import Dashboard from "./pages/Dashboard/dashboard";
import ProductsManagement from "./pages/Dashboard/productsManagement";

// importing authentication pages
import Register from "./pages/Auth/register";
import Login from "./pages/Auth/login";
import ForgotPassword from "./pages/Auth/forgotPassword";

function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedMedicines />
    </>
  );
}

function App() {
  const location = useLocation();

  const hideFooter =
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/forgot-password";

  return (
    <>
      <Navbar />
      {/* routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/medicines" element={<Medicines />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/medicines/:id" element={<MedicineDetails />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/products" element={<ProductsManagement />} />
      </Routes>

      {!hideFooter && <Footer />}
    </>
  );
}

export default App;
