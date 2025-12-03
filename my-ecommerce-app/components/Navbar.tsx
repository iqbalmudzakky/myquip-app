import Link from "next/link";
import { cookies } from "next/headers";
import ButtonLogout from "./ButtonLogout";

export default async function Navbar() {
  const cookieStore = await cookies();
  const isSignedIn = cookieStore.get("Authorization")?.value;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="shrink-0">
            <Link href="/" className="text-2xl font-bold text-quip-blue">
              My Quip
            </Link>
          </div>
          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8">
            <Link
              href="/product"
              className="text-gray-700 hover:text-quip-blue transition-colors font-medium"
            >
              Shop
            </Link>
            <Link
              href="/product"
              className="text-gray-700 hover:text-quip-blue transition-colors font-medium"
            >
              Electric Toothbrushes
            </Link>
            <Link
              href="/learn"
              className="text-gray-700 hover:text-quip-blue transition-colors font-medium"
            >
              How It Works
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-quip-blue transition-colors font-medium"
            >
              About Us
            </Link>
          </div>
          {/* Right Icons */}
          <div className="flex items-center space-x-6">
            {/* Search Icon */}
            <button className="text-gray-700 hover:text-quip-blue transition-colors">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
            {/* Account Icon */}
            {isSignedIn ? (
              <ButtonLogout />
            ) : (
              <Link
                href="/login"
                className="text-red-700 hover:text-red-900 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </Link>
            )}
            {/* Wishlist Icon */}
            <Link
              href="/static/cart.html?tab=wishlist"
              className="text-gray-700 hover:text-quip-blue transition-colors relative"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </Link>
            {/* Cart Icon */}
            <Link
              href="/static/cart.html"
              className="text-gray-700 hover:text-quip-blue transition-colors relative"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              <span className="absolute -top-2 -right-2 bg-quip-blue text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
