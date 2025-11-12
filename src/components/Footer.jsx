import { useState } from "react";
import { Link } from "react-router-dom";

function Footer() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email");
      return;
    }

    setSubmitted(true);
    // In a real app, this would send the email to a backend
    setTimeout(() => {
      setEmail("");
      setSubmitted(false);
      alert("Thank you for subscribing!");
    }, 1000);
  };

  return (
    <footer
      className="bg-matcha-cream text-charcoal-brew py-8 px-6 mt-auto"
      role="contentinfo"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Contact Us Section */}
        <div>
          <h2 className="font-bold text-lg mb-4">Contact Us</h2>
          <address className="not-italic">
            <p className="mb-2">
              Email:{" "}
              <a href="mailto:contact@mdb.com" className="hover:underline">
                contact@mdb.com
              </a>
            </p>
            <p>
              Phone:{" "}
              <a href="tel:+15551234567" className="hover:underline">
                +1 (555) 123-4567
              </a>
            </p>
          </address>
          {/* Social Media Icons */}
          <div className="mt-4 flex gap-4" aria-label="Social media links">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-charcoal-brew hover:text-opacity-80 transition focus:outline-none focus:ring-2 focus:ring-charcoal-brew rounded"
              aria-label="Visit our Facebook page"
            >
              <svg
                className="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-charcoal-brew hover:text-opacity-80 transition focus:outline-none focus:ring-2 focus:ring-charcoal-brew rounded"
              aria-label="Visit our Instagram page"
            >
              <svg
                className="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.266.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-charcoal-brew hover:text-opacity-80 transition focus:outline-none focus:ring-2 focus:ring-charcoal-brew rounded"
              aria-label="Visit our X (Twitter) page"
            >
              <svg
                className="w-6 h-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Policy Section */}
        <div>
          <h2 className="font-bold text-lg mb-4">Policy</h2>
          <nav aria-label="Policy links">
            <p className="mb-2">
              <Link to="/privacy" className="hover:underline">
                Privacy Policy
              </Link>
            </p>
            <p>
              <Link to="/terms" className="hover:underline">
                Terms of Service
              </Link>
            </p>
          </nav>
        </div>

        {/* Subscribe Section */}
        <div>
          <h2 className="font-bold text-lg mb-4">Subscribe</h2>
          <form
            onSubmit={handleSubscribe}
            className="space-y-2"
            aria-label="Newsletter subscription"
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                placeholder="Enter your email"
                aria-label="Email address for newsletter"
                aria-invalid={error ? "true" : "false"}
                aria-describedby={error ? "email-error" : undefined}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                  error
                    ? "border-red-500 focus:ring-red-500"
                    : "border-charcoal-brew focus:ring-charcoal-brew bg-white"
                }`}
              />
              {error && (
                <p
                  id="email-error"
                  className="text-red-600 text-sm"
                  role="alert"
                >
                  {error}
                </p>
              )}
              {submitted && !error && (
                <p className="text-green-700 text-sm" role="alert">
                  Thank you for subscribing!
                </p>
              )}
            </div>
            <button
              type="submit"
              className="w-full px-6 py-2 bg-charcoal-brew text-matcha-cream rounded-lg hover:bg-opacity-90 transition font-semibold"
            >
              {submitted ? "Subscribed!" : "Subscribe"}
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
