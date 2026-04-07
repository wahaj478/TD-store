import { useState, useEffect } from "react";
import img1 from "../assets/slider.jpg"
import img2 from "../assets/slider2.jpg"
import img3 from "../assets/slider3.jpg"

export default function Home() {
  const slides = [
    {
      title: "New Summer Collection",
      desc: "Trendy outfits for your perfect look",
      img: img1,
    },
    {
      title: "Exclusive Deals",
      desc: "Up to 50% OFF on selected items",
      img: img2,
    },
    {
      title: "Upgrade Your Style",
      desc: "Modern fashion for everyone",
      img: img3,
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="pt-28 md:pt-36 pb-16 px-4 bg-white dark:bg-gray-950">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">

        {/* LEFT CONTENT */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black dark:text-white leading-tight">
            Define Your {" "}
            <span className="text-indigo-500">Trend</span>
          </h1>

          <p className="mt-4 text-gray-600 dark:text-gray-300 text-base sm:text-lg">
            Discover premium fashion, latest trends and exclusive deals only on TrendStore.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <button className="px-6 cursor-pointer py-3 rounded-full bg-indigo-500 text-white font-medium hover:bg-indigo-600 transition">
              Shop Now
            </button>

            <button className="px-6 py-3 rounded-full border cursor-pointer border-gray-300 dark:border-gray-600 text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition">
              Explore
            </button>
          </div>
        </div>

        {/* RIGHT CAROUSEL */}
        <div className="w-full md:w-1/2">
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">

            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-700 ${
                  index === current
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-95"
                }`}
              >
                <img
                  src={slide.img}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4 sm:p-6 text-white">
                  <h2 className="text-lg sm:text-xl md:text-2xl font-semibold">
                    {slide.title}
                  </h2>
                  <p className="text-xs sm:text-sm opacity-90">
                    {slide.desc}
                  </p>
                </div>
              </div>
            ))}

            {/* Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
              {slides.map((_, i) => (
                <div
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full cursor-pointer ${
                    i === current ? "bg-white" : "bg-white/50"
                  }`}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}