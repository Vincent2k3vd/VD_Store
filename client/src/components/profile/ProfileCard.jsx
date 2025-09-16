import React from "react";
import { Camera } from "lucide-react";

const ProfileCard = ({ isLoading = false, user, handleUpdateAvatar }) => {
  const defaultData = {
    username: "Guest User",
    email: "guest@example.com",
    avatar: "",
    vipStatus: "VIP Member",
    joinDate: "Chưa xác định",
    isOnline: false,
  };

  const displayUser = user || defaultData;

  const renderAvatar = () => {
    if (displayUser.avatar) {
      return (
        <img
          src={displayUser.avatar}
          alt={`Avatar of ${displayUser.username}`}
          className="w-full h-full object-cover"
        />
      );
    }
    return (
      <div className="w-full h-full flex items-center justify-center text-white font-bold text-2xl">
        {displayUser.username.charAt(0).toUpperCase()}
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="bg-gray-200 rounded-2xl p-6 text-center min-h-[255px] animate-pulse">
        {/* Skeleton */}
        <div className="w-24 h-24 rounded-full bg-gray-300 mx-auto mb-4"></div>
        <div className="h-7 bg-gray-300 rounded mx-auto mb-2 w-32"></div>
        <div className="h-4 bg-gray-300 rounded mx-auto mb-4 w-48"></div>
        <div className="flex items-center justify-center gap-2">
          <div className="h-4 bg-gray-300 rounded w-20"></div>
          <div className="h-3 bg-gray-300 rounded w-1"></div>
          <div className="h-4 bg-gray-300 rounded w-24"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-200 rounded-2xl p-6 text-center min-h-[255px] hover:bg-gray-100 transition-colors">
      <div className="relative inline-block mb-4">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 via-orange-400 to-red-400 flex items-center justify-center overflow-hidden shadow-lg">
          {renderAvatar()}
        </div>

        <button
          onClick={handleUpdateAvatar}
          className="absolute bottom-0 right-0 bg-blue-500 rounded-full p-1 shadow-md hover:bg-blue-600 transition"
        >
          <Camera className="text-white w-5 h-5" />
        </button>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-1 hover:text-blue-600 transition-colors cursor-pointer">
        {displayUser.username}
      </h2>

      <p className="text-gray-600 mb-4 text-sm break-all">
        {displayUser.email}
      </p>

      <div className="flex items-center justify-center gap-2 text-sm flex-wrap">
        <div className="flex items-center gap-1 text-yellow-600 bg-yellow-50 px-2 py-1 rounded-lg">
          <span className="text-yellow-500">👑</span>
          <span className="font-medium">{defaultData.vipStatus}</span>
        </div>
        <span className="text-gray-400">•</span>
        <span className="text-gray-600">
          {new Date(displayUser.created_at).toLocaleDateString("vi-VN", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
      </div>
    </div>
  );
};

export default ProfileCard;
