import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us - ActionReady Professional',
  description: 'Learn about our mission to transform fractional employment architecture and connect skilled professionals with organizations.',
}

export default function About() {
  return (
    <main className="min-h-screen bg-white">
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-primary-100/20 pt-14">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-4xl">
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              About ActionReady Professional
            </h1>
            <p className="mt-6 text-xl leading-8 text-gray-700">
              We&apos;re revolutionizing how organizations access top-tier talent through our innovative fractional employment architecture.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-4xl">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Our Mission
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            At ActionReady Professional, we believe that the future of work is flexible, efficient, and mutually beneficial. 
            Our platform bridges the gap between organizations seeking specialized expertise and professionals desiring 
            meaningful, flexible work arrangements.
          </p>
          
          <h2 className="mt-16 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            What We Do
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-8 text-gray-600">
            <p>
              We provide a comprehensive fractional employment architecture that enables organizations to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Access pre-vetted, highly skilled professionals</li>
              <li>Scale teams up or down based on project needs</li>
              <li>Reduce overhead costs while maintaining quality</li>
              <li>Ensure compliance and security across all engagements</li>
            </ul>
          </div>

          <h2 className="mt-16 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Our Values
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Flexibility</h3>
              <p className="mt-2 text-gray-600">
                We adapt to your needs, not the other way around.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Quality</h3>
              <p className="mt-2 text-gray-600">
                Every professional in our network is thoroughly vetted.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Transparency</h3>
              <p className="mt-2 text-gray-600">
                Clear pricing, clear processes, clear communication.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Innovation</h3>
              <p className="mt-2 text-gray-600">
                Continuously improving to serve you better.
              </p>
            </div>
          </div>

          <div className="mt-16">
            <Link
              href="/contact"
              className="rounded-md bg-primary-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
