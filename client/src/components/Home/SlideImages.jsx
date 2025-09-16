import { Slide } from "react-slideshow-image";
import "react-slideshow-image/dist/styles.css";
import silde1 from "../../assets/images/Silde1.png";
import silde2 from "../../assets/images/Silde2.png";

const images = [
  {
    src: silde1,
    title: "Slide 1",
    description: "Breathtaking mountain views at sunrise",
  },
  {
    src: silde2,
    title: "Slide 2",
    description: "Golden hour over the peaceful ocean",
  },
  {
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=500&fit=crop&crop=center",
    title: "Slide 3",
    description: "Mystical pathway through ancient forest",
  },
  {
    src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=1200&h=500&fit=crop&crop=center",
    title: "Slide 4",
    description: "Endless golden sand dunes",
  },
];

const slideProperties = {
  duration: 2000,
  transitionDuration: 800,
  infinite: true,
  indicators: true,
  arrows: true,
  pauseOnHover: true,
  autoplay: true,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

const SlideImages = () => {
  const PrevArrow = (
    <button className="group absolute left-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-xl">
      <svg
        className="w-6 h-6 text-gray-700 group-hover:text-gray-900 group-hover:-translate-x-0.5 transition-all duration-200"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M15 19l-7-7 7-7"
        />
      </svg>
    </button>
  );

  const NextArrow = (
    <button className="group absolute right-4 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-xl">
      <svg
        className="w-6 h-6 text-gray-700 group-hover:text-gray-900 group-hover:translate-x-0.5 transition-all duration-200"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M9 5l7 7-7 7"
        />
      </svg>
    </button>
  );

  return (
    <div className="relative w-full max-w-3xl mx-auto">
      <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden">
        <Slide {...slideProperties} prevArrow={PrevArrow} nextArrow={NextArrow}>
          {images.map((image, index) => (
            <div key={index} className="relative">
              <div className="relative h-[15rem] overflow-hidden bg-gray-100">
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </Slide>
      </div>
    </div>
  );
};

export default SlideImages;
