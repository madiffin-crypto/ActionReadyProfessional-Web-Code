import Link from "next/link";

export default function Contact() {
  return (
    <div className="min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="inline-block mb-8 text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
        >
          ← Back to Home
        </Link>
        <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
        <div className="space-y-6">
          <p className="text-lg">
            Get in touch with us to learn more about our fractional employment solutions.
          </p>
          <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg space-y-4">
            <h2 className="text-2xl font-semibold">Get Started</h2>
            <div className="space-y-2">
              <p><strong>Email:</strong> hello@actionreadypro.com</p>
              <p><strong>Phone:</strong> +1 (555) 123-4567</p>
              <p><strong>Office Hours:</strong> Monday - Friday, 9 AM - 5 PM PST</p>
            </div>
          </div>
          <div className="mt-8">
            <h2 className="text-2xl font-semibold mb-4">Connect With Us</h2>
            <p>
              Follow us on social media to stay updated with the latest news and opportunities.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
