import { useState, useEffect, useRef } from "react";
import { Search } from "lucide-react";
import { getProducts } from "../../services/productService";
import debounce from "lodash.debounce";
import { useNavigate } from "react-router-dom";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  const handleSelectProduct = (id) => {
    setIsOpen(false);
    setQuery(""); // clear search
    navigate(`/product/${id}`);
  };

  // debounce API call
  const fetchProducts = debounce(async (searchText) => {
    try {
      if (!searchText.trim()) {
        setResults([]);
        return;
      }

      const res = await getProducts({ search: searchText, limit: 5 });
      const dataProduct = res.data?.data || []; // 👈 lấy đúng mảng `data`

      setResults(dataProduct);
      setIsOpen(true);
    } catch (error) {
      console.error("Lỗi tìm kiếm:", error);
    }
  }, 500);

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    fetchProducts(value);
  };

  // đóng dropdown khi click ngoài
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className="hidden md:block flex-1 max-w-2xl mx-4 lg:mx-8"
      ref={wrapperRef}
    >
      <div className="relative">
        <input
          onChange={handleChange}
          value={query}
          type="text"
          placeholder="Tìm kiếm sản phẩm..."
          className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-full 
          focus:outline-none focus:ring-2 focus:ring-blue-500 
          focus:border-transparent bg-gray-50"
        />
        <button
          onClick={() => fetchProducts(query)}
          className="absolute right-2 top-[7px] bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors"
        >
          <Search size={20} />
        </button>

        {/* Modal gợi ý */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50">
            {results.length > 0 ? (
              results.map((item) => (
                <div
                  key={item.product_id}
                  onClick={() => handleSelectProduct(item.product_id)}
                  className="flex items-center gap-3 p-3 hover:bg-gray-100 cursor-pointer"
                >
                  <img
                    src={
                      item.productImages?.[0]?.image_url || "/placeholder.png"
                    }
                    alt={item.product_name}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {item.product_name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {(
                        item.price -
                        (item.price * (item.saleoff || 0)) / 100
                      ).toLocaleString("vi-VN")}{" "}
                      đ
                    </p>
                    <p className="text-[11px] text-gray-400">
                      {item.brand?.brand_name} • {item.category?.category_name}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="p-3 text-sm text-gray-500">
                Không tìm thấy sản phẩm
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
