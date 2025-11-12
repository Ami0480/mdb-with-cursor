import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Subscribe() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter your email");
      return;
    }

    // In a real app, this would send the email to a backend
    navigate("/subscribe/thank-you");
  };

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="max-w-md mx-auto bg-gray-50 p-8 rounded-lg">
        <h1 className="text-3xl font-bold mb-6 text-center text-charcoal-brew">
          Subscribe to Our Newsletter
        </h1>
        <p className="text-center text-gray-600 mb-6">
          Stay updated with the latest movies, reviews, and exclusive content!
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2 text-charcoal-brew">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder="your.email@example.com"
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 ${
                error
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300 focus:ring-matcha-cream"
              }`}
            />
            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-matcha-cream text-charcoal-brew py-3 px-6 rounded-lg font-semibold hover:bg-opacity-90 transition"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
}

export default Subscribe;
