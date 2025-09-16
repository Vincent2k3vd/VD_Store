import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  Shield,
  Truck,
} from "lucide-react";
import Logo from "../../assets/images/Logo.png";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content - Horizontal Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Company Info & Contact */}
        <div className="flex flex-col lg:flex-row items-center justify-between mb-8">
          <div className="flex flex-col lg:flex-row items-center space-y-4 lg:space-y-0 lg:space-x-8 mb-6 lg:mb-0">
            <div className="text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 lg:gap-1">
                <img src={Logo} alt="Logo" className="w-15 rounded-xl" />
                <h3 className="text-2xl font-bold text-blue-400">VD_Store</h3>
              </div>
              <p className="text-gray-300 text-sm max-w-md">
                Chuyên cung cấp các sản phẩm công nghệ chính hãng với giá tốt
                nhất
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 lg:gap-6">
              <div className="flex items-center space-x-2">
                <Phone size={16} className="text-blue-400" />
                <span className="text-sm text-gray-300">1900 1234</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={16} className="text-blue-400" />
                <span className="text-sm text-gray-300">
                  support@VD_Store.vn
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={16} className="text-blue-400" />
                <span className="text-sm text-gray-300">
                  123 Nguyễn Văn Cừ, Q.1, HCM
                </span>
              </div>
            </div>
          </div>

          {/* Social Media & Newsletter */}
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-300">Theo dõi:</span>
              <div className="flex space-x-3">
                {[
                  { Icon: Facebook, href: "#", color: "hover:text-blue-500" },
                  { Icon: Instagram, href: "#", color: "hover:text-pink-500" },
                  { Icon: Twitter, href: "#", color: "hover:text-blue-400" },
                  { Icon: Youtube, href: "#", color: "hover:text-red-500" },
                ].map(({ Icon, href, color }, index) => (
                  <a
                    key={index}
                    href={href}
                    className={`text-gray-400 ${color} transition-colors duration-200`}
                  >
                    {Icon && <Icon size={18} />}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="email"
                placeholder="Email nhận tin khuyến mãi"
                className="px-3 py-2 text-sm bg-gray-800 border border-gray-700 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent w-48"
              />
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-r-md transition-colors duration-200">
                Đăng ký
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Links - Horizontal */}
        <div className="border-t border-gray-800 pt-6 mb-6">
          <div className="flex flex-wrap justify-center lg:justify-between items-center gap-6 lg:gap-8">
            {/* Product Categories */}
            <div className="flex flex-wrap justify-center gap-4 lg:gap-6">
              <span className="text-sm font-semibold text-blue-400 mr-2">
                Sản phẩm:
              </span>
              {[
                "Điện thoại",
                "Laptop",
                "Tablet",
                "Đồng hồ thông minh",
                "Tai nghe",
                "Gaming gear",
              ].map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-sm text-gray-300 hover:text-blue-400 transition-colors duration-200"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Support Links */}
            <div className="flex flex-wrap justify-center gap-4 lg:gap-6">
              <span className="text-sm font-semibold text-green-400 mr-2">
                Hỗ trợ:
              </span>
              {[
                "Bảo hành",
                "Đổi trả",
                "Thanh toán",
                "Vận chuyển",
                "Hỗ trợ",
              ].map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-sm text-gray-300 hover:text-green-400 transition-colors duration-200"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Features - Horizontal */}
        <div className="border-t border-gray-800 pt-6 mb-6">
          <div className="flex flex-wrap justify-center lg:justify-between items-center gap-6 lg:gap-8">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-full">
                <Truck size={16} />
              </div>
              <div>
                <span className="font-semibold text-sm text-white">
                  Miễn phí vận chuyển
                </span>
                <span className="text-xs text-gray-400 ml-2">từ 500k</span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="bg-green-600 p-2 rounded-full">
                <Shield size={16} />
              </div>
              <div>
                <span className="font-semibold text-sm text-white">
                  Bảo hành chính hãng
                </span>
                <span className="text-xs text-gray-400 ml-2">
                  100% chính hãng
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="bg-purple-600 p-2 rounded-full">
                <CreditCard size={16} />
              </div>
              <div>
                <span className="font-semibold text-sm text-white">
                  Thanh toán đa dạng
                </span>
                <span className="text-xs text-gray-400 ml-2">
                  Visa, ATM, COD
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-gray-800 border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
            <div className="text-sm text-gray-400">
              © 2024 VD_Store. Tất cả quyền được bảo lưu.
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
              <a
                href="#"
                className="hover:text-white transition-colors duration-200"
              >
                Điều khoản sử dụng
              </a>
              <span className="text-gray-600">|</span>
              <a
                href="#"
                className="hover:text-white transition-colors duration-200"
              >
                Chính sách bảo mật
              </a>
              <span className="text-gray-600">|</span>
              <a
                href="#"
                className="hover:text-white transition-colors duration-200"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
