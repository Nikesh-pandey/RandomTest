import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import useStore from "./components/Store/Store";

// Components
import Navbar from "./components/navbar/Navbar";
import ImageCarousel from "./components/Carasoul/Carasoul";
import SpecialSectorsGrid from "./components/Icons/Icons";
import Topbar from "./components/Topbar/TOPBAR";
import Complain from "./components/Icons/Complain";
import TariffCalculator from "./components/Icons/TariffCalculator";
import MeterScheduleList from "./components/Icons/MeterReadingSchedule";
import ScheduleList from "./components/Icons/waterSchedule";
import Member from "./components/Icons/Members/Members";
import Gallery from "./components/Icons/Galleries";
import OutStandingReport from "./components/Icons/Outstanding";
import Profile from "./components/Icons/Profile";
import News from "./components/navbar/News";
import Notices from "./components/navbar/Notices";
import About from "./components/navbar/AboutUs/AboutUs";
import Download from "./components/navbar/Downloads/Downloads";
import Contact from "./components/navbar/Contact/Contact";
import AuditAndAnnualReports from "../OtherSection/Publication";
import OtherReports from "../OtherSection/Reports";
import Footer from "./components/Footer/Footer";
import CombinedSections from "../OtherSection/Sections/Sections";
import Publications from "../OtherSection/Publication";
import CurrentUpdates from "../OtherSection/CurrentUpdates";
import ChairPersonSection from "../OtherSection/ChairpersonTestimonials/ChairPersonSection";
import ChairPersonGrid from "./components/navbar/AboutUs/Testimonials";
import GallerySection from "../OtherSection/Sections/GallerySection";
import OrganizationHistory from "./components/navbar/AboutUs/OrganizationHistory";
import CommitteeMembers from "./components/navbar/AboutUs/Committee";
import CommitteeCarousel from "../Comittee/CommitteeSlider";
import NoticeMarquee from "./Marquee/Marquee";
import Preloader from "./PopUp/Popup";
import Testimonial from "./components/navbar/AboutUs/Testimonials"

function App() {

  // ⬇️ GET LANGUAGE + ORG DETAILS FROM STORE
  const { language, orgDetails } = useStore();
  const isNepali = language === "Nepali";

  // ⬇️ DYNAMIC PAGE TITLE UPDATED HERE
  useEffect(() => {
    const engTitle =
      orgDetails?.nameEnglish || "Arjundhara Water Supply";

    const nepTitle =
      orgDetails?.nameNepali || "अर्जुनधारा खानेपानी";

    document.title = isNepali ? nepTitle : engTitle;
  }, [language, orgDetails]);

  // ⬆️ End of dynamic title code

  return (
    <>
      <Preloader />
      <Topbar />
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <ImageCarousel />
              <NoticeMarquee />
              <SpecialSectorsGrid />
              <About />
              <Testimonial />

              {/* 1x3 layout section */}
              <div className="flex flex-col md:flex-row justify-center items-start gap-4 w-full px-4 md:px-6 py-6 bg-gray-100 rounded-2xl shadow-sm">
                <div className="w-full md:w-1/3">
                  <CombinedSections />
                </div>
                <div className="w-full md:w-1/3">
                  <AuditAndAnnualReports />
                </div>
                <div className="w-full md:w-1/3">
                  <OtherReports />
                </div>
              </div>

              <CommitteeCarousel />

              <Footer />
            </>
          }
        />

        {/* Other Routes */}
        <Route path="/complain" element={<Complain />} />
        <Route path="/tariffCalculator" element={<TariffCalculator />} />
        <Route path="/MeterReadingSchedule" element={<MeterScheduleList />} />
        <Route path="/WaterSchedule" element={<ScheduleList />} />
        <Route path="/members" element={<Member />} />
        <Route path="/Testimonials" element={<ChairPersonGrid />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/Outstanding" element={<OutStandingReport />} />
        <Route path="/finance" element={<Profile />} />
        <Route path="/news" element={<News />} />
        <Route path="/notices" element={<Notices />} />
        <Route path="/about" element={<About />} />
        <Route path="/ohistory" element={<OrganizationHistory />} />
        <Route path="/committeemembers" element={<CommitteeMembers />} />
        <Route path="/downloads" element={<Download />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;
