import React, { useState, useEffect } from "react";
import {
  Eye,
  EyeOff,
  Lock,
  CheckCircle,
  X,
  Shield,
  ArrowRight,
} from "lucide-react";
import useAuth from "../../hooks/useAuth";
import handleError from "../../utils/handleEror";
import { toast } from "react-toastify";
import { Link, useSearchParams } from "react-router-dom";
const REACT_DEV = import.meta.env.VITE_REACT_DEV;

const ResetPasswordPage = () => {
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const { reset, resendreset } = useAuth();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [validations, setValidations] = useState({
    minLength: false,
    hasNumber: false,
    hasLowercase: false,
    hasUppercase: false,
    passwordsMatch: false,
    hasSpecialCharacter: false,
  });

  useEffect(() => {
    const { password, confirmPassword } = formData;

    setValidations({
      minLength: password.length >= 8,
      hasNumber: /\d/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasUppercase: /[A-Z]/.test(password),
      passwordsMatch: password === confirmPassword && password.length > 0,
      hasSpecialCharacter: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    });
  }, [formData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const { password, confirmPassword } = formData;

    if (!password) {
      newErrors.password = "Vui lòng nhập mật khẩu";
    } else if (!Object.values(validations).every((v) => v)) {
      newErrors.password = "Mật khẩu chưa đáp ứng đủ yêu cầu";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Vui lòng xác nhận mật khẩu";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Mật khẩu xác nhận không khớp";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const response = await reset({ password: formData.password, token });
      if (REACT_DEV === "dev") {
        console.log(response);
      }

      if (response.success) {
        setIsSuccess(true);
      }
      toast.success(response.message);
    } catch (error) {
      const messError = handleError(error);
      toast.error(messError);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendResetEmail = () => {
    resendreset({ token })
      .then((response) => {
        if (response.success) {
          toast.success("Email đặt lại mật khẩu đã được gửi");
        } else {
          toast.error(response.message);
        }
      })
      .catch((error) => {
        const messError = handleError(error);
        toast.error(messError);
      });
  };

  const ValidationItem = ({ isValid, text }) => (
    <div
      className={`flex items-center space-x-2 text-sm transition-colors duration-200 ${
        isValid ? "text-green-600" : "text-gray-500"
      }`}
    >
      {isValid ? (
        <CheckCircle className="h-4 w-4 text-green-500" />
      ) : (
        <div className="h-4 w-4 rounded-full border-2 border-gray-300" />
      )}
      <span>{text}</span>
    </div>
  );

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
            {/* Success Header */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-8 py-6 text-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 transform animate-bounce">
                <CheckCircle className="h-12 w-12 text-green-500" />
              </div>
              <h1 className="text-2xl font-bold text-white mb-2">
                Thành Công!
              </h1>
              <p className="text-green-50 text-sm">Mật khẩu đã được đặt lại</p>
            </div>

            <div className="px-8 py-8 text-center">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">
                Mật khẩu đã được cập nhật
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Mật khẩu mới của bạn đã được đặt thành công. Giờ bạn có thể đăng
                nhập với mật khẩu mới.
              </p>

              <button
                onClick={() => console.log("Navigate to login")}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105"
              >
                <div className="flex items-center justify-center">
                  Đến trang đăng nhập
                  <ArrowRight className="ml-2 h-5 w-5" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className=" bg-gradient-to-br from-purple-50 via-white to-indigo-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header Section */}
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center mb-4">
            <Shield className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Đặt Lại Mật Khẩu
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Tạo mật khẩu mới mạnh mẽ và bảo mật cho tài khoản của bạn
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white py-8 px-6 shadow-lg rounded-xl border border-gray-100">
          <div className="space-y-6">
            {/* New Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Mật khẩu mới
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`block w-full pl-10 pr-10 py-3 border rounded-lg focus:outline-none focus:ring-2 transition duration-200 text-gray-900 placeholder-gray-500 ${
                    errors.password
                      ? "border-red-300 focus:ring-red-500"
                      : "border-gray-300 focus:ring-purple-500 focus:border-transparent"
                  }`}
                  placeholder="Nhập mật khẩu mới"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600 transition duration-200" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600 transition duration-200" />
                  )}
                </button>
              </div>
              {errors.password && (
                <div className="mt-2 flex items-center text-sm text-red-600">
                  <X className="h-4 w-4 mr-1" />
                  {errors.password}
                </div>
              )}
            </div>

            {/* Password Requirements */}
            {formData.password && (
              <div className="bg-gray-50 rounded-lg p-2 space-y-2">
                <h4 className="text-sm font-medium text-gray-700 mb-3">
                  Yêu cầu mật khẩu:
                </h4>
                <ValidationItem
                  isValid={validations.minLength}
                  text="Ít nhất 8 ký tự"
                />
                <ValidationItem
                  isValid={validations.hasNumber}
                  text="Ít nhất 1 số"
                />
                <ValidationItem
                  isValid={validations.hasLowercase}
                  text="Ít nhất 1 ký tự thường (a-z)"
                />
                <ValidationItem
                  isValid={validations.hasUppercase}
                  text="Ít nhất 1 ký tự hoa (A-Z)"
                />
                <ValidationItem
                  isValid={validations.hasSpecialCharacter}
                  text="Ít nhất 1 ký tự đặc biệt (e.g., !@#$%^&*)"
                />
              </div>
            )}

            {/* Confirm Password Field */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Xác nhận mật khẩu
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className={`block w-full pl-10 pr-10 py-3 border rounded-lg focus:outline-none focus:ring-2 transition duration-200 text-gray-900 placeholder-gray-500 ${
                    errors.confirmPassword
                      ? "border-red-300 focus:ring-red-500"
                      : "border-gray-300 focus:ring-purple-500 focus:border-transparent"
                  }`}
                  placeholder="Nhập lại mật khẩu mới"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600 transition duration-200" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600 transition duration-200" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <div className="mt-2 flex items-center text-sm text-red-600">
                  <X className="h-4 w-4 mr-1" />
                  {errors.confirmPassword}
                </div>
              )}

              {/* Password Match Indicator */}
              {formData.confirmPassword && (
                <div className="mt-2">
                  <ValidationItem
                    isValid={validations.passwordsMatch}
                    text="Mật khẩu khớp"
                  />
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={
                isLoading || !Object.values(validations).every((v) => v)
              }
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Đang cập nhật...
                </div>
              ) : (
                <div className="flex items-center">
                  <Shield className="h-4 w-4 mr-2" />
                  Đặt lại mật khẩu
                </div>
              )}
            </button>

            <button
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
              onClick={handleSendResetEmail}
            >
              <div className="flex items-center">
                <Shield className="h-4 w-4 mr-2" />
                Gửi email đặt lại mật khẩu
              </div>
            </button>

            <div className="mt-6">
              <p className="text-sm text-gray-600">
                Quay lại{" "}
                <Link
                  to="/auth/signin"
                  className="font-medium text-purple-600 hover:text-purple-500"
                >
                  trang đăng nhập
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
