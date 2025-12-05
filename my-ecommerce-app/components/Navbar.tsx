import Link from "next/link";
import { cookies } from "next/headers";
import ButtonLogout from "./ButtonLogout";
import ButtonToCart from "./NavbarComponent/ButtonToCart";
import { WishlistType } from "@/types";

export default async function Navbar() {
  const cookieStore = await cookies();
  const isSignedIn = cookieStore.get("Authorization")?.value ? true : false;

  // fetch user wishlist data if signed in
  let products: WishlistType[] = [];
  if (isSignedIn) {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/wishlist`,
      {
        headers: { Cookie: cookieStore.toString() },
      }
    );
    const data = await res.json();
    products = data || [];
  }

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
            {/* <Link
              href="/cart"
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
            </Link> */}
            {/* Cart Icon */}
            <ButtonToCart isSignedIn={isSignedIn} products={products} />
          </div>
        </div>
      </div>
    </nav>
  );
}
