export default function ButtonAddWishlist() {
  return (
    <button
      id="addToWishlistBtn"
      className="w-full border-2 border-gray-300 text-gray-900 py-4 rounded-lg font-semibold hover:border-quip-blue hover:text-quip-blue transition-colors mb-8"
    >
      <i className="far fa-heart mr-2" />
      Add to Wishlist
    </button>
  );
}
