import React, { useEffect, useState } from "react";
import Select from "react-select";
import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";
import useStore from "../Store/Store";
import { ApiService } from "../Services/ApiServices";

function Complain() {
  const { fetchComplainTypes, complainEntry } = ApiService;
  const orgId = useStore((state) => state.orgId);
  const language = useStore((state) => state.language);
                                                                                 
  const [inputData, setInputData] = useState({
    orgId: "",
    complainTypeId: null,
    complainDescription: "",
    complainersName: "",
    complainersNumber: "",
    complainersAddress: "",
  });
  const [options, setOptions] = useState([]);

  useEffect(() => {
    if (orgId) {
      setInputData((prev) => ({ ...prev, orgId }));
      getComplaintTypes(orgId);
    }
  }, [orgId]);

  const getComplaintTypes = async (orgId) => {
    try {
      const data = await fetchComplainTypes(orgId);
      setOptions(data);
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleChange = (e) => {
    const updatedData = { ...inputData };
    if (e && e.target) {
      const { name, value } = e.target;
      updatedData[name] = value;
    } else if (e === null) {
      updatedData.complainTypeId = null;
    } else {
      updatedData.complainTypeId = Number(e.value);
    }
    setInputData(updatedData);
  };

  const submitComplain = async () => {
    try {
      await complainEntry(inputData);
      setInputData({
        orgId,
        complainTypeId: null,
        complainDescription: "",
        complainersName: "",
        complainersNumber: "",
        complainersAddress: "",
      });
      toast.success(
        language === "English"
          ? "Complain Submitted Successfully"
          : "गुनासो सफलतापूर्वक पेश गरियो"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        error.response?.data ||
          (language === "English"
            ? "Error submitting complain"
            : "गुनासो पेश गर्न त्रुटि")
      );
    }
  };

  return (
    <div className="min-h-screen  bg-gray-50 flex items-start justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl w-full bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-extrabold text-center mb-10 text-sky-600 border-b-4 border-sky-700 pb-3">
          {language === "English" ? "Complain Register" : "गुनासो सेवा"}
        </h2>

        <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
          <div>
            <label
              htmlFor="complainersName"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              {language === "English" ? "Name" : "नाम"}
            </label>
            <input
              id="complainersName"
              name="complainersName"
              type="text"
              value={inputData.complainersName}
              onChange={handleChange}
              placeholder={language === "English" ? "Name" : "नाम"}
              className="w-full border border-gray-300 rounded-md px-4 py-2 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-700 focus:border-sky-700 transition"
            />
          </div>

          <div>
            <label
              htmlFor="complainersAddress"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              {language === "English" ? "Address" : "ठेगाना"}
            </label>
            <input
              id="complainersAddress"
              name="complainersAddress"
              type="text"
              value={inputData.complainersAddress}
              onChange={handleChange}
              placeholder={language === "English" ? "Address" : "ठेगाना"}
              className="w-full border border-gray-300 rounded-md px-4 py-2 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>
          <div>
            <label
              htmlFor="complainersNumber"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              {language === "English" ? "Contact No." : "सम्पर्क नम्बर"}
            </label>
            <input
              id="complainersNumber"
              name="complainersNumber"
              type="text"
              value={inputData.complainersNumber}
              onChange={handleChange}
              placeholder={language === "English" ? "Contact No." : "सम्पर्क नम्बर"}
              className="w-full border border-gray-300 rounded-md px-4 py-2 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          {/* Complain Type */}
          <div>
            <label
              htmlFor="complainTypeId"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              {language === "English" ? "Complain Type" : "गुनासो प्रकार"}
            </label>
            <Select
              id="complainTypeId"
              isClearable
              isSearchable
              options={options}
              value={options.find((opt) => opt.value === inputData.complainTypeId) || null}
              onChange={handleChange}
              placeholder={
                language === "English"
                  ? "Select Complain Type"
                  : "गुनासो प्रकार छान्नुहोस्"
              }
              className="text-gray-700"
              classNamePrefix="react-select"
              styles={{
                control: (base) => ({
                  ...base,
                  borderColor: "#D1D5DB", // Tailwind gray-300
                  boxShadow: "none",
                  "&:hover": {
                    borderColor: "#3B82F6", // Tailwind blue-500
                  },
                }),
              }}
            />
          </div>

          <div>
            <label
              htmlFor="complainDescription"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              {language === "English" ? "Complain Description" : "गुनासो विवरण"}
            </label>
            <textarea
              id="complainDescription"
              name="complainDescription"
              rows={5}
              value={inputData.complainDescription}
              onChange={handleChange}
              placeholder={
                language === "English"
                  ? "Complain Description"
                  : "गुनासो विवरण"
              }
              className="w-full border border-gray-300 rounded-md px-4 py-2 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-none"
            />
          </div>

          <button
            type="button"
            onClick={submitComplain}
            className="w-full bg-sky-700 text-white py-3 rounded-md font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          >
            {language === "English" ? "Submit" : "पेश गर्नुहोस"}
          </button>
        </form>

        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </div>
  );
}

export default Complain;
