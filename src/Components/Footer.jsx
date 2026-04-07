import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
} from "react-icons/hi";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

import logo from "../assets/logo.png"

export default function Footer() {
  return (
    <footer id="about" className="mt-20 px-4 pb-6">
      {/* Navbar-style background */}
      <div className="max-w-6xl mx-auto bg-blue-600 dark:bg-blue-900 border border-blue-400 dark:border-blue-700 rounded-3xl px-6 py-10 shadow-sm">

        {/* Grid */}
        <div className="grid gap-10 md:grid-cols-4 text-white">

          {/* Brand */}
          <div>
            <img src={logo} alt="" />
            <p className="mt-3 text-gray-200 text-sm">
              Discover premium fashion and modern lifestyle products.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-indigo-200 cursor-pointer transition-colors duration-200">Home</li>
              <li className="hover:text-indigo-200 cursor-pointer transition-colors duration-200">Products</li>
              <li className="hover:text-indigo-200 cursor-pointer transition-colors duration-200">About</li>
              <li className="hover:text-indigo-200 cursor-pointer transition-colors duration-200">Contact</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Support</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-indigo-200 cursor-pointer transition-colors duration-200">FAQ</li>
              <li className="hover:text-indigo-200 cursor-pointer transition-colors duration-200">Privacy Policy</li>
              <li className="hover:text-indigo-200 cursor-pointer transition-colors duration-200">Terms</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold mb-3">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-gray-200 hover:text-indigo-200 transition-colors duration-200">
                <HiOutlineMail /> support@trendstore.com
              </li>
              <li className="flex items-center gap-2 text-gray-200 hover:text-indigo-200 transition-colors duration-200">
                <HiOutlinePhone /> +92 300 1234567
              </li>
              <li className="flex items-center gap-2 text-gray-200 hover:text-indigo-200 transition-colors duration-200">
                <HiOutlineLocationMarker /> Karachi, Pakistan
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-blue-400 dark:border-blue-700 mt-8 pt-5 flex flex-col md:flex-row justify-between items-center gap-3 text-gray-200">

          <p className="text-sm">© 2026 Trend-Store. All rights reserved.</p>

          <div className="flex gap-4 text-gray-200">
            <a href="#" className="hover:text-indigo-200 transition-colors duration-200">
              <FaFacebookF size={18} />
            </a>
            <a href="#" className="hover:text-indigo-200 transition-colors duration-200">
              <FaInstagram size={18} />
            </a>
            <a href="#" className="hover:text-indigo-200 transition-colors duration-200">
              <FaTwitter size={18} />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}