import React, { useState } from "react";
import useStore from "../Store/Store";
import { ApiService } from "../Services/ApiServices";
import { getAxiosInstance } from "../Services/Axiosinstance";
import { endpoints } from "../Services/Endpoint";

function OutStandingReport() {
  const { orgId, language } = useStore();
  const { fetchOutStanding } = ApiService;

  const [report, setReport] = useState({});
  const [customerNo, setCustomerNo] = useState("");
  const [message, setMessage] = useState("");

  const EngToNepNumber = (strNum) => {
    const nums = {
      0: "०",
      1: "१",
      2: "२",
      3: "३",
      4: "४",
      5: "५",
      6: "६",
      7: "७",
      8: "८",
      9: "९",
    };
    strNum = strNum.toString().replace(/,/g, "");
    return strNum
      .split("")
      .map((ch) => {
        if (".,-:".includes(ch)) return ch;
        return nums[Number(ch)] || ch;
      })
      .join("");
  };

    const getOutStandingReport = async () => {
      try {
        const data = await fetchOutStanding(orgId, customerNo);
        if (!data || Object.keys(data).length === 0) {
          setReport({});
          setMessage(
            language === "English"
              ? "Customer Detail Not Found..."
              : "ग्राहक विवरण भेटिएन"
          );
        } else {
          setReport(data);
          setMessage("");
        }
      } catch (error) {
        setReport({});
        setMessage(
          language === "English"
            ? "Customer Detail Not Found..."
            : "ग्राहक विवरण भेटिएन"
        );
      }
    };
    
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customerNo) return;
    getOutStandingReport();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start p-6">
      <div className="bg-white shadow-lg rounded-lg max-w-md w-full p-8">
        <h2 className="text-3xl font-extrabold text-center mb-8 border-b-4 border-blue-900 pb-2 text-blue-900">
          {language === "English" ? "Outstanding Details" : "बक्यौता विवरण"}
        </h2>

        <form onSubmit={handleSubmit} className="flex space-x-3 mb-6 justify-center">
          <input
            type="text"
            placeholder={language === "English" ? "Customer No." : "ग्राहकको कोड"}
            value={customerNo}
            onChange={(e) => setCustomerNo(e.target.value)}
            className="flex-grow px-4 py-2 border-2 border-gray-300 rounded-md focus:outline-none focus:border-blue-700 transition"
          />
          <button
            type="submit"
            className="bg-sky-700 text-white px-5 py-2 rounded-md font-semibold hover:bg-blue-800 transition"
          >
            {language === "English" ? "Search" : "खोज्नुहोस"}
          </button>
        </form>

        {message && (
          <div className="text-center text-red-600 font-semibold mb-6">{message}</div>
        )}

        {report && Object.keys(report).length > 0 && (
          <div className="bg-gray-100 rounded-lg p-6 shadow-inner space-y-4">
            <h3 className="text-xl font-bold text-center text-blue-900">
              {language === "English" ? "Customer's Detail" : "ग्राहक विवरण"}
            </h3>

            <div className="flex justify-between">
              <span className="font-semibold text-gray-700">{language === "English" ? "Name:" : "नाम:"}</span>
              <span className="text-gray-900">
                {language === "English"
                  ? report.fullName
                  : report.fullNameNp || report.fullName}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="font-semibold text-gray-700">{language === "English" ? "Address:" : "ठेगाना:"}</span>
              <span className="text-gray-900">
                {language === "English"
                  ? report.address
                  : report.addressNp || report.address}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="font-semibold text-gray-700">
                {language === "English"
                  ? "Amount to be Paid:"
                  : "जम्मा भुक्तानी गर्ने रकम:"}
              </span>
              <span className="font-bold text-gray-900">
                {language === "English"
                  ? `Rs. ${report.totalPayable}`
                  : `रु. ${EngToNepNumber(report.totalPayable || 0)}`}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default OutStandingReport;
