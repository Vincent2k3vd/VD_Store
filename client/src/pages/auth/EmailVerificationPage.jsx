import React, { useState, useEffect } from "react";
import { CheckCircle, Mail, RefreshCw, ArrowLeft, XCircle } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import handleError from "../../utils/handleEror";
const REACT_DEV = import.meta.env.VITE_REACT_DEV;

const EmailVerificationPage = () => {
  const [status, setStatus] = useState("loading");
  const [isResending, setIsResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();
  const { verify, resendverify } = useAuth();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const response = await verify({ token });
        if (REACT_DEV === "dev") {
          console.log(response);
        }
        if (response.success) {
          setStatus("success");
          setMessage(response.message);
        } else {
          setStatus("error");
          setMessage(response.error);
        }
      } catch (error) {
        setStatus("error");
        setMessage(error);
      }
    };
    verifyEmail();
  }, [token]);

  const handleResendEmail = async () => {
    setIsResending(true);
    try {
      await resendverify({ token });
      setResendSuccess(true);
    } catch (err) {
      console.error(err);
      const errr = handleError(err);
      console.log(errr);
    } finally {
      setIsResending(false);
    }
  };

  const handleGoToLogin = () => {
    navigate("/auth/signin");
  };

  return (
    <div className="bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="text-center">
            {status === "success" && (
              <>
                <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-3 text-center">
                  <CheckCircle className="h-16 w-16 text-white mx-auto animate-bounce" />
                  <h1 className="text-2xl font-bold text-white mt-4 mb-2">
                    Xác Thực Thành Công!
                  </h1>
                  <p className="text-emerald-50 text-sm">
                    Email của bạn đã được xác thực
                  </p>
                </div>
              </>
            )}
            {status === "error" && (
              <>
                <div className="bg-gradient-to-r from-orange-600 to-orange-800 px-4 py-3 text-center">
                  <XCircle className="h-16 w-16 text-red-200 mx-auto animate-pulse" />
                  <h1 className="text-2xl font-bold text-white mt-4 mb-2">
                    Xác thực thất bại!
                  </h1>
                  <p className="text-emerald-50 text-sm">{message}</p>
                </div>
              </>
            )}
            {status === "loading" && (
              <RefreshCw className="h-12 w-12 text-white mx-auto animate-spin" />
            )}
          </div>

          {/* Content */}
          <div className="px-8 py-8">
            {status === "success" && (
              <>
                <div className="text-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-3">
                    Chào mừng bạn đến với hệ thống!
                  </h2>
                  <p className="text-gray-600">{message}</p>
                </div>

                <button
                  onClick={handleGoToLogin}
                  className="group w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg"
                >
                  <div className="flex items-center justify-center">
                    <ArrowLeft className="h-5 w-5 mr-2 group-hover:-translate-x-1 transition-transform duration-200" />
                    Về trang đăng nhập
                  </div>
                </button>
              </>
            )}

            {status === "error" && (
              <>
                {resendSuccess && (
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
                    <div className="flex items-center justify-center">
                      <Mail className="h-5 w-5 text-shadow-amber-600 mr-2" />
                      <span className="text-blue-700 font-medium">
                        Email xác thực đã được gửi lại
                      </span>
                    </div>
                  </div>
                )}
                <button
                  onClick={handleResendEmail}
                  disabled={isResending}
                  className="w-full border-2 border-gray-200 hover:border-emerald-300 text-gray-700 font-medium py-4 px-6 rounded-xl transition-all duration-200 hover:bg-emerald-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isResending ? (
                    <div className="flex items-center justify-center">
                      <RefreshCw className="h-5 w-5 mr-2 animate-spin" />
                      Đang gửi lại...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <Mail className="h-5 w-5 mr-2" />
                      Gửi lại email xác thực
                    </div>
                  )}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailVerificationPage;
