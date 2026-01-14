import React, { useEffect, useState } from "react";
import useStore from "../Store/Store";
import { ApiService } from "../Services/ApiServices";

function EngToNepNumber(strNum) {
  let nums = { 0: "०", 1: "१", 2: "२", 3: "३", 4: "४", 5: "५", 6: "६", 7: "७", 8: "८", 9: "९" };
  strNum = strNum.toString().replace(/,/g, "");
  return strNum.split("").map((ch) => (nums[Number(ch)] ?? ch)).join("");
}

function EngToNepDay(strDay) {
  const days = {
    Sunday: "आइतवार",
    Monday: "सोमवार",
    Tuesday: "मंगलवार",
    Wednesday: "बुधवार",
    Thursday: "बिहिवार",
    Friday: "शुक्रवार",
    Saturday: "शनिवार",
  };
  return strDay.split(" ").map((ch) => days[ch] ?? ch).join(" ");
}

function EngToNepTimeOfDay(strTime) {
  const times = { Morning: "बिहान", Afternoon: "दिउँसो", Evening: "साँझ" };
  return strTime.split(" ").map((ch) => times[ch] ?? ch).join(" ");
}

function ScheduleList() {
  const { language, orgId } = useStore();
  const { fetchScheduleList } = ApiService;

  const [scheduleList, setScheduleList] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const getSchedule = async () => {
    setLoading(true);
    try {
      const response = await fetchScheduleList(orgId);
      setScheduleList(response.masterList || []);
      setActiveIndex(0);
    } catch (err) {
      console.log("Error fetching schedule", err);
      setScheduleList([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (orgId) getSchedule();
  }, [orgId]);

  const activeArray = scheduleList[activeIndex];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8 underline decoration-sky-700 text-sky-700">
        {language === "English" ? "Water Distribution Schedule" : "पानी बितरण तालिका"}
      </h2>

      {loading ? (
        <div className="text-center text-sky-700 font-semibold text-lg">Loading...</div>
      ) : scheduleList.length > 0 ? (
        <div className="flex flex-col md:flex-row gap-6">
          {/* Tabs */}
          <div className="w-full md:w-1/5 flex flex-col border-r border-sky-300 rounded-md shadow-inner">
            {scheduleList.map((data, index) => (
              <button
                key={index}
                className={`text-left py-3 px-5 transition-colors duration-200 rounded-r-lg hover:bg-sky-100 focus:outline-none ${
                  activeIndex === index ? "bg-sky-200 font-semibold text-sky-900" : "text-sky-700"
                }`}
                onClick={() => setActiveIndex(index)}
              >
                {language === "English"
                  ? data.scheduleName ?? data.scheduleNameNp
                  : data.scheduleNameNp ?? data.scheduleName}{" "}
                ({language === "English" ? data.weekCount : EngToNepNumber(data.weekCount)})
              </button>
            ))}
          </div>

          <div className="flex-1 space-y-6">
            {activeArray ? (
              Object.keys(activeArray.scheduleDetailList).length > 0 ? (
                Object.keys(activeArray.scheduleDetailList).map((key, idx) => (
                  <table
                    key={idx}
                    className="w-full border border-sky-300 rounded-md shadow-sm text-sm"
                  >
                    <tbody>
                      <tr className="bg-sky-100">
                        <th className="border border-sky-300 p-3 font-semibold text-sky-800 select-none">
                          {language === "English" ? "Source" : "श्रोत"}
                        </th>
                        <td className="border border-sky-300 p-3">
                          {language === "English"
                            ? activeArray.scheduleDetailList[key][0].secSource ??
                              activeArray.scheduleDetailList[key][0].secSourceNp
                            : activeArray.scheduleDetailList[key][0].secSourceNp ??
                              activeArray.scheduleDetailList[key][0].secSource}
                        </td>
                      </tr>

                      <tr className="bg-sky-50">
                        <th className="border border-sky-300 p-3 font-semibold text-sky-800 select-none">
                          {language === "English" ? "Day Part" : "दिनको भाग"}
                        </th>
                        <td className="border border-sky-300 p-3">
                          {language === "English" ? key : EngToNepTimeOfDay(key)}
                        </td>
                      </tr>
                      
                      {activeArray.scheduleDetailList[key].map((item, i) => (
                        <tr
                          key={i}
                          className={i % 2 === 0 ? "bg-white" : "bg-sky-50"}
                        >
                          <td className="border border-sky-300 p-3 font-medium">
                            {language === "English"
                              ? item.weekDay ?? EngToNepDay(item.weekDay)
                              : EngToNepDay(item.weekDay) ?? item.weekDay}
                          </td>
                          <td className="border border-sky-300 p-3 font-semibold">
                            {language === "English"
                              ? `${item.fromTime} - ${item.toTime}`
                              : `${EngToNepNumber(item.fromTime)} - ${EngToNepNumber(item.toTime)}`}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ))
              ) : (
                <div className="p-4 border border-red-400 rounded bg-red-100 text-center font-bold text-lg text-red-700">
                  {language === "English" ? "Schedule Not Found" : "बितरण तालिका भेटियन"}...
                </div>
              )
            ) : (
              <div className="p-4 border border-red-400 rounded bg-red-100 text-center font-bold text-lg text-red-700">
                {language === "English" ? "Water Schedule Not Found" : "पानी बितरण तालिका भेटियन"}...
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="text-center text-gray-500 font-medium">No schedules available.</div>
      )}
    </div>
  );
}

export default ScheduleList;
