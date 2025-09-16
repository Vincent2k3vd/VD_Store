import React, { useState, useEffect } from "react";
import { User, Mail, Phone, Calendar, Edit3, Save, X } from "lucide-react";
import { getProfile, updateProfile } from "../../services/userService";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../stores/authSlice";

const CardInfo = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    dob: "",
  });
  const [originalData, setOriginalData] = useState(null);

  const fetchProfile = async () => {
    try {
      setIsLoading(true);
      const res = await getProfile();
      const { user } = res.data;
      dispatch(setCredentials({ user }));
      setFormData(user || {});
      setOriginalData(user || {});
    } catch (err) {
      toast.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchProfile();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      await updateProfile(formData);
      fetchProfile();
      setIsEditing(false);
      toast.success("Cập nhật thông tin thành công");
    } catch (err) {
      toast.error(err.response?.data?.message || "Cập nhật thất bại");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData(originalData);
    setIsEditing(false);
  };

  // Skeleton
  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm animate-pulse w-full">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-gray-200 rounded"></div>
            <div className="h-6 bg-gray-200 rounded w-40"></div>
          </div>
          <div className="h-8 bg-gray-200 rounded w-20"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-200 rounded"></div>
                <div className="h-4 bg-gray-200 rounded w-20"></div>
              </div>
              <div className="h-12 bg-gray-200 rounded-xl"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow w-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <User className="w-5 h-5 text-blue-500" />
          Thông tin cá nhân
        </h1>

        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm font-medium"
          >
            <Edit3 className="w-4 h-4" />
            Chỉnh sửa
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-1 px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm font-medium disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {isSaving ? "Đang lưu..." : "Lưu"}
            </button>
            <button
              onClick={handleCancel}
              className="flex items-center gap-1 px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm font-medium"
            >
              <X className="w-4 h-4" />
              Hủy
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Username */}
        <div className="space-y-2">
          <label
            htmlFor="username"
            className="flex items-center gap-2 text-sm font-medium text-gray-700"
          >
            <User className="w-4 h-4 text-gray-400" />
            Họ và tên
          </label>
          <input
            id="username"
            name="username"
            type="text"
            value={formData.username || ""}
            onChange={handleInputChange}
            disabled={!isEditing}
            className={`w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
              !isEditing ? "bg-gray-50 text-gray-600" : "bg-white"
            }`}
          />
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="flex items-center gap-2 text-sm font-medium text-gray-700"
          >
            <Mail className="w-4 h-4 text-gray-400" />
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email || ""}
            onChange={handleInputChange}
            disabled
            className="w-full border border-gray-200 rounded-xl p-3 bg-gray-50 text-gray-600"
          />
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <label
            htmlFor="phone"
            className="flex items-center gap-2 text-sm font-medium text-gray-700"
          >
            <Phone className="w-4 h-4 text-gray-400" />
            Số điện thoại
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone || ""}
            onChange={handleInputChange}
            disabled={!isEditing}
            className={`w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
              !isEditing ? "bg-gray-50 text-gray-600" : "bg-white"
            }`}
          />
        </div>

        {/* DOB */}
        <div className="space-y-2">
          <label
            htmlFor="dob"
            className="flex items-center gap-2 text-sm font-medium text-gray-700"
          >
            <Calendar className="w-4 h-4 text-gray-400" />
            Ngày sinh
          </label>
          <input
            id="dob"
            name="dob"
            type="date"
            value={formData.dob || ""}
            onChange={handleInputChange}
            disabled={!isEditing}
            className={`w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
              !isEditing ? "bg-gray-50 text-gray-600" : "bg-white"
            }`}
          />
        </div>
      </div>
    </div>
  );
};

export default CardInfo;
