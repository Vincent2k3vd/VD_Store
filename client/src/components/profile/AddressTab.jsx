import React, { useEffect, useState } from "react";
import {
  createAddress,
  deleteAddressByUserId,
  getAddressByUserId,
  patchAddressDefault,
  updateAddress,
} from "../../services/addressService";
import { toast } from "react-toastify";
import { Plus, Edit2, Trash2, MapPin, Phone, User, Star } from "lucide-react";

const AddressTab = () => {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [formData, setFormData] = useState({});

  const fetchAddress = async () => {
    try {
      setLoading(true);
      const res = await getAddressByUserId();
      console.log(res.data);
      setAddresses(res.data || []);
    } catch (error) {
      toast.error("Không thể tải danh sách địa chỉ! Vui lòng thử lại sao.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddress();
    if (editingAddress) {
      setFormData(editingAddress);
    } else if (showAddForm) {
      setFormData({});
    }
  }, [editingAddress, showAddForm]);

  const handleDelete = async (addressId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa địa chỉ này?")) {
      try {
        await deleteAddressByUserId(addressId);
        toast.success("Xóa địa chỉ thành công");
        fetchAddress();
      } catch (error) {
        toast.error("Không thể xóa địa chỉ! Vui lòng thử lại sao.");
      }
    }
  };

  const handleCreate = async (data) => {
    try {
      await createAddress({
        full_name: data.full_name,
        phone_number: data.phone_number,
        street: data.street,
        ward: data.ward,
        district: data.district,
        province: data.province,
        postal_code: data.postal_code,
      });
      toast.success("Tạo địa chỉ mới thành công");
      fetchAddress();
      setEditingAddress(null);
    } catch (error) {
      toast.error("Không thể tạo địa chỉ mới! Vui lòng thử lại sao.");
    }
  };

  const handleSetDefault = async (addressId) => {
    try {
      await patchAddressDefault(addressId);
      toast.success("Đã đặt làm địa chỉ mặc định");
      fetchAddress(); // Refresh list
    } catch (error) {
      toast.error("Không thể đặt địa chỉ mặc định! Vui lòng thử lại sao.");
    }
  };

  const handleUpdate = async (addressId, data) => {
    try {
      await updateAddress(addressId, {
        full_name: data.full_name,
        phone_number: data.phone_number,
        street: data.street,
        ward: data.ward,
        district: data.district,
        province: data.province,
        postal_code: data.postal_code,
      });
      toast.success("Cập nhật địa chỉ thành công");
      fetchAddress();
      setEditingAddress(null);
    } catch (error) {
      toast.error("Không thể cập nhật địa chỉ! Vui lòng thử lại sau.");
    }
  };

  const AddressCardSkeleton = () => (
    <div className="border border-gray-200 rounded-xl p-6 animate-pulse">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="h-5 bg-gray-200 rounded w-48 mb-3"></div>
          <div className="h-4 bg-gray-200 rounded w-32 mb-3"></div>
          <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        </div>
        <div className="h-6 bg-gray-200 rounded-full w-16 ml-4"></div>
      </div>
    </div>
  );

  const EmptyState = () => (
    <div className="text-center py-12">
      <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
        <MapPin className="w-12 h-12 text-gray-400" />
      </div>
      <h4 className="text-lg font-semibold text-gray-900 mb-2">
        Chưa có địa chỉ nào
      </h4>
      <p className="text-gray-600 mb-6 max-w-md mx-auto">
        Thêm địa chỉ giao hàng để có thể đặt hàng một cách thuận tiện
      </p>
      <button
        onClick={() => setShowAddForm(true)}
        className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors duration-200"
      >
        <Plus className="w-5 h-5 mr-2" />
        Thêm địa chỉ mới
      </button>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <MapPin className="w-6 h-6 text-blue-600 mr-3" />
            <h3 className="text-xl font-bold text-gray-900">Địa chỉ của bạn</h3>
          </div>
          {addresses.length > 0 && (
            <button
              onClick={() => setShowAddForm(true)}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-sm"
            >
              <Plus className="w-4 h-4 mr-2" />
              Thêm mới
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {loading ? (
          <div className="space-y-4">
            {[...Array(2)].map((_, index) => (
              <AddressCardSkeleton key={index} />
            ))}
          </div>
        ) : addresses.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-4">
            {addresses.map((addr) => (
              <div
                key={addr.address_id}
                className="group border border-gray-200 rounded-xl p-6 hover:border-blue-200 hover:shadow-lg transition-all duration-200 bg-gradient-to-r from-white to-gray-50"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    {/* Contact Info */}
                    <div className="flex items-center mb-3">
                      <User className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="font-semibold text-gray-900 text-lg">
                        {addr.full_name}
                      </span>
                      <div className="w-1 h-1 bg-gray-400 rounded-full mx-3"></div>
                      <Phone className="w-4 h-4 text-gray-400 mr-2" />
                      <span className="text-gray-700 font-medium">
                        {addr.phone_number}
                      </span>
                    </div>

                    {/* Address */}
                    <div className="flex items-start mb-4">
                      <MapPin className="w-4 h-4 text-gray-400 mr-2 mt-1 flex-shrink-0" />
                      <div className="text-gray-700 leading-relaxed">
                        <p className="font-medium">{addr.street}</p>
                        <p className="text-sm text-gray-600 mt-1">
                          {addr.ward}, {addr.district}, {addr.province}
                          {addr.postal_code && ` - ${addr.postal_code}`}
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button
                        onClick={() => setEditingAddress(addr)}
                        className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                      >
                        <Edit2 className="w-3.5 h-3.5 mr-1.5" />
                        Chỉnh sửa
                      </button>

                      {!addr.is_default && (
                        <button
                          onClick={() => handleSetDefault(addr.address_id)}
                          className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-amber-600 hover:text-amber-800 hover:bg-amber-50 rounded-lg transition-colors duration-200"
                        >
                          <Star className="w-3.5 h-3.5 mr-1.5" />
                          Đặt mặc định
                        </button>
                      )}

                      <button
                        onClick={() => handleDelete(addr.address_id)}
                        className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors duration-200"
                      >
                        <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                        Xóa
                      </button>
                    </div>
                  </div>

                  {/* Default Badge */}
                  {addr.is_default && (
                    <div className="flex items-center px-3 py-1.5 bg-gradient-to-r from-blue-100 to-blue-50 text-blue-700 text-xs font-semibold rounded-full border border-blue-200 shadow-sm">
                      <Star className="w-3.5 h-3.5 mr-1.5 fill-current" />
                      Địa chỉ mặc định
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Form Modal would go here */}
      {(showAddForm || editingAddress) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100">
              <h4 className="text-lg font-bold text-gray-900">
                {editingAddress ? "Chỉnh sửa địa chỉ" : "Thêm địa chỉ mới"}
              </h4>
            </div>

            {/* Form */}
            <div className="p-6 space-y-4">
              {[
                { name: "full_name", label: "Họ và tên" },
                { name: "phone_number", label: "Số điện thoại" },
                { name: "street", label: "Đường / Số nhà" },
                { name: "ward", label: "Phường / Xã" },
                { name: "district", label: "Quận / Huyện" },
                { name: "province", label: "Tỉnh / Thành phố" },
                { name: "postal_code", label: "Mã bưu điện" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    value={formData[field.name] || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, [field.name]: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              ))}

              {/* Actions */}
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingAddress(null);
                    setFormData({});
                  }}
                  className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200"
                >
                  Hủy
                </button>
                <button
                  onClick={() => {
                    if (editingAddress) {
                      handleUpdate(editingAddress.address_id, formData);
                    } else {
                      // gọi API tạo mới
                      handleCreate(formData);
                    }
                  }}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Lưu
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddressTab;
