import axiosInstance from "../utils/axiosInstance";

export const getAddressByUserId= async () => {
  const response = await axiosInstance.get(`/address`);
  return response.data;
};