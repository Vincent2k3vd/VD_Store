import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getProductById } from "../services/productService";

import ProductBreadcrumb from "../components/product/ProductBreadcrumb";
import ProductGallery from "../components/product/ProductGallery";
import ProductInfo from "../components/product/ProductInfo";
import ProductTabs from "../components/product/ProductTabs";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProductId = async () => {
      try {
        const res = await getProductById(id);
        const prod = res.data.product;

        // Tính trung bình rating
        const avg =
          prod.reviews.length > 0
            ? prod.reviews.reduce((acc, r) => acc + r.rating, 0) /
              prod.reviews.length
            : 0;

        // Lấy giá (ưu tiên variant đầu tiên, fallback product.price)
        const price =
          prod.variants && prod.variants.length > 0
            ? prod.variants[0].price
            : prod.price;

        // Gom option theo option_name
        const grouped = {};
        prod.variants.forEach((variant) => {
          variant.values.forEach((val) => {
            const optionName = val.option.option_name;
            if (!grouped[optionName]) grouped[optionName] = [];
            if (!grouped[optionName].some((v) => v.value_id === val.value_id)) {
              grouped[optionName].push(val);
            }
          });
        });

        setProduct({
          ...prod,
          avgRating: avg,
          currentPrice: price,
          groupedOptions: grouped,
        });
      } catch (error) {
        console.error(error);
      }
    };
    fetchProductId();
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-slate-50">
      <ProductBreadcrumb
        categoryName={product.category.category_name}
        productName={product.product_name}
      />
      <div className="max-w-7xl mx-auto px-6 py-2 grid lg:grid-cols-5 gap-16">
        <div className="lg:col-span-3">
          <ProductGallery product={product} />
          <ProductTabs product={product} />
        </div>
        <div className="lg:col-span-2">
          <ProductInfo product={product} />
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
