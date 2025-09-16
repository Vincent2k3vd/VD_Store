import React, { useState } from "react";
import { Heart, ShoppingCart, Eye, Star, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({
  product_id,
  saleoff,
  productImages,
  product_name,
  description,
  price,
  rating = 5,
  is_new,
}) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const finalPrice = price - (price * saleoff) / 100;
  const savePrice = (price * saleoff) / 100;
  const mainImage = productImages?.[0]?.image_url;
  const navigate = useNavigate();
  const handleShowDetail = () => {
    navigate(`/product/${product_id}`);
  };
  return (
    <div
      className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500  border border-gray-100 hover:border-gray-200 hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {saleoff != 0 && (
          <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg">
            -{saleoff}
          </div>
        )}

        {is_new && (
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md flex items-center gap-1">
            <Zap size={12} />
            NEW
          </div>
        )}
      </div>

      <button
        onClick={() => setIsWishlisted(!isWishlisted)}
        className="absolute top-3 right-3 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm hover:bg-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
      >
        <Heart
          size={18}
          className={`transition-colors duration-300 ${
            isWishlisted
              ? "text-red-500 fill-red-500"
              : "text-gray-600 hover:text-red-500"
          }`}
        />
      </button>

      <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 aspect-[4/3]">
        <img
          src={mainImage}
          alt={product_name}
          className="ml-7 w-[150px] h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div
          className={`absolute inset-0 bg-black/40 flex items-center justify-center gap-3 transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <button
            className="w-12 h-12 bg-white hover:bg-blue-500 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-xl"
            onClick={handleShowDetail}
          >
            <Eye size={20} />
          </button>
          <button className="w-12 h-12 bg-white hover:bg-green-500 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-xl">
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>

      <div className="p-5">
        {/* Product Name */}
        <h3 className=" text-xm h-14 font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
          {product_name}
        </h3>

        {/* Price Section */}
        <div className="flex items-center mb-2">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-md font-bold text-nowrap text-red-500">
                {parseInt(finalPrice).toLocaleString("vi-VN")} ₫
              </span>
              {saleoff !== 0 && (
                <span className="text-sm text-nowrap text-gray-500 line-through">
                  {parseInt(price).toLocaleString("vi-VN")} ₫
                </span>
              )}
            </div>
            {savePrice !== 0 && (
              <span className="text-xs text-nowrap text-green-600 font-medium">
                Tiết kiệm: {savePrice.toLocaleString("vi-VN")} ₫
              </span>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
          {description}
        </p>

        {/* Additional Info */}
        <div className="mt-4 pt-4 border-t border-black">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star className="w-5 text-yellow-500 " />
              </div>
              <span className="text-sm font-semibold text-gray-700">
                {rating}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-400 rounded-full "></div>
              <span>Còn hàng</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
