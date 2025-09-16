import React, { useState } from "react";
import {
  Mail,
  ArrowLeft,
  Send,
  CheckCircle,
  AlertCircle,
  Key,
} from "lucide-react";
import useAuth from "../../hooks/useAuth";
import { toast } from "react-toastify";
import handleError from "../../utils/handleEror";
const REACT_DEV = import.meta.env.VITE_REACT_DEV;
import { Link } from "react-router-dom";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [error, setError] = useState("");
  const [isValidEmail, setIsValidEmail] = useState(true);

  const { forgot } = useAuth();

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setError("");

    if (value && !validateEmail(value)) {
      setIsValidEmail(false);
    } else {
      setIsValidEmail(true);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      setError("Vui lòng nhập email");
      return;
    }

    if (!validateEmail(email)) {
      setError("Định dạng email không hợp lệ");
      setIsValidEmail(false);
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await forgot({ email });

      if (REACT_DEV === "dev") {
        console.log(response);
      }

      toast.success(response.message);
      setIsEmailSent(true);
    } catch (error) {
      setError(error);
      const messError = handleError(error);
      toast.error(messError);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToLogin = () => {
    console.log("Navigate back to login");
  };

  const handleResendEmail = async () => {
    setIsLoading(true);
    try {
      const response = await forgot({ email });

      if (REACT_DEV === "dev") {
        console.log(response);
      }

      toast.success(response.data?.message);
      setIsEmailSent(true);
    } catch (error) {
      setError(error);
      const messError = handleError(error);
      toast.error(messError);
    } finally {
      setIsLoading(false);
    }
  };

  if (isEmailSent) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 px-8 py-6 text-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 transform animate-pulse">
                <Mail className="h-12 w-12 text-blue-500" />
              </div>
              <h1 className="text-2xl font-bold text-white mb-2">
                Email Đã Được Gửi!
              </h1>
              <p className="text-blue-50 text-sm">Kiểm tra hộp thư của bạn</p>
            </div>

            <div className="px-8 py-8">
              <div className="text-center mb-6">
                <p className="text-gray-600 leading-relaxed mb-4">
                  Chúng tôi đã gửi liên kết đặt lại mật khẩu đến email:
                </p>
                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <p className="font-semibold text-gray-800">{email}</p>
                </div>
                <p className="text-sm text-gray-500">
                  Nếu không thấy email, hãy kiểm tra thư mục spam hoặc thư rác.
                </p>
              </div>

              <div className="space-y-4">
                <button
                  onClick={handleResendEmail}
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Đang gửi lại...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <Send className="h-5 w-5 mr-2" />
                      Gửi lại email
                    </div>
                  )}
                </button>

                <button
                  onClick={handleBackToLogin}
                  className="w-full border-2 border-gray-200 hover:border-blue-300 text-gray-700 font-medium py-4 px-6 rounded-xl transition-all duration-200 hover:bg-blue-50"
                >
                  <div className="flex items-center justify-center">
                    <ArrowLeft className="h-5 w-5 mr-2" />
                    Quay lại đăng nhập
                  </div>
                </button>
              </div>

              <div className="mt-6 text-center">
                <p className="text-xs text-gray-500">
                  Liên kết sẽ hết hạn sau 15 phút
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className=" bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header Section */}
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mb-4">
            <Key className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Quên Mật Khẩu?
          </h2>
          <p className="text-gray-600 leading-relaxed">
            Đừng lo lắng! Nhập email của bạn và chúng tôi sẽ gửi liên kết để đặt
            lại mật khẩu.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white py-8 px-6 shadow-lg rounded-xl border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Input */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Địa chỉ Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={handleEmailChange}
                  required
                  placeholder="Nhập email của bạn"
                  className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:outline-none focus:ring-2 transition duration-200 text-gray-900 placeholder-gray-500 ${
                    error || !isValidEmail
                      ? "border-red-300 focus:ring-red-500 focus:border-transparent"
                      : "border-gray-300 focus:ring-blue-500 focus:border-transparent"
                  }`}
                />
                {email && isValidEmail && (
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  </div>
                )}
              </div>

              {/* Error message */}
              {error && (
                <div className="mt-2 flex items-center text-sm text-red-600">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  {error}
                </div>
              )}

              {/* Email format hint */}
              {email && !isValidEmail && !error && (
                <div className="mt-2 flex items-center text-sm text-red-600">
                  <AlertCircle className="h-4 w-4 mr-1" />
                  Định dạng email không hợp lệ
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || !email || !isValidEmail}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Đang gửi...
                </div>
              ) : (
                <div className="flex items-center">
                  <Send className="h-4 w-4 mr-2 group-hover:translate-x-1 transition-transform duration-200" />
                  Gửi liên kết đặt lại
                </div>
              )}
            </button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">hoặc</span>
              </div>
            </div>

            {/* Back to Login */}
            <button
              type="button"
              onClick={handleBackToLogin}
              className="w-full flex justify-center items-center py-3 px-4 border-2 border-gray-200 text-sm font-medium rounded-lg text-gray-700 hover:bg-gray-50 hover:border-blue-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Quay lại đăng nhập
            </button>
          </form>
        </div>

        {/* Help Section */}
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Vẫn gặp vấn đề?{" "}
            <Link
              to={"/contact"}
              className="font-medium text-blue-600 hover:text-blue-500 transition duration-200"
            >
              Liên hệ hỗ trợ
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
