import React, { useState, useEffect } from "react";

function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000); // 2 sec loader
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 bg-white dark:bg-gray-900 flex items-center justify-center z-50">
      <div className="flex space-x-3">
        <div className="w-5 h-5 bg-indigo-500 rounded-full animate-loader delay-0"></div>
        <div className="w-5 h-5 bg-indigo-500 rounded-full animate-loader delay-150"></div>
        <div className="w-5 h-5 bg-indigo-500 rounded-full animate-loader delay-300"></div>
      </div>

      <style jsx>{`
        @keyframes loader {
          0%, 80%, 100% {
            transform: scale(0);
            opacity: 0.3;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }

        .animate-loader {
          animation: loader 1.2s infinite ease-in-out;
        }

        .delay-0 {
          animation-delay: 0s;
        }
        .delay-150 {
          animation-delay: 0.15s;
        }
        .delay-300 {
          animation-delay: 0.3s;
        }
      `}</style>
    </div>
  );
}

export default Loader;