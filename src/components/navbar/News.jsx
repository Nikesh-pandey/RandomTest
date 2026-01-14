import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ApiService } from "../Services/ApiServices";
import { Lightbox } from "yet-another-react-lightbox";
import { Thumbnails } from "yet-another-react-lightbox/plugins";
import useStore from "../Store/Store";

function News(props) {
  const { orgId, language } = useStore();
  const { fetchNewsUpdates } = ApiService;

  const location = useLocation();
  const navigate = useNavigate();

  // Parse newsId from query params (e.g. /news?newsId=71457)
  const getNewsIdFromQuery = () => {
    const params = new URLSearchParams(location.search);
    return params.get("newsId");
  };

  const newsDetailId = getNewsIdFromQuery();

  const [newsList, setNewsList] = useState([]);
  const [activeArray, setActiveArray] = useState(null);
  const [open, setOpen] = useState(false);
  const [slides, setSlides] = useState([]);
  const [splicedNews, setSplicedNews] = useState([]);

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
      .map((ch) => (nums[ch] !== undefined ? nums[ch] : ch))
      .join("");
  };

  const getNewsList = async () => {
    try {
      const response = await fetchNewsUpdates(orgId || "news");
      const newsData = response.aboutUsNewsAndImg || [];
      console.log("checking",response.data);
      setNewsList(newsData);

      // If no newsId in URL, default to first item
      if (!newsDetailId && newsData.length > 0) {
        setActiveArray(newsData[0]);
      }
    } catch (error) {
      console.error("Error fetching news:", error);
    }
  };

  // Update active news item whenever newsList or newsDetailId changes
  useEffect(() => {
    if (newsList.length === 0) return;

    if (newsDetailId) {
      const found = newsList.find(
        (news) => String(news.newsId) === String(newsDetailId)
      );
      if (found) setActiveArray(found);
      else setActiveArray(null); // No match found
    } else {
      setActiveArray(newsList[0]);
    }
  }, [newsList, newsDetailId]);
 
  useEffect(() => {
    if (props.newsList?.length > 0) {
      setNewsList(props.newsList);
    } else if (orgId) {
      getNewsList();
    }
  }, [orgId, props.newsList]);

  // When clicking on a sidebar news item, update the URL query param
  const onClickNewsItem = (news) => {
    setActiveArray(news);
    navigate(`?newsId=${news.newsId}`, { replace: false });
  };

  const parseHtmlToView = (str) => ({ __html: str });

  useEffect(() => {
    if (activeArray) {
      const filteredList = newsList
        .filter((news) => news.newsId !== activeArray.newsId)
        .slice(0, 3);
      setSplicedNews(filteredList);
    }
  }, [newsList, activeArray]);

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

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {window.location.pathname === "/news" ? (
        <>
          {newsList.length > 0 ? (
            <div>
              <h2 className="text-3xl font-extrabold text-center mb-10 text-sky-700">
                {language === "English" ? "News" : "समाचार"}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                {/* Sidebar */}
                <div className="col-span-1 border-r border-gray-200 pr-4 sticky top-24 h-[calc(100vh-6rem)] overflow-y-auto">
                  {newsList.map((data, index) => (
                    <button
                      key={index}
                      onClick={() => onClickNewsItem(data)}
                      className={`block w-full text-left px-3 py-2 rounded-md transition 
                        ${
                          activeArray?.newsId === data.newsId
                            ? "bg-sky-600 text-white font-semibold shadow"
                            : "hover:bg-sky-100 text-sky-900"
                        }`}
                    >
                      {language === "English"
                        ? data.header ?? data.headerNp
                        : data.headerNp ?? data.header}
                    </button>
                  ))}
                </div>
                {/* Main content */}
                <div className="col-span-4 bg-white rounded-lg shadow-lg p-8">
                  {activeArray ? (
                    <>
                      {activeArray.imageUrl && activeArray.imageUrl !== "n/a" && (
                        <img
                          src={activeArray.imageUrl}
                          alt="news"
                          className="w-full h-72 md:h-96 object-cover rounded-lg mb-6 shadow-md"
                        />
                      )}
                      <h3 className="text-2xl font-bold mb-4 text-sky-800">
                        {language === "English"
                          ? activeArray.header ?? activeArray.headerNp
                          : activeArray.headerNp ?? activeArray.header}
                      </h3>
                      <div
                        className="prose max-w-none text-gray-700 leading-relaxed"
                        dangerouslySetInnerHTML={parseHtmlToView(
                          (
                            language === "English"
                              ? activeArray.message ?? activeArray.messageNp
                              : activeArray.messageNp ?? activeArray.message
                          ).replace(/<p><br><\/p>/g, "")
                        )}
                      ></div>

                      {/* Related images */}
                      {activeArray.galleryUrls?.length > 0 && (
                        <div className="mt-10">
                          <h4 className="text-center font-semibold text-sky-700 mb-4">
                            {language === "English"
                              ? "Related Images"
                              : "सम्बन्धित चित्रहरू"}
                          </h4>
                          <div
                            className="cursor-pointer border border-gray-300 rounded-lg p-2 w-44 mx-auto shadow-sm hover:shadow-lg transition"
                            onClick={() =>
                              handleViewSlides(activeArray.galleryUrls)
                            }
                          >
                            <img
                              src={
                                activeArray.galleryUrls[0] ||
                                "/assets/images/image.jpg"
                              }
                              alt="gallery"
                              className="w-full h-32 object-cover rounded-lg"
                            />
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
                    <div className="text-center text-gray-500 text-lg font-medium py-20">
                      {language === "English" ? "News Not Found" : "समाचार भेटियन"}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500 border rounded p-6 text-lg font-medium">
              {language === "English" ? "News Not Found" : "समाचार भेटियन"}
            </div>
          )}
        </>
      ) : (
        // Sidebar mode for homepage
        <div className="w-full md:w-1/2">
          <h2 className="text-2xl font-bold mb-6 text-sky-700">
            {language === "English" ? "News" : "समाचार"}
          </h2>
          {newsList.length > 0 ? (
            <div className="max-h-[520px] overflow-y-auto border rounded-lg p-4 space-y-5 bg-white shadow-md">
              {newsList.map((data, index) => (
                <div
                  key={index}
                  className="hover:bg-sky-50 p-3 rounded cursor-pointer transition"
                >
                  <h3 className="text-lg font-semibold text-sky-900 mb-1">
                    <Link to={`/news-detail/${data.newsId}`}>
                      {language === "English"
                        ? data.header ?? data.headerNp
                        : data.headerNp ?? data.header}
                    </Link>
                  </h3>
                  <p className="text-sm text-gray-600 font-mono select-text">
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
            <div className="text-center text-gray-500 border rounded p-6 text-lg font-medium">
              {language === "English" ? "News Not Found" : "समाचार भेटियन"}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default News;
