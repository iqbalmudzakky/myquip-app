export default function CartPage() {
  return (
    <>
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="shrink-0">
              <a
                href="index.html"
                className="text-2xl font-bold text-quip-blue"
              >
                My Quip
              </a>
            </div>
            <div className="hidden md:flex space-x-8">
              <a
                href="collections.html"
                className="text-gray-600 hover:text-quip-blue px-3 py-2 text-sm font-medium"
              >
                Shop
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-quip-blue px-3 py-2 text-sm font-medium"
              >
                Refills
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-quip-blue px-3 py-2 text-sm font-medium"
              >
                Learn
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-quip-blue px-3 py-2 text-sm font-medium"
              >
                About
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-600 hover:text-quip-blue">
                <i className="fas fa-search text-lg" />
              </button>
              <a
                href="login.html"
                className="text-gray-600 hover:text-quip-blue"
              >
                <i className="fas fa-user text-lg" />
              </a>
              <button
                id="wishlistBtn"
                className="text-gray-600 hover:text-quip-blue relative"
              >
                <i className="fas fa-heart text-lg" />
                <span
                  id="wishlistCount"
                  className="absolute -top-2 -right-2 bg-quip-teal text-white text-xs rounded-full w-5 h-5 items-center justify-center text-center leading-5 hidden"
                >
                  0
                </span>
              </button>
              <a
                href="cart.html"
                className="text-gray-900 hover:text-quip-blue relative"
              >
                <i className="fas fa-shopping-cart text-lg" />
                <span
                  id="cartCount"
                  className="absolute -top-2 -right-2 bg-quip-teal text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                >
                  0
                </span>
              </a>
            </div>
          </div>
        </div>
      </nav>
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-300">
            <nav className="flex space-x-8">
              <button
                id="cartTab"
                className="tab-button border-b-2 border-quip-blue text-quip-blue px-1 py-4 font-semibold text-lg"
              >
                <i className="fas fa-shopping-cart mr-2" />
                Shopping Cart (<span id="cartTabCount">0</span>)
              </button>
              <button
                id="wishlistTab"
                className="tab-button border-b-2 border-transparent text-gray-600 hover:text-gray-900 px-1 py-4 font-semibold text-lg"
              >
                <i className="fas fa-heart mr-2" />
                Wishlist (<span id="wishlistTabCount">0</span>)
              </button>
            </nav>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart/Wishlist Items */}
          <div className="lg:col-span-2">
            {/* Cart Content */}
            <div id="cartContent">
              <div id="cartItems" className="space-y-4">
                {/* Cart items will be loaded here */}
              </div>
              {/* Empty Cart State */}
              <div
                id="emptyCart"
                className="bg-white rounded-lg p-12 text-center hidden"
              >
                <i className="fas fa-shopping-cart text-6xl text-gray-300 mb-4" />
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  Your cart is empty
                </h3>
                <p className="text-gray-600 mb-6">
                  Add some products to get started!
                </p>
                <a
                  href="collections.html"
                  className="inline-block bg-quip-blue text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Shop Now
                </a>
              </div>
            </div>
            {/* Wishlist Content */}
            <div id="wishlistContent" className="hidden">
              <div id="wishlistItems" className="space-y-4">
                {/* Wishlist items will be loaded here */}
              </div>
              {/* Empty Wishlist State */}
              <div
                id="emptyWishlist"
                className="bg-white rounded-lg p-12 text-center hidden"
              >
                <i className="fas fa-heart text-6xl text-gray-300 mb-4" />
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  Your wishlist is empty
                </h3>
                <p className="text-gray-600 mb-6">
                  Save your favorite products for later!
                </p>
                <a
                  href="collections.html"
                  className="inline-block bg-quip-blue text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Browse Products
                </a>
              </div>
            </div>
          </div>
          {/* Order Summary (only shown for cart) */}
          <div className="lg:col-span-1">
            <div
              id="orderSummary"
              className="bg-white rounded-lg p-6 sticky top-24"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Order Summary
              </h2>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span id="subtotal" className="font-semibold">
                    $0.00
                  </span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span id="shipping" className="font-semibold">
                    FREE
                  </span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Tax (estimated)</span>
                  <span id="tax" className="font-semibold">
                    $0.00
                  </span>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between text-xl font-bold text-gray-900">
                  <span>Total</span>
                  <span id="total">$0.00</span>
                </div>
              </div>
              <button
                id="checkoutBtn"
                className="w-full bg-quip-blue text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors mb-4"
              >
                Proceed to Checkout
              </button>
              <a
                href="collections.html"
                className="block text-center text-quip-blue hover:underline"
              >
                Continue Shopping
              </a>
              {/* Free Shipping Notice */}
              <div className="mt-6 p-4 bg-quip-gray rounded-lg">
                <div className="flex items-start">
                  <i className="fas fa-shipping-fast text-quip-teal text-xl mr-3 mt-1" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Free Shipping
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      On orders over $35
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/* Wishlist Summary (shown for wishlist) */}
            <div
              id="wishlistSummary"
              className="bg-white rounded-lg p-6 sticky top-24 hidden"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Wishlist
              </h2>
              <p className="text-gray-600 mb-6">
                Save items you love and add them to your cart when ready.
              </p>
              <a
                href="collections.html"
                className="block w-full text-center bg-quip-blue text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Continue Shopping
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">My Quip</h3>
              <p className="text-gray-400 text-sm">
                Simple, affordable oral care designed to make good habits easy.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="collections.html" className="hover:text-white">
                    Electric Toothbrushes
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Refills
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Accessories
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Warranty
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Reviews
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Sustainability
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>© 2024 My Quip. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
