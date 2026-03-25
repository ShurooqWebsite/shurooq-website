import Image from "next/image";
import React from "react";

const AwardItem = ({ image, year, title }) => {
  return (
    <div className="flex items-center">
      <div className="w-[90%] shrink-0">
        <Image src={image} alt="" />
      </div>
      <div className="ml-4">
        <small className="text-xs text-theme-primary">{year}</small>
        <p className="font-bold font-trebuchet-ms">{title}</p>
      </div>
    </div>
  );
};

export default AwardItem;
