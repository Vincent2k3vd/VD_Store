import { useState } from "react";
import { Star } from "lucide-react";

const ProductTabs = ({ product }) => {
  const [activeTab, setActiveTab] = useState("overview");
  const [reviews, setReviews] = useState(product.reviews || []);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;

  const handleSubmitReview = (e) => {
    e.preventDefault();

    if (!rating || !comment.trim()) {
      alert("Vui lòng nhập đầy đủ thông tin đánh giá.");
      return;
    }

    const newReview = {
      review_id: Date.now(),
      rating,
      comment,
      created_at: new Date().toISOString(),
      user: {
        user_id: 999,
        username: "Khách hàng mới",
        avatar: "https://i.pravatar.cc/100?u=new",
      },
    };

    setReviews([newReview, ...reviews]);
    setRating(0);
    setComment("");
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Tabs Header */}
      <div className="flex space-x-6 border-b border-slate-200 mb-8">
        {[
          { key: "overview", label: "Tổng quan" },
          { key: "specs", label: "Thông số kỹ thuật" },
          { key: "reviews", label: `Đánh giá (${reviews.length})` },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`pb-4 text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tabs Content */}
      {activeTab === "overview" && (
        <div className="prose prose-slate max-w-none">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">
            Mô tả sản phẩm
          </h3>
          <p className="text-slate-700 leading-relaxed">
            {product.description}
          </p>
        </div>
      )}

      {activeTab === "specs" && (
        <div>
          <h3 className="text-2xl font-bold text-slate-900 mb-6">
            Thông số kỹ thuật
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {product.productSpecifications.map((spec) => (
              <div
                key={spec.spec_id}
                className="bg-slate-50 rounded-xl p-4 border border-slate-100"
              >
                <div className="text-sm text-slate-500">{spec.key}</div>
                <div className="font-medium text-slate-900">{spec.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "reviews" && (
        <div className="space-y-8">
          {/* Tổng quan rating */}
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold text-slate-900">
              Đánh giá từ khách hàng
            </h3>
            <div className="flex items-center space-x-2">
              <div className="text-3xl font-bold text-amber-500">
                {avgRating.toFixed(1)}
              </div>
              <div className="text-slate-500">/ 5</div>
            </div>
          </div>

          {/* Form đánh giá */}
          <form
            onSubmit={handleSubmitReview}
            className="bg-slate-50 rounded-2xl p-6 border border-slate-200"
          >
            <h4 className="text-lg font-semibold text-slate-900 mb-4">
              Viết đánh giá của bạn
            </h4>
            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  onClick={() => setRating(i + 1)}
                  className={`w-6 h-6 cursor-pointer ${
                    i < rating
                      ? "text-amber-400 fill-current"
                      : "text-slate-300"
                  }`}
                />
              ))}
            </div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Chia sẻ cảm nhận của bạn..."
              className="w-full p-3 border rounded-xl mb-4 focus:ring-2 focus:ring-blue-500"
              rows={3}
            />
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
            >
              Gửi đánh giá
            </button>
          </form>

          {/* Danh sách reviews */}
          <div className="space-y-6">
            {reviews.length === 0 && (
              <p className="text-slate-500">Chưa có đánh giá nào.</p>
            )}

            {reviews.map((review) => (
              <div
                key={review.review_id}
                className="bg-slate-50 rounded-2xl p-6"
              >
                <div className="flex items-start space-x-4">
                  <img
                    src={review.user.avatar}
                    alt={review.user.username}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-slate-900">
                        {review.user.username}
                      </h4>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? "text-amber-400 fill-current"
                                : "text-slate-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      {review.comment}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductTabs;
