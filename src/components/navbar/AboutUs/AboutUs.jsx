import React, { useEffect, useState } from "react";
import useStore from "../../Store/Store";
import { ApiService } from "../../Services/ApiServices";

function About() {
  const { orgId, language } = useStore();
  const [aboutUsData, setAboutUsData] = useState([]);
  const [showFull, setShowFull] = useState(false);

  const getAboutUs = async () => {
    try {
      const response = await ApiService.fetchAboutUs(orgId);
      console.log("checking",response);
      const data = response.aboutUsDetails;
      if (data && data.length > 0) setAboutUsData([data[0]]);
      else setAboutUsData([]);
    } catch (error) {
      console.error("Error fetching About Us:", error);
    }
  };

  const parseHtmlToView = (str) => ({ __html: str });

  useEffect(() => {
    if (orgId) getAboutUs();
  }, [orgId]);

  return (
    <section className="py-12 bg-sky-50">
      <div className="w-full px-6 md:px-10 mx-auto px-4">
        {aboutUsData.length > 0 &&
          aboutUsData.map((data, index) => {
            const header =
              language === "English"
                ? data.header ?? data.headerNp
                : data.headerNp ?? data.header;

            const message =
              language === "English"
                ? data.message ?? data.messageNp
                : data.messageNp ?? data.message;

            return (
              <div
                key={index}
                className="
                  flex flex-col md:flex-row
                  bg-white 
                  rounded-3xl 
                  shadow-xl 
                  overflow-hidden 
                  w-full 
                  hover:shadow-2xl 
                  transition-all 
                  cursor-pointer
                "
                onClick={() => setShowFull(!showFull)}
              >
                {/* Left Image */}
                <div className="md:w-1/3 w-full h-56 md:h-auto overflow-hidden">
                  <img
                    src={data.image?.trim() || "/assets/images/image.jpg"}
                    alt="About Us"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>

                {/* Right Content */}
                <div className="md:w-2/3 w-full p-8 flex flex-col justify-center">
                  <h2 className="text-3xl font-bold text-sky-800 mb-2">
                    {language === "English" ? "About Us" : "हाम्रो बारेमा"}
                  </h2>

                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {header}
                  </h3>

                  <div
                    className={`text-gray-700 prose max-w-none leading-relaxed text-sm md:text-base ${
                      !showFull ? "line-clamp-5" : ""
                    }`}
                    dangerouslySetInnerHTML={parseHtmlToView(message)}
                  />

                  {!showFull && (
                    <button
                      className="mt-3 text-sky-600 font-semibold hover:underline text-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowFull(true);
                      }}
                    >
                      {language === "English" ? "Read More" : "पूरा पढ्नुहोस्"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
      </div>
    </section>
  );
}

export default About;
