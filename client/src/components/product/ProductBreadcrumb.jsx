import { ChevronRight, Heart, Share2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const ProductBreadcrumb = ({ categoryName, productName }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div className="bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Breadcrumb */}
        <div className="flex items-center text-sm text-slate-500 space-x-2">
          <Link to="/" className="hover:text-slate-700">
            Trang chủ
          </Link>
          <ChevronRight className="w-4 h-4" />
          <span>{categoryName}</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-slate-900 font-medium">{productName}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            className={`p-3 rounded-full transition-all duration-300 ${
              isWishlisted
                ? "bg-red-50 text-red-500"
                : "bg-slate-100 text-slate-400 hover:bg-red-50 hover:text-red-500"
            }`}
          >
            <Heart
              className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`}
            />
          </button>
          <button className="p-3 rounded-full bg-slate-100 text-slate-400 hover:bg-slate-200 transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductBreadcrumb;
