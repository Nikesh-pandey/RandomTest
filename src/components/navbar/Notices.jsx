import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ApiService } from "../Services/ApiServices";
import { Lightbox } from "yet-another-react-lightbox";
import { Thumbnails } from "yet-another-react-lightbox/plugins";
import useStore from "../Store/Store";

function Notices(props) {
  const { orgId, language } = useStore();
  const { fetchNoticeUpdates } = ApiService;
  const navigate = useNavigate();
  const location = useLocation();

  // Extract noticeId from URL query params
  const queryParams = new URLSearchParams(location.search);
  const noticeDetailId = queryParams.get("noticeId");

  const [noticeList, setNoticeList] = useState([]);
  const [activeNotice, setActiveNotice] = useState(null);
  const [open, setOpen] = useState(false);
  const [slides, setSlides] = useState([]);
        
  const EngToNepNumber = (strNum) => {
    let nums = {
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
      .map((ch) => ([".", ",", "-", ":"].includes(ch) ? ch : nums[Number(ch)]))
      .join("");
  };

  const getNoticeList = async () => {
    try {
      const response = await fetchNoticeUpdates(orgId);
      // console.log("checking notice",response);
      setNoticeList(response.aboutUsNewsAndImg ?? []);
      // If no noticeId in URL, set first item active
      if (!noticeDetailId && response.aboutUsNewsAndImg?.length > 0) {
        setActiveNotice(response.aboutUsNewsAndImg[0]);
        navigate(`/notices?noticeId=${response.aboutUsNewsAndImg[0].newsId}`, {
          replace: true,
        });
      }
    } catch (error) {
      console.error("Error fetching notices:", error);
    }
  };

  // Update active notice based on URL param or sidebar click
  useEffect(() => {
    if (noticeList.length === 0) return;

    if (noticeDetailId) {
      const found = noticeList.find(
        (notice) => String(notice.newsId) === String(noticeDetailId)
      );
      if (found) setActiveNotice(found);
      else setActiveNotice(null);
    } else {
      setActiveNotice(noticeList[0]);
    }
  }, [noticeDetailId, noticeList]);

  // Load notice list on mount or when orgId changes
  useEffect(() => {
    if (props.noticeList && props.noticeList.length > 0) {
      setNoticeList(props.noticeList);
    } else if (orgId) {
      getNoticeList();
    }
  }, [orgId, props.noticeList]);

  // When clicking sidebar, update active notice & URL
  const getActiveTab = (index) => {
    const selected = noticeList[index];
    setActiveNotice(selected);
    navigate(`/notices?noticeId=${selected.newsId}`);
  };

  const parseHtmlToView = (str) => ({ __html: str });

  const handleViewSlides = (galleryImages) => {
    const images = galleryImages.map((src) => ({
      src,
      alt: "image",
      width: 3840,
      height: 2560,
    }));
    setSlides(images);
    setOpen(true);
  };

  // Filter gallery images to exclude main imageUrl
  const galleryImages =
    activeNotice?.galleryUrls?.filter(
      (img) => img !== activeNotice.imageUrl && img !== "n/a"
    ) || [];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {window.location.pathname === "/notices" ? (
        <>
          {noticeList.length > 0 ? (
            <>
              <h2 className="text-3xl font-bold text-center mb-8 text-sky-700">
                {language === "English" ? "Notices" : "सुचना/गतिविधि"}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                {/* Sidebar */}
                <div className="col-span-1 space-y-3 border-r pr-4 max-h-[75vh] overflow-y-auto">
                  {noticeList.map((data, index) => (
                    <button
                      key={index}
                      onClick={() => getActiveTab(index)}
                      className={`block text-left w-full px-4 py-2 rounded-lg transition-colors duration-200 ${
                        activeNotice?.newsId === data.newsId
                          ? "bg-sky-600 text-white shadow-lg"
                          : "hover:bg-sky-100"
                      }`}
                    >
                      {language === "English"
                        ? data.header ?? data.headerNp
                        : data.headerNp ?? data.header}
                    </button>
                  ))}
                </div>

                {/* Main content */}
                <div className="col-span-4 bg-white rounded-3xl p-8 shadow-lg">
                  {activeNotice ? (
                    <>
                      {/* Main image */}
                      {activeNotice.imageUrl && activeNotice.imageUrl !== "n/a" ? (
                        <img
                          src={activeNotice.imageUrl}
                          alt="notice"
                          className="w-full max-h-96 object-cover rounded-3xl mb-8 shadow-md"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-64 bg-gray-200 rounded-3xl mb-8 flex items-center justify-center text-gray-400 italic">
                          {language === "English"
                            ? "No Image Available"
                            : "छवि उपलब्ध छैन"}
                        </div>
                      )}

                      <h3 className="text-4xl font-extrabold mb-6 text-sky-800 leading-tight">
                        {language === "English"
                          ? activeNotice.headerEn ?? activeNotice.header
                          : activeNotice.headerNp ?? activeNotice.header}
                      </h3>

                      <div
                        className="prose prose-sky max-w-none text-gray-700 mb-10"
                        dangerouslySetInnerHTML={parseHtmlToView(
                          (
                            language === "English"
                              ? activeNotice.message ?? activeNotice.messageNp
                              : activeNotice.messageNp ?? activeNotice.message
                          ).replace(/<p><br><\/p>/g, "")
                        )}
                      ></div>
                      {/* Related Images Gallery */}
                      {galleryImages.length > 0 && (
                        <div>
                          <h4 className="text-2xl font-semibold text-sky-700 mb-6 text-center">
                            {language === "English"
                              ? "Related Images"
                              : "सम्बन्धित चित्रहरू"}
                          </h4>
                          <div className="flex space-x-6 overflow-x-auto scrollbar-thin scrollbar-thumb-sky-600 scrollbar-track-gray-200 p-3 rounded-xl border border-gray-300 cursor-pointer">
                            {galleryImages.map((img, i) => (
                              <img
                                key={i}
                                src={img}
                                alt={`gallery-${i}`}
                                className="w-44 h-28 rounded-xl object-cover shadow hover:scale-105 transition-transform"
                                onClick={() => handleViewSlides(galleryImages)}
                                loading="lazy"
                              />
                            ))}
                          </div>

                          <Lightbox
                            open={open}
                            close={() => setOpen(false)}
                            slides={slides}
                            plugins={[Thumbnails]}
                            carousel={{ finite: true }}
                          />
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="text-center text-gray-500 italic py-16 border rounded-lg">
                      {language === "English"
                        ? "Notice Not Found"
                        : "सुचना भेटिएन"}
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="text-center text-gray-500 border rounded p-6 italic">
              {language === "English"
                ? "Notices Not Found"
                : "सुचना/गतिविधि भेटियन"}
            </div>
          )}
        </>
      ) : (
        // Sidebar mode (like homepage widget)
        <div className="w-full md:w-1/2">
          <h2 className="text-2xl font-bold mb-6 text-sky-700">
            {language === "English" ? "Notices" : "सुचना/गतिविधि"}
          </h2>
          {noticeList.length > 0 ? (
            <div className="max-h-[520px] overflow-y-auto border rounded-lg p-4 space-y-5 shadow-sm">
              {noticeList.map((data, index) => (
                <div
                  key={index}
                  className="bg-white shadow p-4 rounded-lg hover:bg-sky-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-sky-800 mb-2">
                    <Link
                      to={`/notices?noticeId=${data.newsId}`}
                      className="no-underline hover:underline"
                    >
                      {language === "English"
                        ? data.header ?? data.headerNp
                        : data.headerNp ?? data.header}
                    </Link>
                  </h3>
                  <p className="text-sm text-gray-500">
                    {language === "English"
                      ? data.newsDateEn ?? data.newsDate
                      : EngToNepNumber(data.newsDate)}{" "}
                    &nbsp;
                    {language === "English"
                      ? data.newsTime ?? data.newsTime
                      : EngToNepNumber(data.newsTime.split(" ")[0]) +
                        " " +
                        data.newsTime
                          .split(" ")[1]
                          .replace("AM", "बिहान")
                          .replace("PM", "बेलुका")}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 border rounded p-6 italic">
              {language === "English"
                ? "Notices Not Found"
                : "सुचना/गतिविधि भेटियन"}
            </div>
          )}
          {noticeList.length > 0 && (
            <div className="mt-6 flex justify-center">
              <Link to="/notices">
                <button className="bg-sky-600 text-white px-6 py-2 rounded-lg hover:bg-sky-700 transition">
                  {language === "English" ? "View All" : "सबै हेर्नुहोस्"}
                </button>
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
export default Notices;
