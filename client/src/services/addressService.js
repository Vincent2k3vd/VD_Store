import axiosInstance from "../utils/axiosInstance";

export const updateAddress = async (addressId, data) => {
  const response = await axiosInstance.put(`/address/${addressId}`, { data });
  return response.data;
};

export const createAddress = async (data) => {
  const response = await axiosInstance.post(`/address/`, { data });
  return response.data;
};

export const getAddressByUserId = async () => {
  const response = await axiosInstance.get(`/address/userId`);
  return response.data;
};

export const deleteAddressByUserId = async (addressId) => {
  const response = await axiosInstance.delete(`/address/${addressId}`);
  return response.data;
};

export const patchAddressDefault = async (addressId) => {
  const response = await axiosInstance.patch(`/address/${addressId}/default`);
  return response.data;
};

