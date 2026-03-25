import React from "react";
const HeroItem = ({ title, desc, active, onClick }) => {
  return (
    <div
      className={`item cursor-pointer border-t-[4px] ${
        active ? "" : "border-opacity-50 border-theme-primary"
      } text-white col-span-2 md:col-span-1`}
      onClick={onClick}
    >
      <h3
        className={`font-bold text-sm lg:text-theme-h7 pt-3 text-white ${
          active ? "" : "text-opacity-70"
        }`}
      >
        {title}
      </h3>
      {/* <p className="text-opacity-70 text-xs lg:text-sm mt-2 text-white pr-2">
        {desc}
      </p> */}
    </div>
  );
};

export default HeroItem;
