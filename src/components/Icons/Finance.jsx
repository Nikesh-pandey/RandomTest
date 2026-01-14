import React, { useEffect, useState } from "react";
import useStore from "../Store/Store"; // your Zustand store
import { ApiService } from "../Services/ApiServices";
import { toast } from "react-toastify";

function Profile() {
  const { orgId, language } = useStore(); // get orgId & language from store
  const { fetchAccountProfile, fetchCustomerCountProfile } = ApiService;
         
  const [accountProfile, setAccountProfile] = useState([]);
  const [customerProfile, setCustomerProfile] = useState(0);
         
  // Helper: Convert English numbers to Nepali
  function EngToNepNumber(strNum) {
    const nums = { 0:'०',1:'१',2:'२',3:'३',4:'४',5:'५',6:'६',7:'७',8:'८',9:'९' };
    strNum = strNum.toString().replace(/,/g,'');
    return strNum.split('').map(ch => {
      if (['.',',','-',':'].includes(ch)) return ch;
      return nums[Number(ch)];
    }).join('');
  }

  // Helper: Convert Account Profile English terms to Nepali
  function EngToNepAccountProfile(strMonth) {
    const profiles = {
      "Assets": "सम्पत्ति",
      "Liabilities": "दायित्व",
      "Equity": "इक्विटी",
      "Revenue": "आय",
      "Expenses": "खर्च",
    };
    return strMonth.split(' ').map(word => profiles[word] || word).join(' ');
  }

  // Fetch account profiles
  const getAccountProfile = async () => {
    try {
      const res = await fetchAccountProfile(orgId);
      setAccountProfile(res.resultList || []);
    } catch (err) {
      toast.error(language === "English" ? "No Account Profile Found" : "कुनै खाता प्रोफाइल फेला परेन");
    }
  };
  // Fetch customer count
  const getCustomerProfile = async () => {
    try {
      const res = await fetchCustomerCountProfile(orgId);
      setCustomerProfile(res.status || 0);
    } catch (err) {
      toast.error(language === "English" ? "No Customers Found" : "कुनै ग्राहक भेटिएन");
    }
  };

  useEffect(() => {
    if (orgId) {
      getAccountProfile();
      getCustomerProfile();
    }
  }, [orgId]);

  return (
    <div className="p-6 bg-gray-50">
      <h2 className="text-2xl font-bold text-center mb-8 underline decoration-sky-500">
        {language === "English" ? "Account Profile" : "संस्थागत प्रोफाइल"}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {accountProfile.length > 0 ? (
          accountProfile.map((data, idx) => {
            const balance = Math.abs(data.periodBalance).toFixed(2);
            return (
              <div key={idx} className="bg-white shadow rounded-lg p-4 flex flex-col space-y-2">
                <h3 className="text-lg font-semibold text-sky-600">
                  {language === "English" ? data.entityName : EngToNepAccountProfile(data.entityName)}
                </h3>
                <p className="font-medium">
                  {language === "English" ? "Total Amount" : "कुल रकम"}:{" "}
                  <span className="font-bold">
                    {language === "English" ? balance : EngToNepNumber(balance)}
                  </span>
                </p>
              </div>
            );
          })
        ) : (
          <div className="col-span-full text-center text-red-600 font-semibold p-4 border rounded">
            {language === "English" ? "No Account Profile Found" : "कुनै खाता प्रोफाइल फेला परेन"}
          </div>
        )}

        {/* Customer count card */}
        <div className="bg-white shadow rounded-lg p-4 flex flex-col space-y-2">
          <h3 className="text-lg font-semibold text-sky-600">
            {language === "English" ? "Members" : "सदस्य"}
          </h3>
          <p className="font-medium">
            {language === "English" ? "No. of Members" : "सदस्य संख्या"}:{" "}
            <span className="font-bold">
              {language === "English" ? customerProfile : EngToNepNumber(customerProfile)}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
export default Profile;
