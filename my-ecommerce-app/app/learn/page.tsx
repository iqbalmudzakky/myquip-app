import Link from "next/link";

export default function LearnPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-linier-to-br from-blue-50 to-teal-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              How My Quip Works
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the science and simplicity behind our electric
              toothbrushes
            </p>
          </div>
        </div>
      </section>

      {/* Product Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Makes Our Products Special
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              At My Quip, we believe that a healthy smile starts with the right
              tools
            </p>
          </div>

          {/* Feature 1 - Sonic Technology */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="order-2 lg:order-1">
              <div className="inline-block px-4 py-2 bg-blue-100 rounded-full mb-4">
                <span className="text-quip-blue font-semibold text-sm">
                  SONIC TECHNOLOGY
                </span>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Superior Cleaning Power
              </h3>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                Our electric toothbrushes use advanced sonic vibration
                technology, delivering up to 30,000 brush strokes per minute.
                This provides 15x more plaque removal between teeth compared to
                manual brushing.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-quip-teal mr-3 mt-1 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-gray-700">
                    Gentle on gums, tough on plaque
                  </span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-quip-teal mr-3 mt-1 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-gray-700">
                    Clinically proven to improve gum health
                  </span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-quip-teal mr-3 mt-1 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-gray-700">
                    Whitens teeth in just 1 week
                  </span>
                </li>
              </ul>
            </div>
            <div className="order-1 lg:order-2 relative h-96 bg-linier-to-br from-blue-100 to-teal-100 rounded-2xl flex items-center justify-center">
              <div className="text-center p-8">
                <div className="inline-block p-6 bg-white rounded-full shadow-2xl">
                  <svg
                    className="w-20 h-20 text-quip-blue"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <p className="text-4xl font-bold text-gray-900 mt-6">30,000</p>
                <p className="text-gray-600 text-lg">Strokes per minute</p>
              </div>
            </div>
          </div>

          {/* Feature 2 - Smart Timer */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="relative h-96 bg-linier-to-br from-teal-100 to-purple-100 rounded-2xl flex items-center justify-center">
              <div className="text-center p-8">
                <div className="inline-block p-6 bg-white rounded-full shadow-2xl">
                  <svg
                    className="w-20 h-20 text-quip-teal"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <p className="text-4xl font-bold text-gray-900 mt-6">
                  2 Minutes
                </p>
                <p className="text-gray-600 text-lg">Perfect brushing time</p>
              </div>
            </div>
            <div>
              <div className="inline-block px-4 py-2 bg-teal-100 rounded-full mb-4">
                <span className="text-quip-teal font-semibold text-sm">
                  SMART TIMER
                </span>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Perfect Timing, Every Time
              </h3>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                Our built-in 2-minute timer with 30-second interval pulses
                ensures you brush for the dentist-recommended time. The gentle
                vibration alerts you to move to the next quadrant of your mouth.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-quip-blue mr-3 mt-1 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-gray-700">
                    Automatic 2-minute timer
                  </span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-quip-blue mr-3 mt-1 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-gray-700">
                    30-second quadrant pulses
                  </span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-quip-blue mr-3 mt-1 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-gray-700">
                    Auto shut-off after brushing
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Feature 3 - Long Battery */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-block px-4 py-2 bg-purple-100 rounded-full mb-4">
                <span className="text-purple-600 font-semibold text-sm">
                  LONG BATTERY LIFE
                </span>
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Months of Power
              </h3>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                We are committed to sustainability and convenience. Our
                toothbrushes feature extended battery life with easy AAA
                replacement - no charging cables needed.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-quip-teal mr-3 mt-1 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-gray-700">
                    Up to 3 months battery life
                  </span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-quip-teal mr-3 mt-1 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-gray-700">
                    Easy AAA battery replacement
                  </span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-quip-teal mr-3 mt-1 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-gray-700">
                    No charging cables required
                  </span>
                </li>
              </ul>
            </div>
            <div className="order-1 lg:order-2 relative h-96 bg-linier-to-br from-purple-100 to-pink-100 rounded-2xl flex items-center justify-center">
              <div className="text-center p-8">
                <div className="inline-block p-6 bg-white rounded-full shadow-2xl">
                  <svg
                    className="w-20 h-20 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <p className="text-4xl font-bold text-gray-900 mt-6">
                  3 Months
                </p>
                <p className="text-gray-600 text-lg">Battery life</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Use Section */}
      <section className="py-20 bg-quip-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How to Use Your My Quip
            </h2>
            <p className="text-xl text-gray-600">
              Simple steps for a perfect clean
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-block w-16 h-16 bg-quip-blue text-white rounded-full items-center justify-center text-2xl font-bold mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Wet & Apply
              </h3>
              <p className="text-gray-600">
                Wet the brush head and apply toothpaste
              </p>
            </div>
            <div className="text-center">
              <div className="inline-block w-16 h-16 bg-quip-teal text-white rounded-full items-center justify-center text-2xl font-bold mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Turn On
              </h3>
              <p className="text-gray-600">
                Press the button to start brushing
              </p>
            </div>
            <div className="text-center">
              <div className="inline-block w-16 h-16 bg-purple-600 text-white rounded-full items-center justify-center text-2xl font-bold mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Brush
              </h3>
              <p className="text-gray-600">
                Guide gently around your teeth for 2 minutes
              </p>
            </div>
            <div className="text-center">
              <div className="inline-block w-16 h-16 bg-pink-600 text-white rounded-full items-center justify-center text-2xl font-bold mb-4">
                4
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Rinse
              </h3>
              <p className="text-gray-600">Rinse your mouth and brush head</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Transform Your Oral Care?
          </h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Join thousands of happy customers who have made the switch to My
            Quip. Experience the difference that quality makes.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/product"
              className="inline-block bg-quip-blue text-white font-semibold px-8 py-4 rounded-lg hover:bg-blue-800 transition-all transform hover:scale-105"
            >
              Shop Now
            </Link>
            <Link
              href="/about"
              className="inline-block bg-white text-quip-blue font-semibold px-8 py-4 rounded-lg border-2 border-quip-blue hover:bg-quip-blue hover:text-white transition-all"
            >
              About Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
