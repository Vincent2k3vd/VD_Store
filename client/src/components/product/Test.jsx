import { ShoppingCart } from "lucide-react";
import { useState } from "react";
import {
  Star,
  Users,
  Minus,
  Plus,
  Package,
  ArrowRight,
  Shield,
  Truck,
  RefreshCw,
  CreditCard,
  Gift,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useSelector } from "react-redux";

const ProductInfo = ({ product }) => {
  const [selectedOptions, setSelectedOptions] = useState({});
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const user = useSelector((state) => state.auth.accessToken);
  const navigate = useNavigate();
  const formatPrice = (price) => parseInt(price).toLocaleString("vi-VN") + "đ";
  const getFinalPrice = () => {
    if (selectedVariant) {
      return parseFloat(selectedVariant.price);
    }
    return parseFloat(product.price);
  };

  const features = [
    {
      icon: Shield,
      text: "Bảo hành chính hãng 12 tháng",
      color: "text-green-600",
      border: "border-green-600",
    },
    {
      icon: Truck,
      text: "Miễn phí vận chuyển toàn quốc",
      color: "text-blue-600",
      border: "border-blue-600",
    },
    {
      icon: RefreshCw,
      text: "Đổi trả trong 7 ngày",
      color: "text-purple-600",
      border: "border-purple-600",
    },
    {
      icon: CreditCard,
      text: "Trả góp 0% lãi suất",
      color: "text-orange-600",
      border: "border-orange-600",
    },
  ];

  useEffect(() => {
    if (!product.variants) return;

    const optionKeys = Object.keys(product.groupedOptions);

    if (Object.keys(selectedOptions).length !== optionKeys.length) {
      setSelectedVariant(null);
      return;
    }

    const matched = product.variants.find((variant) => {
      if (!variant.values) return false;

      return Object.entries(selectedOptions).every(([optionName, valueId]) =>
        variant.values.some(
          (v) => v.value_id === valueId && v.option.option_name === optionName
        )
      );
    });
    setSelectedVariant(matched || null);
  }, [selectedOptions, product.variants, product.groupedOptions]);

  const handleAddToCart = async () => {
    if (!selectedVariant) {
      alert("Vui lòng chọn đầy đủ các tùy chọn sản phẩm!");
      return;
    }
    if (!user) {
      alert("Vui lòng đăng nhập!");
      return;
    }
    setIsAddingToCart(true);

    const cartItem = {
      product_id: product.product_id,
      price: getFinalPrice(),
      quantity,
      sku: selectedVariant.sku,
    };

    console.log(cartItem);

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingIndex = cart.findIndex(
      (item) =>
        item.product_id === cartItem.product_id &&
        JSON.stringify(item.options) === JSON.stringify(cartItem.options)
    );

    if (existingIndex >= 0) {
      // Cộng dồn số lượng
      cart[existingIndex].quantity += cartItem.quantity;
    } else {
      cart.push(cartItem);
    }

    // Lưu lại giỏ hàng
    localStorage.setItem("cart", JSON.stringify(cart));

    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsAddingToCart(false);
    alert("Đã thêm sản phẩm vào giỏ hàng!");
  };

  const handleBuyNow = () => {
    const orderItem = {
      product_id: product.product_id,
      name: product.product_name,
      price: getFinalPrice(),
      quantity,
      options: selectedOptions,
      thumbnail: product.productImages[0]?.image_url,
    };

    localStorage.setItem("checkoutItem", JSON.stringify(orderItem));

    // Chuyển hướng sang trang checkout
    navigate("/checkout");
  };

  return (
    <div className="">
      <div className="sticky top-8 space-y-3">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex items-center justify-between"></div>

          <h1 className="text-3xl font-bold text-slate-900 leading-tight">
            {product.product_name}
          </h1>

          {/* Rating */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.round(product.avgRating)
                        ? "text-amber-400 fill-current"
                        : "text-slate-300"
                    }`}
                  />
                ))}
              </div>
              <span className="font-semibold text-slate-900">
                {product.avgRating}
              </span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-slate-500">
              <Users className="w-4 h-4" />
              <span>{product.reviews.length} đánh giá</span>
            </div>
          </div>
        </div>

        {/* Price */}
        {product.saleoff && product.saleoff > 0 ? (
          <div className="mb-4">
            <div className="flex items-baseline space-x-3 text-red-600">
              <span className="text-3xl font-bold ">
                Giá: {formatPrice(getFinalPrice())}
              </span>
              <span className="text-lg text-blue-600 line-through">
                Giá: {formatPrice(product.price)}
              </span>
            </div>
          </div>
        ) : (
          <div className="mb-4">
            <span className="text-3xl font-bold text-blue-600">
              {formatPrice(product.price)}
            </span>
          </div>
        )}

        {/* Variants */}
        {Object.keys(product.groupedOptions).map((optionName) => (
          <div key={optionName} className="space-y-4">
            <h4 className="text-lg font-semibold text-slate-900">
              {optionName}:
            </h4>
            <div className="grid grid-cols-5 gap-3">
              {product.groupedOptions[optionName].map((val) => (
                <button
                  key={val.value_id}
                  onClick={() =>
                    setSelectedOptions((prev) => ({
                      ...prev,
                      [optionName]: val.value_id,
                    }))
                  }
                  className={`p-2 rounded-xl border-2 text-center transition-all duration-300 ${
                    selectedOptions[optionName] === val.value_id
                      ? "border-blue-500 bg-blue-50 text-blue-700 shadow-md"
                      : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <div className="font-medium">{val.value_name}</div>
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Quantity */}
        <div className="space-y-3">
          <h4 className="text-lg font-semibold text-slate-900">Số lượng:</h4>
          <div className="flex items-center space-x-4">
            <div className="flex items-center border-2 border-slate-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2 hover:bg-slate-100 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className=" font-semibold min-w-[40px] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-2 hover:bg-slate-100 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {Object.keys(product.groupedOptions).length ===
          Object.keys(selectedOptions).length &&
          !selectedVariant && (
            <div className="mt-4 p-4 border rounded-xl bg-red-50 text-red-700 text-center font-medium">
              Hiện tại đã hết sản phẩm theo cấu hình mà bạn đã chọn!!
            </div>
          )}

        {/* Selected Variant Card */}
        {selectedVariant && (
          <div className="mt-4 p-4 border rounded-xl bg-gray-50 shadow-sm">
            <div className="flex items-center space-x-4">
              <img
                src={product.productImages[0]?.image_url}
                alt={product.product_name}
                className="w-20 h-20 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h4 className="font-semibold text-lg">
                  {product.product_name}
                </h4>
                <div className="text-sm text-gray-600 mb-1">
                  {Object.entries(selectedOptions).map(([key, valueId]) => {
                    const val = product.groupedOptions[key].find(
                      (v) => v.value_id === valueId
                    );
                    return (
                      <span key={key}>
                        {key}: {val?.value_name}{" "}
                      </span>
                    );
                  })}
                </div>
                <div className="text-blue-600 font-bold text-xl">
                  {formatPrice(selectedVariant.price)}
                </div>
                <div className="text-gray-500 text-sm">
                  Còn lại: {selectedVariant.stock} sản phẩm
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-4">
            <button
              className="w-full py-4 border-2 border-blue-600 text-blue-600 rounded-2xl font-semibold text-lg hover:bg-blue-50 transition-all duration-300"
              onClick={handleBuyNow}
            >
              <div className="flex items-center justify-center space-x-3">
                <Package className="w-5 h-5" />
                <span>Mua ngay</span>
                <ArrowRight className="w-5 h-5" />
              </div>
            </button>
          </div>
          <div className="space-y-4">
            <button
              onClick={handleAddToCart}
              disabled={isAddingToCart}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <div className="flex items-center justify-center space-x-3">
                {isAddingToCart ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <ShoppingCart className="w-5 h-5" />
                )}
                <span>
                  {isAddingToCart ? "Đang thêm..." : "Thêm vào giỏ hàng"}
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="border-2 border-blue-500 rounded-2xl">
          <div className="w-full rounded-b-xl p-4 text-2xl flex items-center space-x-3 font-bold">
            <Gift className="text-red-600" />
            <span>Khuyến mãi hấp dẫn</span>
          </div>
          <div className="grid grid-cols-1 gap-4 m-5">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className={`flex items-center space-x-3 p-4 rounded-xl border-2 ${feature.border} shadow-sm`}
              >
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
                <span className={`font-medium  ${feature.color}`}>
                  {feature.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;
