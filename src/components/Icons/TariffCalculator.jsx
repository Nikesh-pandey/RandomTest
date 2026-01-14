import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useStore from "../Store/Store";
import { ApiService } from "../Services/ApiServices";

const engToNepNumber = (val) => {
  if (val === null || val === undefined) return "";
  const map = { "0":"०","1":"१","2":"२","3":"३","4":"४","5":"५","6":"६","7":"७","8":"८","9":"९",".":".","-":"-" };
  return String(val).split("").map(c => map[c] ?? c).join("");
};

function TariffCalculator() {
  const { tariffChecker, allTariffDetails, organizationBasicDetail } = ApiService;

  const orgId = useStore((s) => s.orgId);
  const orgDetails = useStore((s) => s.orgDetails);
  const language = useStore((s) => s.language);

  const t = (en, np) => (language === "English" ? en : np);
  const [inputData, setInputData] = useState({
    orgId,
    customerTypeId: "",
    tapSizeId: "",
    fromUnit: "",
    toUnit: "",
    calculateTariff: "tariff", 
  });

  const [customerTypeList, setCustomerTypeList] = useState([]);
  const [tapSizeList, setTapSizeList] = useState([]);

  const [totalAmount, setTotalAmount] = useState(0);
  const [tariffRangeList, setTariffRangeList] = useState([]);

  const [showInputs, setShowInputs] = useState(false);
  const [showToUnit, setShowToUnit] = useState(false);
  const [showTariffBtn, setShowTariffBtn] = useState(true); 
  const [showRangeBtn, setShowRangeBtn] = useState(false);
  const [showResultBox, setShowResultBox] = useState(false);

  useEffect(() => {
    if (!orgDetails) return;

    const loadData = async () => {
      try {
        const res = await organizationBasicDetail(orgId);
        setCustomerTypeList(res.customerType || []);
        setTapSizeList(res.tapSize || []);
      } catch (e) {
        console.error(e);
      }
    };

    loadData();
  }, [orgId, orgDetails]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setInputData((prev) => ({ ...prev, [name]: value }));

    if (name === "customerTypeId" || name === "tapSizeId") {
      setShowInputs(true);
    }

    if (name === "calculateTariff") {
      if (value === "tariffRange") {
        setShowToUnit(true);
        setShowRangeBtn(true);
        setShowTariffBtn(false);
      } else {
        setShowToUnit(false);
        setShowTariffBtn(true);
        setShowRangeBtn(false);
        setInputData((prev) => ({ ...prev, toUnit: "" }));
      }
    }
  };

  const calculateTariff = async () => {
    if (!inputData.customerTypeId || !inputData.tapSizeId || !inputData.fromUnit) {
      toast.error(t("All fields are required", "सबै विवरण आवश्यक छ"));
      return;
    }

    try {
      const unit = Number(inputData.fromUnit);

      console.log("Calculating tariff:", inputData);

      const res = await tariffChecker(
        orgId,
        inputData.customerTypeId,
        inputData.tapSizeId,
        unit,
        unit
      );

      let amount = 0;

      if (Array.isArray(res) && res.length > 0) {
        amount = res[0]?.tariffAmounts ?? 0;
      } else if (res && typeof res === "object") {
        amount = res.tariffAmounts ?? res.totalAmount ?? 0;
      }

      setTotalAmount(Number(amount));
      setTariffRangeList([]);
      setShowResultBox(true);

      toast.success(t("Tariff Calculated", "महशुल गणना भयो"));
    } catch (err) {
      console.error(err);
      toast.error(t("Something went wrong", "त्रुटि भयो"));
    }
  };

  const calculateTariffRange = async () => {
    if (
      !inputData.customerTypeId ||
      !inputData.tapSizeId ||
      !inputData.fromUnit ||
      !inputData.toUnit
    ) {
      toast.error(t("All fields are required", "सबै विवरण आवश्यक छ"));
      return;
    }

    try {
      const res = await tariffChecker(
        orgId,
        inputData.customerTypeId,
        inputData.tapSizeId,
        inputData.fromUnit,
        inputData.toUnit
      );

      const ranges = Array.isArray(res) ? res : [];

      setTariffRangeList(ranges);
      setTotalAmount(0);
      setShowResultBox(true);

      toast.success(t("Tariff range loaded", "महशुल दायरा लोड भयो"));
    } catch (err) {
      console.error(err);
      toast.error(t("Something went wrong", "त्रुटि भयो"));
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 p-4">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-lg shadow-lg">

        <h2 className="text-2xl font-bold mb-6 text-center text-sky-700">
          {t("Water Tariff Calculator", "पानी महशुल गणक")}
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* LEFT */}
          <div className="space-y-4">
            <select name="customerTypeId" className="w-full border px-4 py-2 rounded-lg" onChange={handleChange}>
              <option value="">{t("Select Customer Type", "ग्राहक प्रकार छान्नुहोस्")}</option>
              {customerTypeList.map(ct => (
                <option key={ct.id} value={ct.id}>
                  {language === "English" ? ct.displayValue : ct.displayValueNp}
                </option>
              ))}
            </select>

            <select name="tapSizeId" className="w-full border px-4 py-2 rounded-lg" onChange={handleChange}>
              <option value="">{t("Select Tap Size", "ट्याप साइज छान्नुहोस्")}</option>
              {tapSizeList.map(ts => (
                <option key={ts.id} value={ts.id}>
                  {language === "English" ? ts.displayValue : ts.displayValueNp}
                </option>
              ))}
            </select>

            <div className="flex gap-6">
              <label>
                <input
                  type="radio"
                  name="calculateTariff"
                  value="tariff"
                  checked={inputData.calculateTariff === "tariff"}
                  onChange={handleChange}
                />{" "}
                {t("Tariff", "महशुल")}
              </label>

              <label>
                <input
                  type="radio"
                  name="calculateTariff"
                  value="tariffRange"
                  checked={inputData.calculateTariff === "tariffRange"}
                  onChange={handleChange}
                />{" "}
                {t("Tariff Range", "महशुल दायरा")}
              </label>
            </div>

            {showInputs && (
              <div className="flex gap-4">
                <input
                  type="number"
                  name="fromUnit"
                  className="border px-4 py-2 w-full rounded-lg"
                  placeholder={t("Consume Unit", "उपभोग युनिट")}
                  onChange={handleChange}
                />

                {showToUnit && (
                  <input
                    type="number"
                    name="toUnit"
                    className="border px-4 py-2 w-full rounded-lg"
                    placeholder={t("To Unit", "युनिट सम्म")}
                    onChange={handleChange}
                  />
                )}
              </div>
            )}

            {showTariffBtn && (
              <button onClick={calculateTariff} className="bg-sky-600 text-white px-6 py-2 rounded-lg cursor-pointer hover:bg-sky-700 transition">
                {t("Calculate", "गणना गर्नुहोस्")}
              </button>
            )}

            {showRangeBtn && (
              <button onClick={calculateTariffRange} className="bg-sky-600 text-white px-6 py-2 rounded-lg cursor-pointer hover:bg-sky-700 transition">
                {t("Calculate Range", "दायरा गणना गर्नुहोस्")}
              </button>
            )}
          </div>

          {/* RIGHT */}
          <div className="bg-gray-100 p-6 rounded-xl">
            <h3 className="text-xl font-semibold mb-4">{t("Result", "नतिजा")}</h3>

            {showResultBox && tariffRangeList.length === 0 && (
              <p className="text-2xl font-bold">
                {t("Total Rs.", "कुल रु.")}{" "}
                {language === "English" ? totalAmount : engToNepNumber(totalAmount)}
              </p>
            )}

            {showResultBox && tariffRangeList.length > 0 && (
              <ul className="list-disc pl-4 space-y-2">
                {tariffRangeList.map((r, i) => (
                  <li key={i}>
                    {language === "English"
                      ? `For ${r.consumedUnits} Units = Rs. ${r.tariffAmounts}`
                      : `${engToNepNumber(r.consumedUnits)} युनिट = रु. ${engToNepNumber(r.tariffAmounts)}`}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TariffCalculator;
