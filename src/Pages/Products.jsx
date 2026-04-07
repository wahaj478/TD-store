import { useState } from "react";
import { Link } from "react-router-dom";
import { HiX } from "react-icons/hi";

// images
import p1 from "../assets/Summer/1.webp";
import p2 from "../assets/Summer/2.webp";
import p3 from "../assets/Summer/3.webp";
import p4 from "../assets/Summer/4.webp";
import p5 from "../assets/Summer/5.webp";
import p6 from "../assets/Summer/1m.jpg";
import p7 from "../assets/Summer/2m.webp";
import p8 from "../assets/Summer/3m.jpg";
import p9 from "../assets/Summer/4m.jpg";
import p10 from "../assets/Summer/5m.jpg";
import p11 from "../assets/Winter/1.jpg";
import p12 from "../assets/Winter/2.jpg";
import p13 from "../assets/Winter/3.jpg";
import p14 from "../assets/Winter/4.jpg";
import p15 from "../assets/Winter/5.jpg";
import p16 from "../assets/Winter/1m.jpg";
import p17 from "../assets/Winter/2m.jpg";
import p18 from "../assets/Winter/3m.jpg";
import p19 from "../assets/Winter/4m.jpg";
import p20 from "../assets/Winter/5m.jpg";
import p21 from "../assets/Trend/1.jpg";
import p22 from "../assets/Trend/2.jpg";
import p23 from "../assets/Trend/3.jpg";
import p24 from "../assets/Trend/4.jpg";
import p25 from "../assets/Trend/5.jpg";
import p26 from "../assets/Trend/6.jpg";
import p27 from "../assets/Trend/7.jpg";
import p28 from "../assets/Trend/10.jpg";

export default function FilterButtons() {
  const [active, setActive] = useState("All");

  // popup states
  const [showPopup, setShowPopup] = useState(false);
  const [popupType, setPopupType] = useState(""); // success | login

  const filters = ["All", "Winter", "Summer", "Trend"];

  const products = [
    { id: 1, name: "Floral Summer T-Shirt", category: "Summer", image: p1 },
    { id: 2, name: "Beach Shorts", category: "Summer", image: p2 },
    { id: 3, name: "Lightweight Linen Shirt", category: "Summer", image: p3 },
    { id: 4, name: "Sun Hat", category: "Summer", image: p4 },
    { id: 5, name: "Canvas Sandals", category: "Summer", image: p5 },
    { id: 6, name: "Summer Hoodie", category: "Summer", image: p6 },
    { id: 7, name: "Cotton Tank Top", category: "Summer", image: p7 },
    { id: 8, name: "Retro Sunglasses", category: "Summer", image: p8 },
    { id: 9, name: "Flip Flops", category: "Summer", image: p9 },
    { id: 10, name: "Casual Summer Dress", category: "Summer", image: p10 },

    { id: 11, name: "Woolen Sweater", category: "Winter", image: p11 },
    { id: 12, name: "Puffer Jacket", category: "Winter", image: p12 },
    { id: 13, name: "Thermal Hoodie", category: "Winter", image: p13 },
    { id: 14, name: "Winter Boots", category: "Winter", image: p14 },
    { id: 15, name: "Knitted Scarf", category: "Winter", image: p15 },
    { id: 16, name: "Fleece Jacket", category: "Winter", image: p16 },
    { id: 17, name: "Beanie Cap", category: "Winter", image: p17 },
    { id: 18, name: "Leather Gloves", category: "Winter", image: p18 },
    { id: 19, name: "Winter Coat", category: "Winter", image: p19 },
    { id: 20, name: "Snow Boots", category: "Winter", image: p20 },

    { id: 21, name: "Retro Sneakers", category: "Trend", image: p21 },
    { id: 22, name: "Graphic Tee", category: "Trend", image: p22 },
    { id: 23, name: "Denim Jacket", category: "Trend", image: p23 },
    { id: 24, name: "Streetwear Hoodie", category: "Trend", image: p24 },
    { id: 25, name: "High-Top Sneakers", category: "Trend", image: p25 },
    { id: 26, name: "Oversized Shirt", category: "Trend", image: p26 },
    { id: 27, name: "Trendy Backpack", category: "Trend", image: p27 },
    { id: 28, name: "Casual Cap", category: "Trend", image: p28 },
  ];

  const filteredProducts =
    active === "All"
      ? products
      : products.filter((item) => item.category === active);

  // 🔥 Buy Now Logic (login check)
  const handleBuyNow = () => {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));

    if (user) {
      setPopupType("success");
      setShowPopup(true);

      setTimeout(() => setShowPopup(false), 2000);
    } else {
      setPopupType("login");
      setShowPopup(true);
    }
  };

  return (
    <section id="products" className="min-h-screen bg-white dark:bg-gray-950 px-4 py-10">
      
      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActive(filter)}
            className={`px-5 py-2 rounded-full font-medium transition text-sm ${
              active === filter
                ? "bg-indigo-500 text-white"
                : "bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-indigo-100 dark:hover:bg-indigo-700"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="rounded-2xl overflow-hidden bg-white dark:bg-gray-800 shadow-md hover:shadow-xl transition"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-56 object-cover"
            />

            <div className="p-4 space-y-3">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                {product.name}
              </h3>

              <span className="text-xs px-3 py-1 rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-300">
                {product.category}
              </span>

              <div className="flex justify-between">
                <p className="font-semibold">$29.99</p>
                <span className="text-green-500 text-sm">In Stock</span>
              </div>

              <button
                onClick={handleBuyNow}
                className="w-full cursor-pointer bg-indigo-500 text-white py-2 rounded-full hover:bg-indigo-600"
              >
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 🔥 Popup */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-xl text-center w-80 relative">

            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-3 right-3 cursor-pointer text-gray-400 hover:text-gray-600"
            >
              <HiX size={24} />
            </button>

            {/* SUCCESS */}
            {popupType === "success" && (
              <>
                <h2 className="text-xl font-bold text-green-500 mb-3">
                  ✅ Order Done!
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Your order placed successfully.
                </p>

                <button
                  onClick={() => setShowPopup(false)}
                  className="bg-green-500 cursor-pointer text-white px-5 py-2 rounded-lg"
                >
                  Close
                </button>
              </>
            )}

            {/* LOGIN REQUIRED */}
            {popupType === "login" && (
              <>
                <h2 className="text-xl font-bold text-red-500 mb-3">
                  ⚠ Login Required
                </h2>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  Please login first.
                </p>

                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => setShowPopup(false)}
                    className="bg-gray-400 text-white cursor-pointer px-4 py-2 rounded-lg"
                  >
                    Cancel
                  </button>

                  <Link
                    to="/login"
                    className="bg-indigo-500 cursor-pointer text-white px-4 py-2 rounded-lg"
                  >
                    Login
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}