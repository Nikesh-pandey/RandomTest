import React, { useState, useEffect, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import { Search } from "lucide-react";
import useStore from "../Store/Store";
import { getAxiosInstance } from "../Services/Axiosinstance";
import { endpoints } from "../Services/Endpoint";
import { useNavigate } from "react-router-dom";

export default function Topbar() {
  const { language, setLanguage, orgId, orgDetails } = useStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });
  const searchInputRef = useRef(null);
  const navigate = useNavigate();
  const isNepali = language === "Nepali";
  useEffect(() => {
    if (!orgId) return;
    getAxiosInstance()
    .get(endpoints.organizationDetails(orgId))
    .then((res) => useStore.setState({ orgDetails: res.data }))
    .catch((err) => console.error("Error fetching organization details", err));
  }, [orgId]);
  const sanitizeUrl = (url) =>
    url?.replace(/ /g, "%20")?.replace(/([^:]\/)\/+/g, "$1");
  const bannerImageUrl =
    orgDetails?.bannerImage && !orgDetails.bannerImage.includes("null")
      ? sanitizeUrl(orgDetails.bannerImage)
      : "/fallback-banner.png";
  const logoImageUrl =
    orgDetails?.logoPath && !orgDetails.logoPath.includes("null")
      ? sanitizeUrl(orgDetails.logoPath)
      : "/fallback-logo.png";
  const searchItems = [
    { name_en: "Home", name_np: "गृहपृष्ठ", href: "/" },
    { name_en: "Downloads", name_np: "प्रकाशन", href: "/downloads" },
    { name_en: "Contact", name_np: "सम्पर्क गर्नुहोस्", href: "/contact" },
    { name_en: "Tariff Calculator", name_np: "महशुल क्याल्कुलेटर", href: "/tariffCalculator" },
    { name_en: "Meter Reading Schedule", name_np: "रिडिङ्ग तालिका", href: "/MeterReadingSchedule" },
    { name_en: "Water Reading Schedule", name_np: "पानी पठन तालिका", href: "/WaterSchedule" },
    { name_en: "Members", name_np: "सदस्यहरू", href: "/members" },
    { name_en: "Gallery", name_np: "सूचना", href: "/gallery" },
    { name_en: "Complain", name_np: "गुनासो सेवा", href: "/complain" },
    { name_en: "News", name_np: "समाचार", href: "/news" },
    { name_en: "Notices", name_np: "सूचनाहरू", href: "/notices" },
    { name_en: "About Us", name_np: "हाम्रो बारेमा", href: "/about" },
  ];

  const filteredItems = useMemo(
    () =>
      searchItems.filter((item) =>
        (isNepali ? item.name_np : item.name_en)
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      ),
    [searchTerm, language]
  );

  const handleSearchClick = (href) => {
    navigate(href);
    setSearchTerm("");
  };

  // Calculate dropdown position whenever searchTerm changes
  useEffect(() => {
    if (searchInputRef.current) {
      const rect = searchInputRef.current.getBoundingClientRect();
      setDropdownPosition({ top: rect.bottom + window.scrollY, left: rect.left + window.scrollX, width: rect.width });
    }
  }, [searchTerm]);
// console.log("checks",orgDetails);
  // Portal dropdown
  const searchDropdown = searchTerm && filteredItems.length > 0 ? createPortal(
    <ul
      className="bg-white text-black rounded-md shadow-lg max-h-60 overflow-y-auto z-[99999]"
      style={{
        position: "absolute",
        top: dropdownPosition.top,
        left: dropdownPosition.left,
        width: dropdownPosition.width,
      }}
    >
      {filteredItems.map((item) => (
        <li
          key={item.href + item.name_en}
          className="px-4 py-2 hover:bg-sky-100 cursor-pointer"
          onClick={() => handleSearchClick(item.href)}
        >
          {isNepali ? item.name_np : item.name_en}
        </li>
      ))}
    </ul>,
    document.body
  ) : null;
// console.log("checking error on orgDetails",orgDetails);

return (
  <>
<div className="w-full shadow-md border-b-2 border-sky-700 px-4 md:px-6 py-4 flex flex-col items-center justify-center relative bg-cover bg-center space-y-2">

      {/* LOGO + TITLE -- Center aligned on all devices */}
      <div className="flex flex-col items-center text-center">
        <img
          src={logoImageUrl}
          alt="Organization Logo"
          onError={(e) => (e.target.src = "/fallback-logo.png")}
          className="h-16 w-16 object-cover rounded-full mx-auto mb-2"
        />

        <h1 className="text-xl md:text-2xl font-semibold text-sky-900 leading-tight">
          {isNepali ? orgDetails?.nameNepali : orgDetails?.nameEnglish}
        </h1>

        <p className="text-sm md:text-base text-gray-600 mt-1">
          {isNepali ? orgDetails?.addressNepali : orgDetails?.addressEnglish}
        </p>
      </div>

      <div className="flex flex-col items-center w-full space-y-3 md:absolute md:top-12 md:right-4 md:items-end">
        
        {/* Search Bar */}
        <div className="relative w-full max-w-[250px] md:max-w-[260px]">
          <input
            ref={searchInputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={isNepali ? 'खोज्नुहोस्...' : 'Search...'}
            className="border border-gray-300 rounded-full h-9 pl-4 pr-10 
                       text-sm w-full focus:outline-none focus:ring-2 
                       focus:ring-sky-500 bg-white/90"
          />
          <Search className="absolute right-3 top-2 h-5 w-5 text-sky-600 pointer-events-none" />
        </div>

        {/* Language Toggle */}
        <div className="flex space-x-2 text-sm font-semibold">
          <button 
            onClick={() => setLanguage('Nepali')}
            className={`px-3 py-1 rounded-full border transition-colors duration-300 ${
              isNepali
                ? 'bg-sky-700 text-white border-sky-700'
                : 'bg-white/90 text-sky-700 border-sky-700 hover:bg-sky-100'
            }`}
          >
            नेपाली
          </button>

          <button
            onClick={() => setLanguage('English')}
            className={`px-3 py-1 rounded-full border transition-colors duration-300 ${
              !isNepali
                ? 'bg-sky-700 text-white border-sky-700'
                : 'bg-white/90 text-sky-700 border-sky-700 hover:bg-sky-100'
            }`}
          >
            ENGLISH
          </button>
        </div>

      </div>
    </div>

    {/* Portal dropdown */}
    {searchDropdown}
  </>
);

}
