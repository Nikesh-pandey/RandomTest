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
menuItems();
