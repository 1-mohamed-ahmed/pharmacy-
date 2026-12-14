//importing necessary modules and components
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../../context/useCart";
import { ShoppingCart, UserRound, Search, Pill } from "lucide-react";

function Navbar() {
  const { cartItems } = useCart();

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const navLinkStyle = ({ isActive }) =>
    `font-medium transition ${
      isActive ? "text-green-600" : "text-gray-600 hover:text-green-600"
    }`;

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="bg-green-600 p-2 rounded-lg">
            <Pill className="text-white" size={24} />
          </div>

          <span className="text-2xl font-bold text-gray-800">
            Care<span className="text-green-600">Plus</span>
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center gap-6">
          <NavLink to="/" className={navLinkStyle}>
            Home
          </NavLink>

          <NavLink to="/medicines" className={navLinkStyle}>
            Medicines
          </NavLink>

          <NavLink to="/about" className={navLinkStyle}>
            About Us
          </NavLink>

          <NavLink to="/contact" className={navLinkStyle}>
            Contact
          </NavLink>
        </div>

        {/* Search */}
        <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 flex-1 max-w-xs">
          <Search size={20} className="text-gray-400" />

          <input
            type="text"
            placeholder="Search medicines..."
            className="bg-transparent outline-none px-3 w-full text-sm"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 shrink-0">
          <Link to="/cart" className="relative">
            <ShoppingCart size={24} className="text-gray-700" />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          <Link
            to="/login"
            className="flex items-center gap-2 text-gray-700 hover:text-green-600"
          >
            <UserRound size={22} />
            <span className="hidden sm:block">Login</span>
          </Link>

          <Link
            to="/register"
            className="bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700 transition"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
