// src/components/DownloadDetails.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useStore from "../../Store/Store"; // zustand store
import { ApiService } from "../../Services/ApiServices";

function DownloadDetails({ detailId, setDetailId }) {
  const { orgId, language } = useStore();
  const [downloadDocuments, setDownloadDocuments] = useState([]);

  // EngToNepNumber inside component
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
      console.error("Error fetching download documents:", error);
    }
  };

  useEffect(() => {
    if (orgId) getDownloadDocuments();
  }, [orgId]);

  // Filter documents for current detailId
  const currentDoc = downloadDocuments.find((doc) => doc.aboutUsId === detailId);

  return (
    <div className="py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold underline decoration-blue-600">
            {currentDoc
              ? language === "English"
                ? `${currentDoc.header ?? currentDoc.headerNp} - Download`
                : `${currentDoc.headerNp ?? currentDoc.header} - डाउनलोड`
              : ""}
          </h2>
          <Link onClick={() => setDetailId(null)} className="cursor-pointer">
            <img src="/assets/images/svgs/arrow-left.svg" alt="Back" className="w-6 h-6" />
          </Link>
        </div>
              
        <div className="overflow-x-auto">
          <table className="table-auto w-full border-collapse border border-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-4 py-2">{language === "English" ? "S.No" : "क्रम संख्या"}</th>
                <th className="border px-4 py-2">{language === "English" ? "Document Name" : "कागजातको नाम"}</th>
                <th className="border px-4 py-2">{language === "English" ? "Download" : "डाउनलोड"}</th>
              </tr>
            </thead>
            <tbody>
              {currentDoc && currentDoc.documentWithNameList?.length > 0 ? (
                currentDoc.documentWithNameList.map((doc, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="border px-4 py-2 text-center">
                      {language === "English" ? index + 1 : EngToNepNumber(index + 1)}
                    </td>
                      <td className="border px-4 py-2">
                      {language === "English" ? doc.docName ?? doc.docNameNp ?? "N/A" : doc.docNameNp ?? doc.docName ?? "नाम भेटियन"}
                    </td>
                    <td className="border px-4 py-2 text-center">
                      <a
                        href={doc.docUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="inline-block"
                      >
                        <img src="/assets/images/svgs/download.svg" alt="Download" className="w-6 h-6" />
                      </a>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="text-center font-semibold py-4">
                    {language === "English" ? "No File Available for Download" : "डाउनलोड फाइल भेटियन"}...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DownloadDetails;
