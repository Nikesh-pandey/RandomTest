import React, { useEffect, useState } from "react";
import useStore from "../Store/Store"; // zustand
import { ApiService } from "../Services/ApiServices";

function MeterScheduleList() {
  const orgId = useStore((state) => state.orgId);
  const language = useStore((state) => state.language);
  const { fetchReadingScheduleList } = ApiService;

  const [scheduleList, setScheduleList] = useState([]);

  const engToNepNumber = (strNum) => {
    const nums = { 0: "०", 1: "१", 2: "२", 3: "३", 4: "४", 5: "५", 6: "६", 7: "७", 8: "८", 9: "९" };
    return strNum.toString().split("").map(ch => (nums[ch] !== undefined ? nums[ch] : ch)).join("");
  };

  const getSchedule = async () => {
    try {
      const schedule = await fetchReadingScheduleList(orgId);
      setScheduleList(schedule || []);
    } catch (error) {
      console.log("Error fetching schedule:", error.message);
      setScheduleList([]);
    }
  };

  useEffect(() => {
    if (orgId) getSchedule();
  }, [orgId]);

  return (
    <div className="p-6 max-w-5xl mx-auto bg-white rounded-3xl shadow-lg border border-sky-300 mt-5">
      <h2 className="text-3xl font-extrabold text-center mb-8 text-sky-700">
        <span className="border-b-4 border-sky-700 pb-2">
          {language === "English" ? "Meter Reading Schedule" : "रिडिङ्ग तालिका"}
        </span>
      </h2>

      <div className="overflow-x-auto rounded-lg shadow-sm border border-sky-300">
        <table className="min-w-full text-left border-collapse">
          <thead className="bg-sky-100">
            <tr>
              <th className="border border-sky-300 px-5 py-3 text-sky-700 font-semibold select-none">#</th>
              <th className="border border-sky-300 px-5 py-3 text-sky-700 font-semibold select-none">
                {language === "English" ? "Area" : "क्षेत्र"}
              </th>
              <th className="border border-sky-300 px-5 py-3 text-sky-700 font-semibold select-none">
                {language === "English" ? "Day of Month" : "महिना को दिन"}
              </th>
              <th className="border border-sky-300 px-5 py-3 text-sky-700 font-semibold select-none">
                {language === "English" ? "Reading By" : "रिडिङ्ग गर्ने व्यक्ति"}
              </th>
            </tr>
          </thead>
          <tbody>
            {scheduleList.length > 0 ? (
              scheduleList.map((data, index) => (
                <tr
                  key={index}
                  className="hover:bg-sky-50 transition-colors duration-200 cursor-default"
                >
                  <td className="border border-sky-300 px-5 py-3 font-medium">
                    {language === "English" ? index + 1 : engToNepNumber(index + 1)}
                  </td>
                  <td className="border border-sky-300 px-5 py-3">
                    {language === "English" ? data.zone ?? data.zoneNp : data.zoneNp ?? data.zone}
                  </td>
                  <td className="border border-sky-300 px-5 py-3">
                    {language === "English" ? data.dayOfMonth : engToNepNumber(data.dayOfMonth)}
                  </td>
                  <td className="border border-sky-300 px-5 py-3">
                    {data.meterReaders?.trim() !== ""
                      ? language === "English"
                        ? data.meterReadersEn ?? data.meterReaders
                        : data.meterReaders
                      : language === "English"
                      ? "N/A"
                      : "उपलब्ध छैन"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="text-center font-semibold text-lg py-8 text-sky-600 select-none"
                >
                  {language === "English" ? "Meter Schedule Not Found" : "रिडिङ्ग तालिका भेटिएन"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MeterScheduleList;
