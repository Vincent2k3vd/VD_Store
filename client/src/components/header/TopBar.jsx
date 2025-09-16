import { Phone, Mail } from "lucide-react";

const TopBar = () => {
  return (
    <div className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-2 text-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone size={14} />
              <span>Hotline: 1900 1234</span>
            </div>
            <div className="hidden md:flex items-center space-x-2">
              <Mail size={14} />
              <span>vandu030221@gmail.com</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="hidden sm:inline">
              Miễn phí vận chuyển đơn từ 500k
            </span>
            <a href="#" className="text-blue-400 hover:text-blue-300">
              Tra cứu đơn hàng
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
