import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom"; // <-- import this
import useStore from "../components/Store/Store";
import { ApiService } from "../components/Services/ApiServices";
import { motion } from "framer-motion";
        
export default function NoticeMarquee() {
  const { language, orgId } = useStore();
  const [notices, setNotices] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef();
  const textRef = useRef();
  const [containerWidth, setContainerWidth] = useState(0);
  const [textWidth, setTextWidth] = useState(0);
                                                                              
  const navigate = useNavigate(); 

  // Load news
  useEffect(() => {
    const loadNotices = async () => {
      const res = await ApiService.fetchNewsUpdates(orgId);
      if (res?.aboutUsNewsAndImg?.length) {
        setNotices(res.aboutUsNewsAndImg);
      }
    };
    loadNotices();
  }, [orgId]);

  useEffect(() => {
    if (containerRef.current) setContainerWidth(containerRef.current.offsetWidth);
    if (textRef.current) setTextWidth(textRef.current.offsetWidth);
  }, [notices, currentIndex]);

  if (!notices.length) return null;

  const currentHeader =
    language === "English"
      ? notices[currentIndex].header
      : notices[currentIndex].headerNp;

  const speed = 150;
  const duration = textWidth ? (containerWidth + textWidth) / speed : 5;

  // Click handler
  const handleClick = () => {
    navigate("/news"); //  client-side navigation
  };

  return (
    <div
      ref={containerRef}
      onClick={handleClick}
      className="cursor-pointer w-full h-[55px] flex items-center bg-gradient-to-r from-sky-600 via-sky-700 to-sky-800 text-white shadow-lg overflow-hidden relative"
    >
      {/* Left Notice Box */}
      <div className="absolute left-0 top-0 bottom-0 w-28 bg-sky-800 flex flex-col justify-center items-center z-10 rounded-none">
        <span className="text-xl animate-pulse">📢</span>
        <span className="font-bold uppercase tracking-wide text-sm">News</span>
      </div>

      {/* Marquee Header */}
      <div className="ml-28 overflow-hidden w-full h-full flex items-center relative">
        <motion.div
          key={currentIndex}
          ref={textRef}
          initial={{ x: containerWidth }}
          animate={{ x: -textWidth }}
          transition={{
            duration,
            ease: "linear",
            onComplete: () =>
              setCurrentIndex((prev) => (prev + 1) % notices.length),
          }}
          className="whitespace-nowrap text-sm md:text-base font-medium"
        >
          {currentHeader}
        </motion.div>
      </div>
    </div>
  );
}
