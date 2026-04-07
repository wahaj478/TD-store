import React from "react";

function Marquee() {
  const items = ["Summer Collection", "Winter Sale", "Trending Sneakers", "Limited Edition"];

  return (
    <div className="overflow-hidden relative py-4 bg-white dark:bg-gray-800 shadow-md">
      <div className="flex cursor-pointer animate-marquee gap-6">
        {items.map((item, index) => (
          <span
            key={index}
            className="inline-block px-6 py-3 bg-indigo-500 text-white rounded-full font-semibold shadow-md hover:bg-indigo-600 transition"
          >
            {item}
          </span>
        ))}
        {/* Duplicate items for smooth infinite scroll */}
        {items.map((item, index) => (
          <span
            key={"dup-" + index}
            className="inline-block px-6 py-3 bg-indigo-500 cursor-pointer text-white rounded-full font-semibold shadow-md hover:bg-indigo-600 transition"
          >
            {item}
          </span>
        ))}
      </div>

      {/* CSS for animation */}
      <style jsx>{`
        .animate-marquee {
          display: flex;
          min-width: max-content;
          animation: marquee 15s linear infinite;
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }

        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}

export default Marquee;