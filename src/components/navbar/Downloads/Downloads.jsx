// src/components/Download.jsx
import React, { useEffect, useState } from "react";
import useStore from "../../Store/Store"; // zustand store
import { ApiService } from "../../Services/ApiServices";

function Download() {
  const { orgId, language } = useStore();
  const [downloadDocuments, setDownloadDocuments] = useState([]);

  const EngToNepNumber = (strNum) => {
    const nums = { 0: "०", 1: "१", 2: "२", 3: "३", 4: "४", 5: "५", 6: "६", 7: "७", 8: "८", 9: "९" };
    strNum = strNum.toString().replace(/,/g, "");
    return strNum
      .split("")
      .map((ch) => ([".", ",", "-", ":"].includes(ch) ? ch : nums[Number(ch)]))
      .join("");
  };

  const getDownloadDocuments = async () => {
    try {
      const response = await ApiService.fetchDownloads(orgId);
      setDownloadDocuments(response.messageWithImg ?? []);
    } catch (error) {
      console.error("Error fetching downloads:", error);
    }
  };

  useEffect(() => {
    if (orgId) getDownloadDocuments();
  }, [orgId]);

  // Force download
  const forceDownload = (url, filename) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = filename || "document.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="py-10 px-6 min-h-screen bg-gradient-to-b from-gray-100 to-gray-50">
      <h2 className="text-4xl font-extrabold text-center mb-10 text-gray-800 underline decoration-sky-500">
        {language === "English" ? "Download Documents" : "कागजात डाउनलोड गर्नुहोस्"}
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse rounded-xl shadow-lg bg-white overflow-hidden">
          <thead className="bg-gradient-to-r from-sky-600 to-sky-700 text-white">
            <tr>
              <th className="px-6 py-3 text-left uppercase tracking-wider">#</th>
              <th className="px-6 py-3 text-left uppercase tracking-wider">{language === "English" ? "Document Name" : "कागजातको नाम"}</th>
              <th className="px-6 py-3 text-center uppercase tracking-wider">{language === "English" ? "View" : "अवलोकन"}</th>
              <th className="px-6 py-3 text-center uppercase tracking-wider">{language === "English" ? "Download" : "डाउनलोड"}</th>
            </tr>
          </thead>
          <tbody>
            {downloadDocuments.length > 0 ? (
              downloadDocuments.map((doc, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-100 transition duration-300 cursor-pointer"
                >
                  <td className="px-6 py-4 font-semibold text-center text-gray-700">
                    {language === "English" ? index + 1 : EngToNepNumber(index + 1)}
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-800">
                    {language === "English" ? doc.header ?? doc.headerNp : doc.headerNp ?? doc.header}
                  </td>

                  {/* View Button */}
                  <td className="px-6 py-4 text-center">
                    {doc.documentWithNameList?.length > 0 ? (
                      <a
                        href={doc.documentWithNameList[0]?.docUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center p-3 bg-sky-600 hover:bg-sky-700 text-white rounded-xl shadow-lg transform hover:scale-110 transition duration-300"
                        title="View Document"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                      </a>
                    ) : (
                      <span className="italic text-gray-400">{language === "English" ? "No File" : "फाइल छैन"}</span>
                    )}
                  </td>

                  {/* Download Button */}
                  <td className="px-6 py-4 text-center">
                    {doc.documentWithNameList?.length > 0 ? (
                      <button
                        onClick={() =>
                          forceDownload(doc.documentWithNameList[0]?.docUrl, doc.documentWithNameList[0]?.docName || "document.pdf")
                        }
                        className="inline-flex items-center justify-center p-3 bg-sky-600 hover:bg-blue-600 text-white rounded-xl shadow-lg transform hover:scale-110 transition duration-300"
                        title="Download Document"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 12v8m0 0l-4-4m4 4l4-4M12 4v8"
                          />
                        </svg>
                      </button>
                    ) : (
                      <span className="italic text-gray-400">{language === "English" ? "No File" : "फाइल छैन"}</span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="text-center py-6 text-gray-500 font-medium">
                  {language === "English" ? "No File Available" : "डाउनलोड फाइल भेटियन"}...
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Download;
