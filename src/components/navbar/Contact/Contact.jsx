// src/components/Contact.jsx
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useStore from "../../Store/Store";
import { ApiService } from "../../Services/ApiServices";
import QR from "./QR";

function Contact({ contacts = [] }) {
  const { contactEntry } = ApiService;
  const { language, orgDetails } = useStore();
  const [phone, setPhone] = useState(null);
  const [email, setEmail] = useState(null);
  const [inputData, setInputData] = useState({
    orgId: orgDetails?.id || "",
    contactName: "",
    contactEmail: "",
    contactSubject: "",
    contactDescription: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputData((prev) => ({ ...prev, [name]: value }));
  };

  const submitContact = async () => {
    if (!inputData.contactName) return toast.error("Name is Required");
    if (!inputData.contactEmail) return toast.error("Email is Required");
    if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(inputData.contactEmail))
      return toast.error("Email should be valid");
    if (!inputData.contactSubject) return toast.error("Subject is Required");
    if (!inputData.contactDescription) return toast.error("Message is Required");
                                                                                 
    try {
      await contactEntry(inputData);
      setInputData({
        ...inputData,
        contactName: "",
        contactEmail: "",
        contactSubject: "",
        contactDescription: "",
      });
      toast.success("Contact Information Submitted Successfully");
    } catch (err) {
      console.log(err);
      toast.error(err?.response?.data || "Submission Failed");
    }
  };

  useEffect(() => {
    setPhone(contacts.find((c) => c.contactType === "Phone") || null);
    setEmail(contacts.find((c) => c.contactType === "Email") || null);
  }, [contacts]);

  return (
    <div className="py-12 bg-gray-50 min-h-screen w-full">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="space-y-6 bg-white p-6 rounded-xl shadow-md w-full">
            <h2 className="text-3xl font-bold text-sky-700 border-b border-blue-300 pb-2">
              {language === "English" ? "Contact" : "सम्पर्क"}
            </h2>
            <input
              type="text"
              name="contactName"
              placeholder={language === "English" ? "Name" : "नाम"}
              className="border border-gray-300 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-sky-600"
              value={inputData.contactName}
              onChange={handleChange}
            />
            <input
              type="email"
              name="contactEmail"
              placeholder={language === "English" ? "Email" : "इमेल"}
              className="border border-gray-300 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-sky-600"
              value={inputData.contactEmail}
              onChange={handleChange}
            />
            <input
              type="text"
              name="contactSubject"
              placeholder={language === "English" ? "Subject" : "विषय"}
              className="border border-gray-300 rounded-md p-3 w-full focus:outline-none focus:ring-2 focus:ring-sky-600"
              value={inputData.contactSubject}
              onChange={handleChange}
            />
            <textarea
              name="contactDescription"
              placeholder={language === "English" ? "Message" : "सन्देश"}
              className="border border-gray-300 rounded-md p-3 w-full resize-none focus:outline-none focus:ring-2 focus:ring-sky-600"
              rows="5"
              value={inputData.contactDescription}
              onChange={handleChange}
            />
            <button
              onClick={submitContact}
              className="bg-sky-600 hover:bg-sky-700 text-white px-5 py-3 rounded-md font-semibold transition w-full"
            >
              {language === "English" ? "Submit" : "सम्पर्क गर्नुहोस"}
            </button>
          </div>

          {/* Organization Info */}
          <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-md flex flex-col space-y-6 w-full">
            <h3 className="text-2xl font-semibold text-sky-700 border-b border-blue-300 pb-2">
              {language === "English" ? orgDetails.nameEnglish : orgDetails.nameNepali}
            </h3>
            <div className="flex flex-col md:flex-row md:space-x-8">
              {/* Left: Info and map */}
              <div className="flex-1 space-y-4">
                <ul className="text-sky-700 space-y-3 text-lg">
                  <li>
                    <strong>{language === "English" ? "Address:" : "ठेगाना:"}</strong>{" "}
                    {language === "English" ? orgDetails.addressEnglish : orgDetails.addressNepali}
                  </li>
                  <li>
                    <strong>{language === "English" ? "Phone:" : "फोन:"}</strong> {phone?.contactAddress || "-"}
                  </li>
                  <li>
                    <strong>{language === "English" ? "Email:" : "इमेल:"}</strong> {email?.contactAddress || "-"}
                  </li>
                </ul>

           {/* Static Google Map */}
<iframe
  src="https://maps.google.com/maps?q=26.686694653741835,87.99667127314878&z=15&output=embed"
  width="100%"
  height="300"
  className="border rounded mt-4"
  loading="lazy"
  title="Organization Location"
/>

              </div>

              {/* Right: QR Code */}
              <div className="mt-6 md:mt-0 flex-shrink-0 flex flex-col items-center justify-center bg-blue-100 rounded-lg p-6 shadow-inner w-full md:w-64">
                <h4 className="mb-4 text-sky-700 font-semibold text-center">
                  {language === "English" ? "Download Our App" : "हाम्रो एप डाउनलोड गर्नुहोस्"}
                </h4>
                <QR value={orgDetails.playstoreUrl || "https://play.google.com/store/apps"} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
