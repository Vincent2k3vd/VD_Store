import { ShoppingCart, Heart, Menu, X } from "lucide-react";
import UserActions from "./UserActions";

const RightActions = ({
  cartCount,
  isMenuOpen,
  setIsMenuOpen,
  user,
  loading,
}) => {
  return (
    <div className="flex items-center space-x-4">
      {/* Wishlist */}
      <button className="hidden md:flex flex-col items-center text-gray-600 hover:text-blue-600 transition-colors">
        <Heart size={24} />
      </button>

      {/* Cart */}
      <button className="flex flex-col items-center text-gray-600 hover:text-blue-600 transition-colors relative">
        <div className="relative">
          <ShoppingCart size={24} />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </div>
      </button>

      {/* User Actions */}
      <UserActions user={user} loading={loading} />

      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="lg:hidden p-2"
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </div>
  );
};

export default RightActions;
