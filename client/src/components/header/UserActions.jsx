import {
  LogIn,
  User as UserIcon,
  ChevronDown,
  Settings,
  ShoppingBag,
  LogOut,
  Loader2,
} from "lucide-react";
import { Button } from "../ui/button/Button";
import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import useAuth from "../../hooks/useAuth";

const UserActions = ({ user, loading, onLogout }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    if (onLogout) onLogout();
    navigate("/");
    toast.success("Đăng xuất thành công!");
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (loading) {
    return (
      <Button
        type="button"
        variant="primary"
        fullWidth
        disabled
        className="relative"
      >
        <Loader2 size={16} className="animate-spin mr-2" />
        Loading...
      </Button>
    );
  }

  if (!user) {
    return (
      <Link to="/auth/signin">
        <Button
          type="button"
          size="small"
          variant="primary"
          fullWidth
          leftIcon={<LogIn size={18} />}
          className="hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
        >
          Sign In
        </Button>
      </Link>
    );
  }

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className={`
          flex items-center space-x-3 px-4 py-2 rounded-lg 
          transition-all duration-200 ease-in-out
          ${
            isDropdownOpen
              ? "bg-blue-50 text-blue-700 shadow-sm"
              : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"
          }
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20
          group
        `}
      >
        <div className="relative">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-medium">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-8 h-8 rounded-full"
                />
              ) : (
                <span className="text-white text-sm font-medium">
                  {user.username?.charAt(0).toUpperCase() || "U"}
                </span>
              )}
            </span>
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
        </div>

        <div className="flex flex-col items-start min-w-0">
          <span className="text-sm font-medium truncate max-w-32">
            {user.username}
          </span>
        </div>

        <ChevronDown
          size={16}
          className={`
            transition-transform duration-200 flex-shrink-0
            ${isDropdownOpen ? "rotate-180" : ""}
          `}
        />
      </button>

      {isDropdownOpen && (
        <div
          ref={dropdownRef}
          className={`
            absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl
            border border-gray-100 py-2 z-50
            transform transition-all duration-200 ease-out
            ${isDropdownOpen ? "opacity-100 scale-100" : "opacity-0 scale-95"}
          `}
        >
          <div className="px-4 py-3 border-b border-gray-100">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-medium">
                  {user.username?.charAt(0).toUpperCase() || "U"}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-gray-900">
                  {user.username}
                </span>
                <span className="text-xs text-gray-500">
                  {user.email || "member@company.com"}
                </span>
              </div>
            </div>
          </div>

          <div className="py-2">
            <Link to="/profile">
              <button
                className="flex items-center w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-150 group"
                onClick={() => setIsDropdownOpen(false)}
              >
                <Settings
                  size={18}
                  className="text-gray-500 group-hover:text-blue-600 mr-3"
                />
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-900 group-hover:text-blue-600">
                    Profile Settings
                  </span>
                  <span className="text-xs text-gray-500">
                    Manage your account
                  </span>
                </div>
              </button>
            </Link>

            <Link to="/orders">
              <button
                className="flex items-center w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-150 group"
                onClick={() => setIsDropdownOpen(false)}
              >
                <ShoppingBag
                  size={18}
                  className="text-gray-500 group-hover:text-green-600 mr-3"
                />
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-900 group-hover:text-green-600">
                    My Orders
                  </span>
                  <span className="text-xs text-gray-500">
                    Track your purchases
                  </span>
                </div>
              </button>
            </Link>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-100 my-2"></div>

          {/* Logout */}
          <button
            className="flex items-center w-full px-4 py-3 text-left hover:bg-red-50 transition-colors duration-150 group"
            onClick={() => {
              setIsDropdownOpen(false);
              handleLogout();
            }}
          >
            <LogOut
              size={18}
              className="text-gray-500 group-hover:text-red-600 mr-3"
            />
            <div className="flex flex-col">
              <span className="text-sm font-medium text-gray-900 group-hover:text-red-600">
                Sign Out
              </span>
              <span className="text-xs text-gray-500">
                Logout from your account
              </span>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};

export default UserActions;
