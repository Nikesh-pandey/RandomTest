import React, { useState, useEffect } from "react";
import useStore from "../Store/Store";
import { ApiService } from "../Services/ApiServices";

const ImageCarousel = () => {
  const orgId = useStore((state) => state.orgId);
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orgId) return;

    const fetchImages = async () => {
      try {
        const data = await ApiService.fetchSliderImages(orgId);
        setImages(data.imagesList || []);
      } catch (err) {
        console.error("Failed to fetch slider images:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [orgId]);

  // Auto-slide every 5 seconds
  useEffect(() => {
    if (!images.length) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images]);

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  if (loading) return <div>Loading images...</div>;
  if (!images.length) return <div>No images found</div>;

  // Change the height value below to adjust carousel and image height
  const carouselHeight = "650px"; // <-- Change here for height adjustment

  return (
 <div className="relative w-full overflow-hidden" style={{ height: carouselHeight }}>
  <div
    className="flex transition-transform duration-700 ease-in-out"
    style={{ transform: `translateX(-${currentIndex * 100}%)`, height: carouselHeight }}
  >
    {images.map((img, idx) => (
      <div
        key={idx}
        className="flex-shrink-0 w-full relative overflow-hidden"
        style={{ height: carouselHeight }}
      >
        <img
          src={img}
          alt={`Slide ${idx + 1}`}
          className="w-full h-full object-cover transform animate-zoominout"
        />
      </div>
    ))}
  </div>

  {/* Navigation buttons */}
  <button
    onClick={goToPrev}
    className="absolute top-1/2 left-4 -translate-y-1/2 bg-black bg-opacity-40 text-white p-2 rounded-full hover:bg-opacity-70 transition"
  >
    &#10094;
  </button>
  <button
    onClick={goToNext}
    className="absolute top-1/2 right-4 -translate-y-1/2 bg-black bg-opacity-40 text-white p-2 rounded-full hover:bg-opacity-70 transition"
  >
    &#10095;
  </button>
</div>

  );
};

export default ImageCarousel;
