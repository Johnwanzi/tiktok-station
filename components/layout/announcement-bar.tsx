export function AnnouncementBar() {
  return (
    <div className="bg-gray-900 text-white text-sm py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-4 md:gap-8 text-xs md:text-sm">
        <span>Free US Shipping</span>
        <span className="hidden sm:inline text-gray-500">|</span>
        <span className="hidden sm:inline">30-Day Returns</span>
        <span className="hidden sm:inline text-gray-500">|</span>
        <span className="hidden sm:inline">USB-C Cable Included</span>
      </div>
    </div>
  );
}
