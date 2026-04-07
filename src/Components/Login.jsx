import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png"

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (validUser) {
      setMessage("Login successful!");
      setIsSuccess(true);
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));
    } else {
      setMessage("Invalid email or password!");
      setIsSuccess(false);
    }

    setShowPopup(true);

    setEmail("");
    setPassword("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 relative">
      
      {/* ✅ Center Popup Modal */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 w-80 text-center animate-scaleIn">
            
            {/* Icon */}
            <div
              className={`text-4xl mb-3 ${
                isSuccess ? "text-green-500" : "text-red-500"
              }`}
            >
              {isSuccess ? "✔" : "✖"}
            </div>

            {/* Message */}
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
              {message}
            </h3>

            {/* Button */}
            <button
              onClick={() => setShowPopup(false)}
              className={`mt-5 px-5 py-2 rounded-lg cursor-pointer text-white font-medium ${
                isSuccess
                  ? "bg-green-500 hover:bg-green-600"
                  : "bg-red-500 hover:bg-red-600"
              }`}
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* Form */}
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-8">
        <h2 className="text-2xl font-bold flex justify-center items-center gap-0 text-gray-800 dark:text-white text-center mb-6">
          Login to <span className="w-25"><img src={logo} alt="" /></span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl cursor-pointer bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition"
          >
            Login
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-gray-500 dark:text-gray-400">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-indigo-400 cursor-pointer hover:text-indigo-300 font-medium"
          >
            SignUp
          </Link>
        </p>
      </div>
    </div>
  );
}