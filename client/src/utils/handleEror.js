import axios from "axios";

const handleError = (error) => {
  let message = "Đã có lỗi xảy ra. Vui lòng thử lại.";

  if (axios.isAxiosError(error)) {
    if (error.response) {
      message = error.response.data?.error;
    } else if (error.request) {
      message = "Không có phản hồi từ máy chủ. Vui lòng kiểm tra kết nối mạng.";
    } else {
      message = error.message;
    }
  } else {
    console.log(String(error));
    message = error || String(error);
  }

  return message;
};

export default handleError;
