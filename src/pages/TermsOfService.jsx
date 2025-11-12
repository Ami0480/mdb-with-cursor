function TermsOfService() {
  return (
    <div className="container mx-auto px-6 py-12 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8 text-charcoal-brew">
        Terms of Service
      </h1>

      <div className="prose prose-lg max-w-none text-gray-700">
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-charcoal-brew">
            Acceptance of Terms
          </h2>
          <p className="mb-4">
            By accessing and using MDB Movie Database, you accept and agree to
            be bound by the terms and provision of this agreement. If you do
            not agree to these terms, please do not use our service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-charcoal-brew">
            Use License
          </h2>
          <p className="mb-4">
            Permission is granted to temporarily access the materials on MDB
            Movie Database for personal, non-commercial transitory viewing
            only. This is the grant of a license, not a transfer of title, and
            under this license you may not:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-3">
            <li>Modify or copy the materials</li>
            <li>Use the materials for any commercial purpose</li>
            <li>Attempt to reverse engineer any software contained on the website</li>
            <li>Remove any copyright or other proprietary notations</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-charcoal-brew">
            User Accounts
          </h2>
          <p className="mb-4">
            When you create an account with us, you must provide information
            that is accurate, complete, and current at all times. You are
            responsible for safeguarding the password and for all activities
            that occur under your account.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-charcoal-brew">
            Content
          </h2>
          <p className="mb-4">
            Our service allows you to access movie information, reviews, and
            related content. The content is provided for informational purposes
            only. We do not guarantee the accuracy, completeness, or usefulness
            of any information on the service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-charcoal-brew">
            Prohibited Uses
          </h2>
          <p className="mb-4">You may not use our service:</p>
          <ul className="list-disc pl-6 mb-4 space-y-3">
            <li>In any way that violates any applicable law or regulation</li>
            <li>To transmit any malicious code or viruses</li>
            <li>To collect or track personal information of others</li>
            <li>To spam, phish, or engage in any fraudulent activity</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-charcoal-brew">
            Disclaimer
          </h2>
          <p className="mb-4">
            The materials on MDB Movie Database are provided on an 'as is'
            basis. We make no warranties, expressed or implied, and hereby
            disclaim and negate all other warranties including, without
            limitation, implied warranties or conditions of merchantability,
            fitness for a particular purpose, or non-infringement of intellectual
            property or other violation of rights.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-charcoal-brew">
            Limitation of Liability
          </h2>
          <p className="mb-4">
            In no event shall MDB Movie Database or its suppliers be liable for
            any damages (including, without limitation, damages for loss of data
            or profit, or due to business interruption) arising out of the use or
            inability to use the materials on our website.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-charcoal-brew">
            Changes to Terms
          </h2>
          <p className="mb-4">
            We reserve the right to modify these terms at any time. We will
            notify users of any changes by posting the new Terms of Service on
            this page.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 text-charcoal-brew">
            Contact Information
          </h2>
          <p className="mb-4">
            If you have any questions about these Terms of Service, please
            contact us at{" "}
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

export default TermsOfService;
