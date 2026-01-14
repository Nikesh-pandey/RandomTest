import React, { useState, useEffect } from "react";
import useStore from "../../Store/Store";
import { ApiService } from "../../Services/ApiServices";
import MemberDetail from "./MemberDetails";

function Member() {
  const { fetchStaffs } = ApiService;
  const { orgId, language } = useStore();

  const [data, setData] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [activeSub, setActiveSub] = useState(0);

  const loadData = async () => {
    const res = await fetchStaffs(orgId);
    setData(res.committee || []);
  };

  useEffect(() => {
    if (orgId) loadData();
  }, [orgId]);

  const current = data[activeTab];

  // ---------------------------------------------------------
  // ⭐ SPECIAL CASE: ACCOUNT COMMITTEE (FORCE ONE TAB)
  // ---------------------------------------------------------
  if (current && current.name?.toLowerCase() === "account committee") {
    return (
      <div className="p-6">

        {/* MAIN TABS */}
        <div className="flex justify-center mb-6 space-x-4 border-b border-gray-300">
          {data.map((section, idx) => (
            <button
              key={section.id || idx}
              onClick={() => {
                setActiveTab(idx);
                setActiveSub(0);
              }}
              className={`px-4 py-2 font-semibold ${
                activeTab === idx
                  ? "border-b-2 border-sky-500 text-sky-600"
                  : "text-gray-600 hover:text-sky-500"
              }`}
            >
              {language === "English" ? section.name : section.nameNp}
            </button>
          ))}
        </div>

        {/* SHOW ALL MEMBERS DIRECTLY */}
        <MemberDetail items={current.subHeaders || []} />
      </div>
    );
  }

  // ---------------------------------------------------------
  // ⭐ NORMAL COMMITTEE LOGIC
  // ---------------------------------------------------------

  let items = [];

  if (current) {
    const hasSubHeaders = current.subHeaders?.length > 0;

    if (hasSubHeaders) {
      // All committees in your data have people in subHeaders
      items = current.subHeaders;
    }
  }

  return (
    <div className="p-6">

      {/* MAIN TABS */}
      <div className="flex justify-center mb-6 space-x-4 border-b border-gray-300">
        {data.map((section, idx) => (
          <button
            key={section.id || idx}
            onClick={() => {
              setActiveTab(idx);
              setActiveSub(0);
            }}
            className={`px-4 py-2 font-semibold ${
              activeTab === idx
                ? "border-b-2 border-sky-500 text-sky-600"
                : "text-gray-600 hover:text-sky-500"
            }`}
          >
            {language === "English" ? section.name : section.nameNp}
          </button>
        ))}
      </div>

      {/* MEMBER LIST */}
      <MemberDetail items={items} />
    </div>
  );
}

export default Member;
