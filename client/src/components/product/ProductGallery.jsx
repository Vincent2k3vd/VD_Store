import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

const ProductGallery = ({ product }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [showImageModal, setShowImageModal] = useState(false);
  const [startIndex, setStartIndex] = useState(0);
  const visibleCount = 4;

  const totalImages = product.productImages.length;
  const endIndex = startIndex + visibleCount;
  const visibleImages = product.productImages.slice(startIndex, endIndex);

  // Nút prev thumbnail + ảnh main
  const handlePrev = () => {
    if (selectedImage > 0) setSelectedImage(selectedImage - 1);

    if (startIndex > 0 && selectedImage === startIndex) {
      setStartIndex(startIndex - 1);
    }
  };

  // Nút next thumbnail + ảnh main
  const handleNext = () => {
    if (selectedImage < totalImages - 1) setSelectedImage(selectedImage + 1);

    if (selectedImage === startIndex + visibleCount - 1) {
      setStartIndex(startIndex + 1);
    }
  };

  // Lock scroll khi modal mở
  useEffect(() => {
    document.body.style.overflow = showImageModal ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [showImageModal]);

  return (
    <div>
      {/* Main Image */}
      <div className="relative group mb-4">
        <div className="h-[450px] w-full aspect-square bg-gradient-to-br from-white to-slate-50 rounded-3xl overflow-hidden shadow-2xl border border-slate-200/50">
          <img
            src={product.productImages[selectedImage]?.image_url}
            alt={product.product_name}
            className="w-fit h-full object-fill cursor-zoom-in transition-transform duration-500 group-hover:scale-105"
            onClick={() => setShowImageModal(true)}
          />
          <div className="absolute bottom-10 left-6 px-3 py-1.5 bg-black/70 text-white text-sm rounded-full">
            {selectedImage + 1} / {totalImages}
          </div>
        </div>
      </div>

      {/* Thumbnails + prev/next */}
      <div className="flex items-center space-x-2">
        <button
          onClick={handlePrev}
          disabled={selectedImage === 0}
          className={`p-2 rounded-full border border-gray-300 ${
            selectedImage === 0
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-gray-100"
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-4 gap-3 flex-1">
          {visibleImages.map((img, idx) => {
            const realIndex = startIndex + idx;
            return (
              <button
                key={img.image_id}
                onClick={() => setSelectedImage(realIndex)}
                aria-label={`View image ${realIndex + 1}`}
                className={`group relative aspect-square rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                  selectedImage === realIndex
                    ? "border-blue-500 shadow-lg scale-105"
                    : "border-slate-200 hover:border-slate-300 hover:scale-105"
                }`}
              >
                <img
                  src={img.image_url}
                  alt={img.alt_text}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </button>
            );
          })}
        </div>

        <button
          onClick={handleNext}
          disabled={selectedImage === totalImages - 1}
          className={`p-2 rounded-full border border-gray-300 ${
            selectedImage === totalImages - 1
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-gray-100"
          }`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Modal */}
      {showImageModal && (
        <div
          className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 p-4"
          onKeyDown={(e) => e.key === "Escape" && setShowImageModal(false)}
          tabIndex={-1}
        >
          <div className="relative max-w-6xl w-full">
            <img
              src={product.productImages[selectedImage]?.image_url}
              alt={product.product_name}
              className="w-full h-auto max-h-[90vh] object-contain rounded-2xl"
            />
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute top-4 right-4 p-3 bg-black/50 text-white rounded-full"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
