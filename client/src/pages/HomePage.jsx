import { Slide } from "react-slideshow-image";
import "react-slideshow-image/dist/styles.css";
import SlideImages from "../components/Home/SlideImages";
import ProductCard from "../components/Home/Card";
import { getNewProducts, getProducts } from "../services/productService";
import { useEffect, useState } from "react";

const Home = () => {
  const [dataNewProduct, setDataNewProduct] = useState({
    products: [],
    total: 0,
    totalPages: 0,
    currentPage: 1,
  });
  const [dataProduct, setDataProduct] = useState({
    products: [],
    total: 0,
    totalPages: 0,
    currentPage: 1,
  });
  const fetchAllProduct = async () => {
    try {
      const res = await getProducts({ limit: 40 });
      setDataProduct(res.data);
    } catch (error) {
      console.error("Error get new product: ", error);
    }
  };

  const fetchNewProduct = async () => {
    try {
      const res = await getNewProducts({ page: 1, limit: 10 });
      setDataNewProduct(res.data);
    } catch (error) {
      console.error("Error get new product: ", error);
    }
  };

  useEffect(() => {
    fetchNewProduct();
    fetchAllProduct();
  }, []);
  const newProducts = dataNewProduct.products;
  const products = dataProduct.data;

  // console.log(products);
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="relative px-4 sm:px-6 lg:px-8 py-15">
        <SlideImages />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 text-start py-5">
            Sản Phẩm Mới
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-5 gap-8">
            {newProducts?.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 text-start py-5">
            Sản phẩm hàng đầu
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-5 gap-8">
            {products?.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
