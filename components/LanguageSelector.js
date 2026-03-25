import React, { useState } from "react";
import NavbarMenuItem from "./Navbar/MenuItem";
import UnitedArabEmirates from "../public/imgs/UAE.png";
import UnitedKingdom from "../public/imgs/united-kingdom.png";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";

const LanguageSelector = ({ fullMenu }) => {
  let router = useRouter();
  let [selectedLang, setSelectedLang] = useState(
    router.locale === "en" ? "EN" : "AR"
  );
  let [isDropdown, setIsDropdown] = useState(false);

  const getFlag = () => {
    switch (selectedLang) {
      case "AR":
        return UnitedArabEmirates;
      case "EN":
        return UnitedKingdom;
    }
  };

  if (typeof window !== "undefined") {
    ["wheel", "click"].forEach((eve) => {
      window.addEventListener(eve, function (event) {
        var dropDown = document.getElementById("lang-dropdown");
        if (event.target != dropDown) {
          setIsDropdown(false);
        } else {
          setIsDropdown(true);
        }
      });
    });
  }

  return (
    <>
      <div className="relative">
        <NavbarMenuItem>
          {/* {fullMenu ? (
            <Image
              id="lang-dropdown"
              width={24}
              height={16}
              src={getFlag()}
              alt=""
            />
          ) : ( */}
          <span
            id="lang-dropdown"
            className="mx-3 text-md font-bold"
            style={{ color: fullMenu ? "black" : "" }}
          >
            {selectedLang}
          </span>
          {/* )} */}
        </NavbarMenuItem>
        <div
          className={`absolute top-full -right-2 mt-1 bg-white shadow-lg w-32 z-50 rounded overflow-hidden ${
            isDropdown ? "block" : "hidden"
          }`}
        >
          {selectedLang==="EN" && (
            <Link href={router.asPath} locale={router.locales[1]}>
            <div
              onClick={(e) => setSelectedLang("AR")}
              className="flex items-center p-1 cursor-pointer hover:bg-gray-100"
            >
              <Image width={24} height={16} src={UnitedArabEmirates} alt="" />
              <span className="mx-2 text-sm">عربي</span>
            </div>
          </Link>)}
          {selectedLang==="AR" && (         
          <Link href={router.asPath} locale={router.locales[0]}>
            <div
              onClick={(e) => setSelectedLang("EN")}
              className="flex items-center p-1 cursor-pointer hover:bg-gray-100"
            >
              <Image alt="" width={24} height={16} src={UnitedKingdom} />
              <span className="mx-2 text-sm">English</span>
            </div>
          </Link>)}
        </div>
      </div>
    </>
  );
};

export default LanguageSelector;
