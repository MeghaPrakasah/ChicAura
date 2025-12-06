import { FiFacebook, FiTwitter, FiInstagram, FiYoutube } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 pt-16 pb-8 text-gray-700 dark:text-gray-300 transition-colors duration-500">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Column 1 */}
        <div>
          <h4 className="font-bold text-sm mb-4 uppercase tracking-wider">Online Shopping</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-[#660033] dark:hover:text-[#660033] transition">Men</a></li>
            <li><a href="#" className="hover:text-[#660033] dark:hover:text-[#660033] transition">Women</a></li>
            <li><a href="#" className="hover:text-[#660033] dark:hover:text-[#660033] transition">Kids</a></li>
            <li><a href="#" className="hover:text-[#660033] dark:hover:text-[#660033] transition">Home & Living</a></li>
            <li><a href="#" className="hover:text-[#660033] dark:hover:text-[#660033] transition">Beauty</a></li>
            <li><a href="#" className="hover:text-[#660033] dark:hover:text-[#660033] transition">Gift Cards</a></li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h4 className="font-bold text-sm mb-4 uppercase tracking-wider">Customer Policies</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-[#660033] dark:hover:text-[#660033] transition">Contact Us</a></li>
            <li><a href="#" className="hover:text-[#660033] dark:hover:text-[#660033] transition">FAQ</a></li>
            <li><a href="#" className="hover:text-[#660033] dark:hover:text-[#660033] transition">T&C</a></li>
            <li><a href="#" className="hover:text-[#660033] dark:hover:text-[#660033] transition">Terms Of Use</a></li>
            <li><a href="#" className="hover:text-[#660033] dark:hover:text-[#660033] transition">Track Orders</a></li>
            <li><a href="#" className="hover:text-[#660033] dark:hover:text-[#660033] transition">Shipping</a></li>
            <li><a href="#" className="hover:text-[#660033] dark:hover:text-[#660033] transition">Cancellation</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h4 className="font-bold text-sm mb-4 uppercase tracking-wider">Experience App On Mobile</h4>
          <div className="flex gap-4">
            <img src="https://constant.myntassets.com/web/assets/img/80cc455a-92d2-4b5c-a038-7da0d92af33f1539674178924-google_play.png" alt="Google Play" className="h-10 cursor-pointer" />
            <img src="https://constant.myntassets.com/web/assets/img/bc5e11ad-0250-420a-ac71-115a57ca35d51539674178941-apple_store.png" alt="App Store" className="h-10 cursor-pointer" />
          </div>
          <h4 className="font-bold text-sm mt-6 mb-4 uppercase tracking-wider">Keep In Touch</h4>
          <div className="flex gap-4 text-xl">
            <FiFacebook className="cursor-pointer hover:text-[#660033] transition" />
            <FiTwitter className="cursor-pointer hover:text-[#660033] transition" />
            <FiYoutube className="cursor-pointer hover:text-[#660033] transition" />
            <FiInstagram className="cursor-pointer hover:text-[#660033] transition" />
          </div>
        </div>

        {/* Column 4 */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src="https://constant.myntassets.com/web/assets/img/6c3306ca-1efa-4a27-8769-3b69d16948741574602902451-original.png" alt="Original" className="w-12" />
            <p className="text-sm"><span className="font-bold">100% ORIGINAL</span> guarantee for all products at myntra.com</p>
          </div>
          <div className="flex items-center gap-2">
            <img src="https://constant.myntassets.com/web/assets/img/ef05d6ec-950a-4d01-bbfa-e8e5af80ffe31574602902427-30days.png" alt="Return" className="w-12" />
            <p className="text-sm"><span className="font-bold">Return within 14days</span> of receiving your order</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8 border-t border-gray-200 dark:border-gray-700 pt-6">
        <p className="text-xs text-center">&copy; 2025 www.myntra.com. All rights reserved.</p>
      </div>
    </footer>
  );
}
