import { User, ShoppingBag, Heart, Settings, MapPin } from "lucide-react";

const ProfileMenu = ({ activeTab, setActiveTab }) => {
  const menus = [
    { key: "overview", label: "Tổng quan", icon: User },
    { key: "address", label: "Địa chỉ", icon: MapPin },
    { key: "orders", label: "Đơn hàng", icon: ShoppingBag },
    { key: "wishlist", label: "Yêu thích", icon: Heart },
    { key: "settings", label: "Cài đặt", icon: Settings },
  ];

  return (
    <div className="bg-white rounded-2xl p-2 py-4 shadow-sm">
      {menus.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.key;
        return (
          <button
            key={item.key}
            onClick={() => setActiveTab(item.key)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors
              ${
                isActive
                  ? "bg-blue-500 text-white hover:bg-blue-600"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
          >
            <Icon size={20} className={isActive ? "" : "text-gray-400"} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default ProfileMenu;
