import React, { useEffect, useState } from "react";
import { ApiService } from "../../Services/ApiServices";
import useStore from "../../Store/Store";

const Testimonial = () => {
  const orgId = useStore((state) => state.orgId);
  const language = useStore((state) => state.language);

  const [members, setMembers] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const load = async () => {
      if (!orgId) return;

      try {
        const data = await ApiService.fetchChairPersonMessage(orgId);
        const list = data.aboutUsDetails || [];

        const finalMembers = list.map((item) => {
          const staff = item.aboutUsWithStaff?.[0] || {};

          return {
            id: staff.staffName || Math.random(),
            name:
              language === "Nepali"
                ? staff.staffNameNp
                : staff.staffName || "N/A",
            designation:
              language === "Nepali"
                ? staff.staffDesignationNp
                : staff.staffDesignation || "N/A",
            img: staff.imagUrl
              ? staff.imagUrl
              : "https://via.placeholder.com/150",
            header:
              language === "Nepali" ? item.headerNp : item.header || "",
            message:
              language === "Nepali"
                ? item.messageNp
                : item.message || "",
          };
        });

        setMembers(finalMembers);
      } catch (error) {
        console.error(error);
        setMembers([]);
      }
    };

    load();
  }, [orgId, language]);

  if (members.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-6">
        {language === "Nepali" ? "डेटा उपलब्ध छैन" : "No data available"}
      </p>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-b from-sky-50 to-white">
      <h2 className="text-4xl font-bold text-center text-sky-700 mb-12">
        {language === "Nepali" ? "सन्देश" : "Testimonials"}
      </h2>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6">
        {members.map((m, idx) => (
          <div
            key={idx}
            className="bg-white shadow-xl rounded-3xl p-6 border border-sky-100 hover:shadow-2xl transition-all flex flex-col justify-between"
          >
            {/* Profile */}
            <div className="flex flex-col items-center">
              <img
                src={m.img}
                alt={m.name}
                className="w-28 h-28 rounded-full border-4 border-sky-700 shadow-md object-cover"
              />

              <h3 className="text-xl font-bold text-gray-800 mt-3">
                {m.name}
              </h3>
              <p className="text-sky-700 font-medium">{m.designation}</p>
            </div>

            {/* Header */}
            {m.header && (
              <h4 className="mt-4 text-lg font-semibold text-gray-700 text-center">
                {m.header}
              </h4>
            )}

            {/* Message Preview (Fixed height, fade effect) */}
            <div className="relative mt-3 h-[110px] overflow-hidden text-gray-600 text-sm">
              <div
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: m.message }}
              />
              {/* Fade Bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-white to-transparent" />
            </div>

            {/* Read More Button */}
            <div className="flex justify-center mt-5">
              <button
                onClick={() => setSelected(m)}
                className="px-6 py-2 bg-sky-600 text-white rounded-full shadow-lg hover:bg-sky-700 transition font-medium"
              >
                {language === "Nepali" ? "थप पढ्नुहोस्" : "Read More"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL / LIGHTBOX */}
      {selected && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center p-4 z-50"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl relative animate-fadeIn overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 text-3xl text-gray-600 hover:text-black"
              onClick={() => setSelected(null)}
            >
              ✕
            </button>

            {/* Scrollable Content */}
            <div className="max-h-[80vh] overflow-y-auto p-8">
              <div className="flex flex-col items-center">
                <img
                  src={selected.img}
                  alt={selected.name}
                  className="w-32 h-32 rounded-full border-4 border-sky-700 shadow-md object-cover"
                />
                <h3 className="text-2xl font-bold text-gray-800 mt-4">
                  {selected.name}
                </h3>
                <p className="text-sky-700 font-medium">
                  {selected.designation}
                </p>
              </div>

              {selected.header && (
                <h4 className="mt-4 text-xl font-semibold text-center text-gray-700">
                  {selected.header}
                </h4>
              )}

              <div
                className="mt-4 text-gray-700 text-base prose max-w-none"
                dangerouslySetInnerHTML={{ __html: selected.message }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Testimonial;
