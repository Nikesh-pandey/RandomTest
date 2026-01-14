import { useEffect, useState } from "react";
import useStore from "../../Store/Store";
import { ApiService } from "../../Services/ApiServices";

export default function CommitteeMembers() {
  const orgId = useStore((state) => state.orgId);
  const language = useStore((state) => state.language);

  const [sections, setSections] = useState([]);
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [activeSubIndex, setActiveSubIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    async function getData() {
      setLoading(true);
      const data = await ApiService.fetchCommitteeData(orgId);
      // console.log("checking data in ",data);
      if (data?.committee?.length) setSections(data.committee);
      setLoading(false);
    }
    getData();
  }, [orgId]);

  if (loading)
    return (
      <p className="p-6 text-sky-600 animate-pulse">
        Loading Committee Members...
      </p>
    );

  if (!sections.length)
    return (
      <p className="p-6 text-gray-500">
        No Committee Member data available.
      </p>
    );

  const activeSection = sections[activeSectionIndex];
    
  // Determine if subHeaders are people or nested groups
  const subHeadersArePeople = activeSection.subHeaders.every(
    (sub) => !sub.subHeaders || sub.subHeaders.length === 0
  );

  const subHeadersToShow = subHeadersArePeople
    ? [{ ...activeSection, id: activeSection.id }] // Treat section itself as a single subheader
    : activeSection.subHeaders;

  const activeSubHeader = subHeadersToShow[activeSubIndex];

  // People to show in grid
  const peopleList = activeSubHeader.subHeaders?.length
    ? activeSubHeader.subHeaders
    : subHeadersArePeople
    ? activeSection.subHeaders
    : [];

  return (
    <div className="p-6">
      {/* Main Section Tabs */}
      <div className="flex justify-center flex-wrap gap-2 mb-4 overflow-x-auto">
        {sections.map((section, idx) => (
          <button
            key={section.id}
            onClick={() => {
              setActiveSectionIndex(idx);
              setActiveSubIndex(0);
            }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              activeSectionIndex === idx
                ? "bg-sky-600 text-white shadow-md"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-sky-50"
            }`}
          >
            {language === "English" ? section.name : section.nameNp}
          </button>
        ))}
      </div>

      {/* SubHeader Tabs */}
  {/* SubHeader Tabs or Dropdown */}
<div className="flex justify-center mb-6">
  {["Sub Committee", "Staff Members", "Committee Member"].includes(activeSection.name) ? (
    <select
      value={activeSubIndex}
      onChange={(e) => setActiveSubIndex(Number(e.target.value))}
      className="border border-gray-300 rounded-lg px-4 py-2 text-gray-700"
    >
      {subHeadersToShow.map((sub, idx) => (
        <option key={sub.id} value={idx}>
          {language === "English" ? sub.name : sub.nameNp}
        </option>
      ))}
    </select>
  ) : subHeadersToShow.length > 1 ? (
    <div className="flex justify-center flex-wrap gap-2 overflow-x-auto">
      {subHeadersToShow.map((sub, idx) => (
        <button
          key={sub.id}
          onClick={() => setActiveSubIndex(idx)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            activeSubIndex === idx
              ? "bg-sky-600 text-white shadow-md"
              : "bg-white text-gray-700 border border-gray-300 hover:bg-sky-50"
          }`}
        >
          {language === "English" ? sub.name : sub.nameNp}
        </button>
      ))}
    </div>
  ) : null}
</div>

      {/* Section Title */}
      <h2 className="text-2xl font-bold mb-6 text-sky-700 border-l-4 border-sky-600 pl-3">
        {language === "English"
          ? activeSubHeader.name
          : activeSubHeader.nameNp}
      </h2>

      {/* People Grid */}
{/* People Grid */}
<div className="grid grid-cols-4 gap-6">
  {peopleList.map((person) => (
    <div
      key={person.id}
      onClick={() => person.photoUrl && setLightboxImage(person.photoUrl)}
      className="cursor-pointer bg-white border rounded-2xl overflow-hidden shadow hover:shadow-2xl transition transform hover:-translate-y-1 duration-300"
    >
      {/* Image fully fills the card */}
      {person.photoUrl ? (
        <img
          src={person.photoUrl}
          alt={person.name}
          className="w-full h-56 object-cover"
        />
      ) : (
        <div className="w-full h-56 flex items-center justify-center text-gray-500">
          No Image
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-800 truncate">
          {language === "English" ? person.name : person.nameNp}
        </h3>
        <p className="text-sm text-sky-600 font-medium truncate">
          {language === "English"
            ? person.staffDesignation
            : person.staffDesignationNp}
        </p>
        {(person.staffContactNumber1 || person.staffContactNumber2) && (
          <p className="text-xs text-gray-500 mt-1">
            {person.staffContactNumber1}
            {person.staffContactNumber2
              ? `, ${person.staffContactNumber2}`
              : ""}
          </p>
        )}
      </div>
    </div>
  ))}
</div>
      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setLightboxImage(null)}
        >
          <img
            src={lightboxImage}
            alt="Preview"
            className="max-w-[90%] max-h-[90%] rounded-lg shadow-lg"
          />
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 text-white text-2xl font-bold"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
