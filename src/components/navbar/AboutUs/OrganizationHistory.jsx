import { useEffect, useState } from "react";
import useStore from "../../Store/Store";
import { ApiService } from "../../Services/ApiServices";

export default function OrganizationHistory() {
  const { language, orgId } = useStore();
  const [history, setHistory] = useState([]);

  // Lightbox state
  const [lightboxImg, setLightboxImg] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const details = await ApiService.fetchOrganizationhistory(orgId);

        if (details?.aboutUsDetails && Array.isArray(details.aboutUsDetails)) {
          setHistory(details.aboutUsDetails);
        } else {
          setHistory([]);
        }
      } catch (err) {
        console.error("Error fetching org history:", err);
        setHistory([]);
      }
    };

    fetchData();
  }, [orgId]);

  return (
    <div className="p-6 bg-sky-50 min-h-screen">
      {/* Page Title */}
      <h1 className="text-3xl font-bold text-sky-700 border-b-4 border-sky-600 pb-2 mb-6">
        {language === "English" ? "Organization History" : "संस्थाको इतिहास"}
      </h1>

      {/* No Data */}
      {history.length === 0 && (
        <p className="text-sky-600 text-lg">No history data available.</p>
      )}

      {/* History List */}
      {history.map((item, idx) => (
        <div
          key={idx}
          className="bg-white shadow-lg rounded-2xl p-6 mb-10 border border-sky-200"
        >
          <h2 className="text-2xl font-semibold text-sky-700 mb-4">
            {language === "English" ? item.header : item.headerNp}
          </h2>

          <div
            className="prose prose-sky max-w-none text-gray-700 mb-6"
            dangerouslySetInnerHTML={{
              __html: language === "English" ? item.message : item.messageNp,
            }}
          />

          {/* Staff Section */}
          {item.aboutUsWithStaff?.length > 0 && (
            <>
              <h3 className="text-xl font-bold text-sky-700 mb-3">Staff Details</h3>

              {item.aboutUsWithStaff.map((staff, sIdx) => (
                <div
                  key={sIdx}
                  className="flex items-center gap-4 bg-sky-100 rounded-xl p-4 mb-4 border border-sky-300"
                >
                  {staff.imagUrl && (
                    <img
                      src={staff.imagUrl}
                      alt={staff.staffName}
                      className="w-20 h-20 rounded-full border-2 border-sky-600 object-cover"
                    />
                  )}
                                                                                   
                  <div>
                    <p className="text-lg font-bold text-sky-800">
                      {language === "English"
                        ? staff.staffName
                        : staff.staffNameNp}
                    </p>
                                           
                    <p className="text-sky-700">
                      {language === "English"
                        ? staff.staffDesignation
                        : staff.staffDesignationNp}
                    </p>

                    {staff.staffContactNumber1 && (
                      <p className="text-sky-600 font-medium">
                        📞 {staff.staffContactNumber1}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </>
          )}

          {/* Document Section */}
          {item.aboutUsDocs?.length > 0 && (
            <>
              <h3 className="text-xl font-bold text-sky-700 mb-3">Documents</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {item.aboutUsDocs.map((doc, dIdx) => (
                  <div
                    key={dIdx}
                    className="bg-sky-50 border border-sky-200 rounded-xl shadow-sm p-3 cursor-pointer"
                    onClick={() => setLightboxImg(doc.docUrl)}
                  >
                    <img
                      src={doc.docUrl}
                      alt={doc.originalFileName}
                      className="w-full h-52 object-cover rounded-lg border border-sky-300 hover:scale-105 transition-transform"
                    />
                                                                              
                    <p className="mt-2 text-sm font-medium text-sky-800 text-center">
                      {doc.originalFileName}
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      ))}

      {lightboxImg && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50"
          onClick={() => setLightboxImg(null)}
        >
          <div className="relative">
            {/* Close button */}
            <button
              className="absolute -top-10 right-0 text-white text-3xl font-bold"
              onClick={() => setLightboxImg(null)}
            >
              ✕
            </button>

            {/* Large image */}
            <img
              src={lightboxImg}
              className="max-h-[90vh] max-w-[90vw] rounded-lg shadow-2xl"
              alt="Preview"
            />
          </div>
        </div>
      )}
    </div>
  );
}
