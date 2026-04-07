import { useState, useEffect } from "react";
import {
  HiMenu,
  HiX,
  HiShoppingCart,
  HiHome,
  HiInformationCircle,
  HiMail,
  HiLogout,
} from "react-icons/hi";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);

  // Get logged in user from localStorage
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    setUser(loggedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
    setIsOpen(false);
  };

  const navLinks = [
    { name: "Home", icon: <HiHome size={18} />, type: "route", to: "/" },
    { name: "Products", icon: <HiShoppingCart size={18} />, type: "scroll", href: "#products" },
    { name: "About", icon: <HiInformationCircle size={18} />, type: "scroll", href: "#about" },
    { name: "Contact", icon: <HiMail size={18} />, type: "scroll", href: "mailto:trendstore@gmail.com" },
  ];

  const linkClasses = "flex items-center gap-1 px-4 py-2 rounded-full transition-colors font-medium text-sm " +
    "bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-300 dark:border-gray-600 " +
    "hover:bg-indigo-500 hover:text-white dark:hover:bg-indigo-600";

  return (
    <nav className="fixed top-0 w-full z-50 px-4 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between backdrop-blur-lg bg-white/80 dark:bg-gray-900/80 border border-gray-300 dark:border-gray-600 rounded-full px-6 py-3 shadow-sm">

        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img className="h-14" src={logo} alt="TrendStore Logo" />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-3">
          {navLinks.map((link) =>
            link.type === "route" ? (
              <Link key={link.name} to={link.to} className={linkClasses}>
                {link.icon} {link.name}
              </Link>
            ) : (
              <a key={link.name} href={link.href} className={linkClasses}>
                {link.icon} {link.name}
              </a>
            )
          )}

          {!user ? (
            <Link
              to="/login"
              className="ml-3 px-5 py-2 rounded-full bg-indigo-500 text-white hover:bg-indigo-600 transition font-medium border border-indigo-500"
            >
              Login
            </Link>
          ) : (
            <div className="flex items-center gap-3 ml-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-indigo-500 text-white font-bold text-lg border border-indigo-500">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 px-4 py-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition font-medium border border-red-500"
              >
                Logout <HiLogout size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-800 dark:text-gray-100"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-3 max-w-6xl mx-auto flex flex-col gap-3 bg-white/95 dark:bg-gray-900/95 border border-gray-300 dark:border-gray-600 rounded-2xl px-6 py-4 shadow-lg">

          {navLinks.map((link) =>
            link.type === "route" ? (
              <Link
                key={link.name}
                to={link.to}
                className={linkClasses + " justify-start"}
                onClick={() => setIsOpen(false)}
              >
                {link.icon} {link.name}
              </Link>
            ) : (
              <a
                key={link.name}
                href={link.href}
                className={linkClasses + " justify-start"}
              >
                {link.icon} {link.name}
              </a>
            )
          )}

          {!user ? (
            <Link
              to="/login"
              className="block text-center px-5 py-2 rounded-full bg-indigo-500 text-white hover:bg-indigo-600 transition font-medium border border-indigo-500"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
          ) : (
            <div className="flex items-center justify-between cursor-pointer bg-gray-100 dark:bg-gray-800 p-3 rounded-2xl border border-gray-300 dark:border-gray-600">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-indigo-500 text-white font-bold text-lg border border-indigo-500">
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <span className="text-gray-800 cursor-pointer dark:text-gray-100 font-medium">{user.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="text-red-500 font-medium cursor-pointer"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}