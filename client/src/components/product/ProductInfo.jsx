import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Package,
  ArrowRight,
  Shield,
  Truck,
  RefreshCw,
  CreditCard,
  CheckCircle,
  X,
} from "lucide-react";
import { useProductOptions } from "../../hooks/useProductOptions";
import VariantSelector from "./VariantSelector";
import FeatureCard from "./FeatureCard";
import { createCart } from "../../services/cartService";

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

const ProductInfo = ({ product }) => {
  const { selectedOptions, setSelectedOptions, selectedVariant } =
    useProductOptions(product);
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const user = useSelector((state) => state.auth.accessToken);
  const navigate = useNavigate();
  const formatPrice = (price) => parseInt(price).toLocaleString("vi-VN") + "đ";
  const getDalePrice =
    product.currentPrice - (product.currentPrice * product.saleoff) / 100;
  const getFinalPrice = () => {
    if (selectedVariant) {
      return parseFloat(selectedVariant.price);
    }
    return parseFloat(product.price);
  };
  useEffect(() => {
    setQuantity(1);
  }, [selectedOptions, selectedVariant]);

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
      sku: selectedVariant.sku,
    };

    console.log(cartItem);

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Lưu lại giỏ hàng
    localStorage.setItem("cart", JSON.stringify(cart));

    try {
      const res = await createCart(cartItem);
      console.log(res);
      alert("Đã thêm sản phẩm vào giỏ hàng!");
    } catch (error) {
      console.error(error);
    }
    setIsAddingToCart(false);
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

    navigate("/checkout");
  };
  return (
    <div className="sticky top-8 space-y-3">
      <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-100">
        <div className="text-3xl font-bold  mb-2">{product.product_name}</div>
        <div className="flex items-center space-x-4 text-sm">
          {product.stock != 0 ? (
            <div className="flex items-center space-x-2 text-green-600">
              <CheckCircle className="w-4 h-4" />
              <span>Còn hàng</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2 text-red-600">
              <X className="w-4 h-4" />
              <span>Hết hàng</span>
            </div>
          )}
        </div>
      </div>
      {product.saleoff && product.saleoff > 0 ? (
        <div className="mb-4">
          {" "}
          <div className="flex items-baseline space-x-3 text-red-600">
            {" "}
            <span className="text-3xl font-bold ">
              {" "}
              Giá: {formatPrice(getDalePrice)}{" "}
            </span>{" "}
            <span className="text-lg text-blue-600 line-through">
              {" "}
              Giá: {formatPrice(product.price)}{" "}
            </span>{" "}
          </div>{" "}
        </div>
      ) : (
        <div className="mb-4">
          {" "}
          <span className="text-3xl font-bold text-blue-600">
            {" "}
            {formatPrice(product.price)}{" "}
          </span>{" "}
        </div>
      )}

      {/* Variant selector */}
      {Object.keys(product.groupedOptions).map((optionName) => (
        <VariantSelector
          key={optionName}
          optionName={optionName}
          options={product.groupedOptions[optionName]}
          selectedOptions={selectedOptions}
          setSelectedOptions={setSelectedOptions}
        />
      ))}

      {Object.keys(product.groupedOptions).length ===
        Object.keys(selectedOptions).length &&
        !selectedVariant && (
          <div className="mt-4 p-4 border rounded-xl bg-red-50 text-red-700 text-center font-medium">
            Hiện tại đã hết sản phẩm theo cấu hình mà bạn đã chọn!!
          </div>
        )}

      {selectedVariant && (
        <div className="mt-4 p-4 border rounded-xl bg-gray-50 shadow-sm">
          <div className="flex items-center space-x-4">
            <img
              src={product.productImages[0]?.image_url}
              alt={product.product_name}
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h4 className="font-semibold text-lg">{product.product_name}</h4>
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
                {selectedVariant.stock != 0 ? (
                  <div className="flex items-center space-x-2 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    <span>Còn hàng</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2 text-red-600">
                    <X className="w-4 h-4" />
                    <span>Hết hàng</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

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
      <div className="border-2 border-blue-500 rounded-2xl p-4 space-y-4">
        {features.map((feature, idx) => (
          <FeatureCard key={idx} feature={feature} />
        ))}
      </div>
    </div>
  );
};

export default ProductInfo;
