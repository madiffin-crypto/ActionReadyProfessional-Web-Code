import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="max-w-4xl mx-auto">
        <Link
          href="/"
          className="inline-block mb-8 text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
        >
          ← Back to Home
        </Link>
        <h1 className="text-4xl font-bold mb-6">About Us</h1>
        <div className="space-y-4">
          <p className="text-lg">
            Action Ready Professional is a cutting-edge platform designed for modern fractional employment architecture.
          </p>
          <p>
            We specialize in connecting talented professionals with organizations that need flexible, 
            on-demand expertise without the commitment of full-time employment.
          </p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">Our Mission</h2>
          <p>
            To revolutionize the way professionals and companies collaborate, making expertise 
            accessible and employment more flexible.
          </p>
          <h2 className="text-2xl font-semibold mt-8 mb-4">What We Offer</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Fractional employment opportunities for experienced professionals</li>
            <li>Access to top-tier talent for organizations</li>
            <li>Flexible engagement models</li>
            <li>Modern collaboration tools and infrastructure</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
