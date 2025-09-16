import React, { useEffect, useState } from "react";
import ProfileCard from "../../components/profile/ProfileCard";
import ProfileMenu from "../../components/profile/ProfileMenu";
import OverviewTab from "../../components/profile/OverviewTab";
import OrdersTab from "../../components/profile/OrdersTab";
import WishlistTab from "../../components/profile/WishlistTab";
import SettingsTab from "../../components/profile/SettingsTab";
import AddressTab from "../../components/profile/AddressTab";
import { getProfile } from "../../services/userService";
import { useDispatch, useSelector } from "react-redux";
import { setCredentials } from "../../stores/authSlice";

const ProfilePage = () => {
  const [isLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const token = sessionStorage.getItem("accessToken");

  const fetchProfile = async () => {
    try {
      const res = await getProfile(token);
      dispatch(setCredentials(res.data));
    } catch (err) {
      console.error("Lỗi fetch profile:", err);
    }
  };

  useEffect(() => {
    fetchProfile;
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewTab isLoading={isLoading} />;
      case "orders":
        return <OrdersTab />;
      case "address":
        return <AddressTab />;
      case "wishlist":
        return <WishlistTab />;
      case "settings":
        return <SettingsTab />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-6">
          <ProfileCard isLoading={isLoading} user={user} />
          <ProfileMenu activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        {/* Right Column */}
        <div className="lg:col-span-3 overflow-y-scroll max-h-[510px]">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
