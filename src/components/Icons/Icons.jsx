import React from "react";
import {
  FaUniversity, FaStar, FaUsers, FaRegImages,
  FaTint, FaRegFileAlt, FaFileInvoiceDollar
} from "react-icons/fa";
import { AiOutlineCalculator } from "react-icons/ai";
import { MdOutlineElectricMeter, MdOutlineSupportAgent } from "react-icons/md";
import useStore from "../Store/Store";
import { Link } from "react-router-dom";

const items = [
  {
    icon: <MdOutlineElectricMeter size={30} />,
    label: { en: "Meter Reading Schedule", np: "रिडिङ्ग तालिका" },
    href: "/MeterReadingSchedule",
  },

  {
    icon: <AiOutlineCalculator size={30} />,
    label: { en: "Tariff Calculator", np: "महशुल क्याल्कुलेटर" },
    href: "/tariffCalculator",
  },

  {
    icon: <FaTint size={30} />,
    label: { en: "Water Supply Schedule", np: "पानी बितरण तालिका" },
    href: "/WaterSchedule",
  },

  {
    icon: <FaUsers size={30} />,
    label: { en: "Members", np: "सदस्यहरू" },
    href: "/members",
  },

  {
    icon: <FaRegFileAlt size={30} />,
    label: { en: "Financial Statement", np: "संस्थागत प्रोफाइल" },
    href: "/finance",
  },

  {
    icon: <FaRegImages size={30} />,
    label: { en: "Gallery", np: "ग्यालरी" },
    href: "/gallery",
  },

  {
    icon: <MdOutlineSupportAgent size={30} />,
    label: { en: "Complain Register", np: "गुनासो सेवा" },
    href: "/complain",
  },

  {
    icon: <FaFileInvoiceDollar size={30} />,
    label: { en: "Outstanding Details", np: "बक्यौता विवरण" },
    href: "/Outstanding",
  },
];

const SpecialSectorsGrid = () => {
  const { language } = useStore();

  return (
    <div className="p-8 mb-16">
      <h2 className="text-xl font-bold mb-4">
        {language === "English" ? "Services" : "सेवाहरू"}
      </h2>

      {/* 📱 Mobile friendly grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">

        {items.map((item, idx) => (
          <Link
            to={item.href}
            key={idx}
            className="flex items-center justify-center space-x-4 bg-sky-700 text-white rounded-lg px-4 py-2 shadow hover:bg-sky-800 transition"
          >
            {item.icon}
            <span className="text-base font-semibold">
              {language === "English" ? item.label.en : item.label.np}
            </span>
          </Link>
        ))}

      </div>
    </div>
  );
};

export default SpecialSectorsGrid;
