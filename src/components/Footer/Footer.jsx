import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useStore from "../Store/Store";
import { ApiService } from "../Services/ApiServices";
import { FiPhone, FiMail } from "react-icons/fi";

function Footer() {
  const { orgDetails, language, orgId } = useStore();
  const [phone, setPhone] = useState(null);
  const [email, setEmail] = useState(null);
  const [paymentGateways, setPaymentGateways] = useState([]);
  // console.log("Checking orgDetails in footer",orgDetails);
  useEffect(() => {
    if (orgDetails?.contactList && orgDetails.contactList.length > 0) {
      setPhone(orgDetails.contactList.find((item) => item.contactType === "Phone"));
      setEmail(orgDetails.contactList.find((item) => item.contactType === "Email"));
    }
  }, [orgDetails]);

  useEffect(() => {
    const fetchPayment = async () => {
      try {
        const res = await ApiService.fetchPaymentGatewatDetails(orgId);
        // console.log("Payment Gateway Details:", res);
        if (res?.paymentGateWayDetail) {
          setPaymentGateways(res.paymentGateWayDetail);
        }
      } catch (err) {
        console.error("Error fetching payment gateways:", err);
      } 
    };
    if (orgId) fetchPayment();
  }, [orgId]);
// console.log("Checking orgDetails",orgDetails);
  const languageStatus = language === "English" ? "en" : "np";

  return (
    <>
      <footer className="site-footer bg-sky-700 text-white">
        <div className="container mx-auto py-8 px-4"> 
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">

            {/* Payment Gateways */}
            <div>
              <h5 className="site-footer-title mb-3 font-bold text-lg">
                {languageStatus === "en" ? "Payment Gateways" : "भुक्तानी सेवा"}
              </h5>
              <div className="flex flex-wrap gap-4">
                {paymentGateways.length > 0 ? (
                  paymentGateways.map((pg, index) => (
                    <a
                      key={index}
                      href={pg.payementGateWayURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center text-center transition transform hover:scale-105"
                    >
                      <img
                        src={pg.paymentGatewayLogo}
                        alt={pg.paymentGateWayShortName}
                        className="h-10 w-auto object-contain rounded shadow-sm bg-white p-1"
                      />
                      <span className="mt-1 text-sm">
                        {languageStatus === "en"
                          ? pg.paymentGateWayShortName
                          : pg.paymentGateWayShortNameNp}
                      </span>
                    </a>
                  ))
                ) : (
                  <p className="text-gray-200 text-sm">
                    {languageStatus === "en" ? "No Payment Gateway Found" : "भुक्तानी सेवा उपलब्ध छैन"}
                  </p>
                )}
              </div>
            </div>

            {/* Organization Info */}
            <div>
              <ul className="footer-menu space-y-2">
                <li className="font-semibold text-lg">
                  {languageStatus === "en"
                    ? orgDetails?.nameEnglish ?? orgDetails?.nameNepali
                    : orgDetails?.nameNepali ?? orgDetails?.nameEnglish}
                </li>
                <li>
                  {languageStatus === "en"
                    ? orgDetails?.addressEnglish ?? orgDetails?.addressNepali
                    : orgDetails?.addressNepali ?? orgDetails?.addressEnglish}
                </li>
              </ul>
            </div>

            {/* Links */}
            <div>
              <h5 className="site-footer-title mb-3 font-bold text-lg">
                {languageStatus === "en" ? "Links" : "लिङ्क"}
              </h5>
              <ul className="footer-menu space-y-2">
                <li>
                  <a href="/about" className="footer-menu-link hover:underline">
                    {languageStatus === "en" ? "Organization Information" : "संस्थाको जानकारी"}
                  </a>
                </li>
                <li>
                  <a href="/news" className="footer-menu-link hover:underline">
                    {languageStatus === "en" ? "News & Notices" : "सुचना/गतिविधि"}
                  </a>
                </li>
                <li>
                  <a href="/contact" className="footer-menu-link hover:underline">
                    {languageStatus === "en" ? "Contact" : "सम्पर्क"}
                  </a>
                </li>
              </ul>
            </div>

            {/* Other Links */}
            <div>
              <h5 className="site-footer-title mb-3 font-bold text-lg">
                {languageStatus === "en" ? "Other Links" : "अतिरित्त लिङ्क"}
              </h5>
              <ul className="footer-menu space-y-2">
                <li>
                  <a
                    href="http://www.mowss.gov.np/"
                    target="_blank"
                    className="footer-menu-link hover:underline"
                  >
                    {languageStatus === "en" ? "Ministry of Water Supply" : "खानेपानी मन्त्रालय"}
                  </a>
                </li>
                <li>
                  <a
                    href="http://www.nwsc.gov.np/"
                    target="_blank"
                    className="footer-menu-link hover:underline"
                  >
                    {languageStatus === "en" ? "Department of Water Supply" : "खानेपानी बिभाग"}
                  </a>
                </li>
                <li>
                  <a
                    href="http://www.tdf.org.np/"
                    target="_blank"
                    className="footer-menu-link hover:underline"
                  >
                    {languageStatus === "en" ? "Municipal Development Fund" : "नगर विकास कोष"}
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact & Map */}
            <div>
              <h5 className="site-footer-title mb-3 font-bold text-lg">
                {languageStatus === "en" ? "Contact" : "सम्पर्क"}
              </h5>

              {/* Phone */}
              {phone?.contactAddress && (
                <p className="flex items-center mb-2">
                  <i className="bi-telephone me-2"></i>
                  <a href={`tel:${phone.contactAddress}`} className="hover:underline">
                    {phone.contactAddress}
                  </a>
                </p>
              )}

              {/* Email */}
              {email?.contactAddress && (
                <p className="flex items-center mb-2">
                  <i className="bi-envelope me-2"></i>
                  <a href={`mailto:${email.contactAddress}`} className="hover:underline">
                    {email.contactAddress}
                  </a>
                </p>
              )}

{/* Address */}
<p className="flex flex-col mt-2">
  <i className="bi-geo-alt me-2"></i>
  {languageStatus === "en" ? orgDetails.nameEnglish : orgDetails.nameNepali}
  <br />
  {languageStatus === "en" ? orgDetails.addressEnglish : orgDetails.addressNepali}
</p>

{/* Contact Section */}
<div className="contact-section mt-4">
  {/* Phone */}
  <p className="flex items-center text-lg mb-2">
    <FiPhone className="text-sky-300 text-xl me-2" />
    <a href="tel:023-465642" className="hover:underline">
      023-465642
    </a>
  </p>

  {/* Email */}
  <p className="flex items-center text-lg">
    <FiMail className="text-sky-300 text-xl me-2" />
    <a href="mailto:saniarjunkhanepani@gmail.com" className="hover:underline">
      saniarjunkhanepani@gmail.com
    </a>
  </p>
</div>


              {/* Map */}
       {/* {orgDetails?.mapLink &&
  orgDetails.mapLink.startsWith("http") && ( // only render if it's a proper URL
    <div className="mt-4 w-full rounded overflow-hidden shadow-lg">
      <iframe
        src={orgDetails.mapLink}
        width="100%"
        height="150"
        className="border-0 w-full"
        loading="lazy"
        title="Organization Location"
      />
    </div>
)} */}

            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="site-footer-bottom bg-sky-700 py-2 mt-6"> {/* Reduced padding */}
          <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 items-center text-center md:text-left">
            <p>
              &copy; {new Date().getFullYear()}{" "}
              {languageStatus === "en"
                ? `All Rights Reserved ${orgDetails?.nameEnglish ?? ""}`
                : `${orgDetails?.nameNepali ?? ""} | सम्पूर्ण अधिकार सुरक्षित`}
            </p>

            <ul className="flex justify-center space-x-4">
              <li>
                <a
                  href={orgDetails?.twitterUrl}
                  target="_blank"
                  className="bi-twitter text-xl hover:text-sky-400"
                ></a>
              </li>
              <li>
                <a
                  href={orgDetails?.facebookUrl}
                  target="_blank"
                  className="bi-facebook text-xl hover:text-sky-400"
                ></a>
              </li>
              <li>
                <a
                  href={orgDetails?.linkedInUrl}
                  target="_blank"
                  className="bi-linkedin text-xl hover:text-sky-400"
                ></a>
              </li>
              <li>
                <a
                  href={orgDetails?.youtubeUrl}
                  target="_blank"
                  className="bi-youtube text-xl hover:text-sky-400"
                ></a>
              </li>
            </ul>

            <p>
              {languageStatus === "en" ? "Designed and Developed By: " : "व्यबसाईट निर्माता : "}
              <a
                href="https://diyalotech.com/"
                target="_blank"
                className="hover:underline"
              >
                {languageStatus === "en" ? "Diyalo Technologies" : "दियालो टेक्नोलोजी"}
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Custom CSS if any */}
      <style type="text/css">{orgDetails?.customCss}</style>
    </>
  );
}

export default Footer;
