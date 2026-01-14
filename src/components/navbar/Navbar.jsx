import React, { useState, useEffect } from "react";
import useStore from "../Store/Store"; // adjust path if needed
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

const Navbar = () => {
  const { language } = useStore();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState(null);
  const [isSticky, setIsSticky] = useState(false); // track sticky state
        
  const menuItems = [
    {
      title_en: "Home",
      title_np: "गृहपृष्ठ",
      href: "/",
      submenu: [],
    },
    {
      title_en: "About Us",
      title_np: "हाम्रो बारेमा",
      href: "#",
      submenu: [
        { title_en: "About Us", title_np: "हाम्रो बारेमा ", href: "/about" },
        { title_en: "Organization History", title_np: "संगठनको इतिहास", href: "/ohistory" },
        { title_en: "Members", title_np: "सदस्यहरू", href: "/members" },
        // { title_en: "Committee Members", title_np: "समितिका सदस्यहरू", href: "/committeemembers" },
        { title_en: "Testimonials", title_np: "प्रशंसापत्र", href: "/Testimonials" },
      ],
    },
    {
      title_en: "News & Notices",
      title_np: "समाचार र सूचनाहरू",
      href: "#",
      submenu: [
        { title_en: "News", title_np: "समाचार", href: "/news" },
        { title_en: "Notices", title_np: "सूचनाहरू", href: "/notices" },
      ],
    },
    {
      title_en: "Our Services",
      title_np: "हाम्रा सेवाहरू",
      href: "#",
      submenu: [
        { title_en: "Tariff Calculator", title_np: "महशुल क्याल्कुलेटर", href: "/tariffCalculator" },
        { title_en: "Meter Reading Schedule", title_np: "रिडिङ्ग तालिका", href: "/MeterReadingSchedule" },
        { title_en: "Water Reading Schedule", title_np: "पानी पठन तालिका", href: "/WaterSchedule" },
        { title_en: "Customer Registration", title_np: "ग्राहक दर्ता", href: "#" },
        { title_en: "Outstanding Details", title_np: "क्यौता विवरण", href: "/Outstanding" },
        { title_en: "Complain Register", title_np: "गुनासो सेवा", href: "/complain" },
      ],
    },
    { title_en: "Downloads", title_np: "प्रकाशन", href: "/downloads" },
    { title_en: "Photo Gallery", title_np: "सूचना", href: "/gallery" },
    { title_en: "Contact Us", title_np: "सम्पर्क गर्नुहोस्", href: "/contact", submenu: [] },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <div
        className={`w-full bg-gradient-to-r from-sky-600 via-sky-700 to-sky-800 text-white text-sm font-semibold uppercase shadow-lg transition-all duration-300 ${
          isSticky
            ? "fixed top-0 left-0 z-50"
            : "relative"
        }`}
        style={isSticky ? { width: "100%" } : {}}
      >
        {/* Container */}
        <div className="flex items-center justify-between px-4 md:px-8 h-12">
          {/* Desktop Menu */}
          <nav className="hidden md:flex justify-center w-full">
            <ul className="flex space-x-6">
              {menuItems.map(({ title_en, title_np, href, submenu = [] }) => (
                <li
                  key={title_en}
                  className="relative group"
                  onMouseEnter={() => setOpenDropdown(title_en)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    to={href}
                    className="flex items-center gap-1 px-3 h-12 hover:bg-sky-800 rounded transition-colors duration-300"
                  >
                    {language === "English" ? title_en : title_np}
                    {submenu.length > 0 && (
                      <ChevronDown className="w-3 h-3 transform group-hover:rotate-180 transition-transform duration-300" />
                    )}
                  </Link>
                  {/* Desktop Submenu */}
                  {submenu.length > 0 && openDropdown === title_en && (
                    <ul className="absolute top-full left-0 bg-sky-800 text-white min-w-[12rem] rounded-md shadow-lg z-50 py-1 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-300">
                      {submenu.map(({ title_en, title_np, href }) => (
                        <li key={title_en} className="hover:bg-sky-900">
                          <Link
                            to={href}
                            className="block px-5 py-2 whitespace-nowrap w-full"
                          >
                            {language === "English" ? title_en : title_np}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul> 
          </nav>

          <button
            className="md:hidden focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-sky-700">
            <ul className="flex flex-col divide-y divide-sky-600">
              {menuItems.map(({ title_en, title_np, href, submenu = [] }) => (
                <li key={title_en} className="relative">
                  <div
                    className="flex justify-between items-center px-4 py-3 cursor-pointer hover:bg-sky-800"
                    onClick={() =>
                      submenu.length > 0
                        ? setOpenMobileSubmenu(
                            openMobileSubmenu === title_en ? null : title_en
                          )
                        : setIsOpen(false)
                    }
                  >
                    <Link to={href} className="w-full">
                      {language === "English" ? title_en : title_np}
                    </Link>
                    {submenu.length > 0 && (
                      <ChevronDown
                        className={`w-4 h-4 transform transition-transform ${
                          openMobileSubmenu === title_en ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </div>

                  {/* Mobile Submenu */}
                  {submenu.length > 0 && openMobileSubmenu === title_en && (
                    <ul className="bg-sky-600">
                      {submenu.map(({ title_en, title_np, href }) => (
                        <li key={title_en} className="hover:bg-sky-800">
                          <Link
                            to={href}
                            className="block px-6 py-2"
                            onClick={() => setIsOpen(false)}
                          >
                            {language === "English" ? title_en : title_np}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {isSticky && <div style={{ height: 48 }} />}
    </>
  );
};
                                                                                
export default Navbar;
