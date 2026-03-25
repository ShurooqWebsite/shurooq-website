import React from "react";
import Image from "next/image";
import cx from "classnames";
import Locker from "../public/imgs/working-main-icon.png";
import WhyShaIcon2 from "../public/imgs/globe-man-icon.png";
import WhyShaIcon3 from "../public/imgs/bank-icon.png";
import WhyShaIcon4 from "../public/imgs/vault-icon.png";

export default function Whysharjahpoints({ language, localeKey }) {
  const whyshaImages = [Locker, WhyShaIcon2, WhyShaIcon3, WhyShaIcon4];
  return (
    <div className="bg-white why-sha-box p-4 mt-8 grid gap-6 grid-cols-6">
      {language.main_whysharjah_points[localeKey].map((point, idx) => (
        <div key={idx} className="col-span-full md:col-span-3 h-full flex items-center">
          <div className="flex items-center">
            <div className="w-16 h-16 shrink-0">
              <Image alt="" src={whyshaImages[idx]} />
            </div>
            <div className={cx(localeKey === "english" ? "ml-4" : "mr-4")}>
              {/* <h4 className="text-2xl text-black text-opacity-90">
                {point.title}
              </h4> */}
              <p className="text-sm">{point.desc}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
