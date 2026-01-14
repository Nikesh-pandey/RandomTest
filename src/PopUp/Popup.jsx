// src/components/Preloader.jsx
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import useStore from "../components/Store/Store";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const { orgDetails } = useStore();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-r from-sky-600 via-sky-700 to-sky-800 z-50">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="w-28 h-28 rounded-full overflow-hidden shadow-2xl mb-8 bg-white flex items-center justify-center"
      >
        {orgDetails?.logoPath && (
          <img
            src={orgDetails.logoPath}
            alt="Logo"
            className="w-24 h-24 object-contain"
          />
        )}
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="text-2xl font-bold text-white text-center px-4"
      >
        {orgDetails?.nameEnglish
          ? `Welcome to ${orgDetails.nameEnglish}`
          : "Welcome to My Website"}
      </motion.h1>
    </div>
  );
}
