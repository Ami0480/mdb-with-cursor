function PrivacyPolicy() {
  return (
    <div className="container mx-auto px-6 py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8 text-charcoal-brew">
        Privacy Policy
      </h1>

      <div className="prose prose-lg max-w-none text-gray-700">
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-charcoal-brew">
            Introduction
          </h2>
          <p className="mb-4">
            At MDB Movie Database, we respect your privacy and are committed to
            protecting your personal data. This privacy policy explains how we
            collect, use, and safeguard your information when you use our
            website.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-charcoal-brew">
            Information We Collect
          </h2>
          <p className="mb-4">We may collect the following types of information:</p>
          <ul className="list-disc pl-6 mb-4 space-y-3">
            <li>
              <strong>Personal Information:</strong> Name, email address, and
              contact details when you subscribe to our newsletter or contact
              us.
            </li>
            <li>
              <strong>Usage Data:</strong> Information about how you interact
              with our website, including pages visited and search queries.
            </li>
            <li>
              <strong>Cookies:</strong> We use cookies to enhance your
              browsing experience and analyze website traffic.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-charcoal-brew">
            How We Use Your Information
          </h2>
          <p className="mb-4">We use the collected information for the following purposes:</p>
          <ul className="list-disc pl-6 mb-4 space-y-3">
            <li>To provide and maintain our service</li>
            <li>To send you newsletters and updates (with your consent)</li>
            <li>To improve our website and user experience</li>
            <li>To respond to your inquiries and provide customer support</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-charcoal-brew">
            Data Security
          </h2>
          <p className="mb-4">
            We implement appropriate technical and organizational measures to
            protect your personal data against unauthorized access, alteration,
            disclosure, or destruction.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-charcoal-brew">
            Your Rights
          </h2>
          <p className="mb-4">You have the right to:</p>
          <ul className="list-disc pl-6 mb-4 space-y-3">
            <li>Access your personal data</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Opt-out of marketing communications</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-charcoal-brew">
            Contact Us
          </h2>
          <p className="mb-4">
            If you have any questions about this Privacy Policy, please contact
            us at{" "}
            <a
              href="mailto:contact@mdb.com"
              className="text-matcha-cream hover:underline"
            >
              contact@mdb.com
            </a>
            .
          </p>
        </section>

        <section>
          <p className="text-sm text-gray-500 mt-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </section>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
