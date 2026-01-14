import React from "react";
import useStore from "../../Store/Store";

function EngToNepNumber(str) {
  const map = {0:'०',1:'१',2:'२',3:'३',4:'४',5:'५',6:'६',7:'७',8:'८',9:'९'};
  return str?.toString().split("").map(ch => map[ch] ?? ch).join("");
}

function MemberDetail({ items }) {
  const { language } = useStore();

  if (!items || items.length === 0)
    return (
      <div className="text-center text-gray-500 py-4">
        No Data Available
      </div>
    );

  return (
    <div className="flex flex-wrap -mx-2 my-6">
      {items.map((person, idx) => (
        <div key={idx} className="w-1/2 sm:w-1/4 p-2">
          <div className="rounded-lg border-2 border-sky-700 shadow-md bg-white p-5 text-center">

            {/* IMAGE */}
            <div className="w-full aspect-square mb-4 rounded overflow-hidden">
              <img
                src={person.photoUrl || "/assets/images/image.png"}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* NAME */}
            <h3 className="font-semibold text-sky-900">
              {language === "English" ? person.name : person.nameNp}
            </h3>

            {/* DESIGNATION */}
            <p className="text-gray-600 text-sm">
              {language === "English"
                ? person.staffDesignation
                : person.staffDesignationNp}
            </p>

            {/* CONTACT NUMBER */}
            {person.staffContactNumber1 && (
              <p className="text-gray-500 text-sm mt-1">
                {language === "English"
                  ? person.staffContactNumber1
                  : EngToNepNumber(person.staffContactNumber1)}
              </p>
            )}

          </div>
        </div>
      ))}
    </div>
  );
}

export default MemberDetail;
