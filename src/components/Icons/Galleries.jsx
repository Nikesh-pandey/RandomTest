// src/components/Gallery.jsx
import React, { useEffect, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { ApiService } from "../Services/ApiServices";
import useStore from "../Store/Store";

function Gallery() {
  const { fetchGalleries } = ApiService;
  const { orgId, language } = useStore();

  const [open, setOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [slides, setSlides] = useState([]);
  const [galleryData, setGalleryData] = useState([]);
  const [lightboxTitle, setLightboxTitle] = useState("");

  const getPhotoCountText = (count) =>
    language === "English"
      ? count === 1 ? "1 photo available" : `${count} photos available`
      : count === 1 ? "१ फोटो उपलब्ध छ" : `${count} फोटोहरू उपलब्ध छन्`;

  const fetchGalleryImages = async () => {
    try {
      const res = await fetchGalleries(orgId);
      setGalleryData(res.messageWithImg || []);
    } catch (err) {
      console.log("Error fetching galleries:", err);
      setGalleryData([]);
    }
  };

  const handleViewSlides = (galleryUrls, title, clickedIndex = 0) => {
    const images = galleryUrls?.map(img => ({ src: img, alt: "image", width: 3840, height: 2560 })) || [];
    setSlides(images);
    setPhotoIndex(clickedIndex);
    setLightboxTitle(title);
    setOpen(true);
  };

  useEffect(() => { if (orgId) fetchGalleryImages(); }, [orgId]);

  return (
    <div className="py-16 min-h-screen bg-gradient-to-b from-blue-50 via-blue-100 to-white">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-5xl font-extrabold text-sky-700 mb-16 border-b-4 border-sky-600 inline-block pb-4 drop-shadow-lg">
          {language === "English" ? "Photo Gallery" : "फोटो ग्यालरी"}
        </h2>

        {galleryData.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {galleryData.map((data, idx) => {
              const imageUrl = data?.imageUrl && data.imageUrl !== "n/a"
                ? data.imageUrl
                : "/assets/images/image.jpg";
              const title = language === "English" ? data.header ?? data.headerNp : data.headerNp ?? data.header;
              const message = language === "English" ? data.message ?? data.messageNp : data.messageNp ?? data.message;
              const photoCount = data?.galleryUrls?.length || 0;

              return (
                <div
                  key={idx}
                  className="relative group rounded-3xl overflow-hidden shadow-xl cursor-pointer hover:scale-105 transition-transform duration-500"
                  onClick={() => handleViewSlides(data.galleryUrls, title)}
                >
                  <img
                    src={imageUrl}
                    alt={title}
                    className="w-full h-64 object-cover object-center filter brightness-90 group-hover:brightness-105 transition-all duration-500"
                  />
                  <div className="p-5 bg-white">
                    <h3 className="text-xl font-bold text-sky-700 truncate">{title}</h3>
                    <p className="text-sm mt-2 text-gray-700" dangerouslySetInnerHTML={{ __html: message }} />
                    <p className="text-sm mt-1 text-gray-500">{getPhotoCountText(photoCount)}</p>
                  </div>
                  <div className="absolute top-2 right-2 bg-sky-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg opacity-90 group-hover:opacity-100 transition-opacity duration-500">
                    View
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-12 p-12 text-center text-blue-900 font-semibold bg-white rounded-3xl shadow-xl text-lg">
            {language === "English" ? "Photo Gallery Not Found" : "फोटो ग्यालरी भेटिएन"}
          </div>
        )}
      </div>

    {open && (
  <Lightbox
    open={open}
    close={() => setOpen(false)}
    slides={slides}
    index={photoIndex}
    on={{ view: ({ index }) => setPhotoIndex(index) }}
    // Remove slideHeader to prevent title from showing
  />
)}

    </div>
  );
}

export default Gallery;
