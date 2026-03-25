import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect, useRef, Fragment } from "react";
import NextNProgress from "nextjs-progressbar";
import cx from "classnames";
import { Dialog, Transition } from "@headlessui/react";
// Components
import NavbarMenuItem from "./Navbar/MenuItem";
// Images
import LogoBlack from "../public/imgs/new_branding/shurooq_logo_black.webp";
import LogoSmallBlack from "../public/imgs/new_branding/SHQ_Logo Lockup_Virtical.svg";
import LogoWhite from "../public/imgs/new_branding/SHQ_Logo Lockup_GovtHorizontal_WHITE.png";
import LogoSmallWhite from "../public/imgs/new_branding/SHQ_Logo Lockup_Virtical_WHITE.png";

import MenuToggler from "../public/imgs/new_branding/menu.svg";
import CloseToggler from "../public/imgs/new_branding/close.svg";
import Newspaper from "../public/imgs/newspaper.png";
import LanguageSelector from "./LanguageSelector";
import language from "../components/JSON/locale.json";
import { useRouter } from "next/router";
import NavSearch from "./NavSearch";

const Navbar = ({ className, menus, logo }) => {
  const [activeMenu, setActiveMenu] = useState("");
  const [navMenus, setNavMenus] = useState([]);
  const [fullMenuOpen, setFullMenuOpen] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const router = useRouter();
  const cancelButtonRef = useRef(null);
  const localeKey = router.locale === "en" ? "english" : "arabic";

  const order = (a, b) => {
    return a.order - b.order;
  };

  useEffect(() => {
    if (menus) {
      var MenuArr = [];
      menus.menu.items.filter((item) => {
        if (!item.parent) {
          MenuArr.push({ ...item, sub: [] });
        }
      });
      menus.menu.items.map((item) => {
        MenuArr.map((main) => {
          if (item.parent) {
            if (main.id === item.parent.id) {
              main.sub.push({ ...item, subMenu: [] });
            }
          }
        });
      });
      menus.menu.items.map((item) => {
        MenuArr.map((main) => {
          main.sub.map((submain) => {
            if (item.parent) {
              if (submain.id === item.parent.id) {
                submain.subMenu.push({ ...item, subSectionMenu: [] });
              }
            }
          });
        });
      });
      menus.menu.items.map((item) => {
        MenuArr.sort(order).map((main) => {
          main.sub.sort(order).map((submain) => {
            submain.subMenu.sort(order).map((sub) => {
              if (item.parent) {
                if (sub.id === item.parent.id) {
                  sub.subSectionMenu.push(item);
                }
              }
            });
          });
        });
      });
      setNavMenus(MenuArr);
    }
  }, [menus]);

  const onMenuToggle = () => {
    const body = document.querySelector("body");
    if (body.classList.contains("showtogglemenu")) {
      body.classList.remove("showtogglemenu");
      setFullMenuOpen(false);
    } else {
      body.classList.add("showtogglemenu");
      setFullMenuOpen(true);
    }
  };

  const openSubmenu = (activeTab, haveAngleDown) => {
    if (haveAngleDown) {
      setActiveMenu(activeTab);
    } else {
      const body = document.querySelector("body");
      body.classList.remove("showtogglemenu");
      setActiveMenu("");
    }
  };

  const closeMenu = () => {
    const body = document.querySelector("body");
    body.classList.remove("showtogglemenu");
    setFullMenuOpen(false);
  };

  const handleOpenSearch = () => {
    setOpenSearch(true);
    const navbar = document.getElementById("navbar");
    navbar.style.zIndex = 10;
  };

  const handleSearch = (e) => {
    const value = document.getElementById("nav-search").value;
    if (e.key === "Enter") {
      if (value.length >= 3) {
        router.push({
          pathname: "/search",
          query: { input: value },
        });
        setOpenSearch(false);
      } else {
        alert(language.search_min_char[localeKey]);
      }
    }
  };

  return (
    <>
      <nav
        className={`font-trebuchet-ms navbar flex justify-between items-center px-10 lg:px-24 py-4 bg-inherit ${className}`}
        id="navbar"
      >
        <NextNProgress color="#363a36" height={2} />

        <div className="navbar__logo" style={{ cursor: "pointer" }}>
          <Link href="/">
            <a>
              <div className="hidden sm:block md:hidden xl:block 2xl:block">
                <Image
                  alt=""
                  src={
                    className
                      ? className.includes("sticky")
                        ? LogoWhite
                        : LogoBlack
                      : LogoBlack
                  }
                  width={200}
                  height={80}
                  objectFit="contain"
                />
              </div>
              <div className="block sm:hidden md:block xl:hidden 2xl:hidden">
                <Image
                  alt=""
                  src={
                    className
                      ? className.includes("sticky")
                        ? LogoSmallWhite
                        : LogoSmallBlack
                      : LogoSmallBlack
                  }
                  width={100}
                  height={80}
                  objectFit="contain"
                />
              </div>
            </a>
          </Link>
        </div>
        <ul
          className="gap-6 items-center full-menu hidden xl:flex navbar-menu__items"
          id="menu-items"
        >
          <div className="fullMenu-logo logo-big">
            <Image
              src={LogoBlack}
              className="logo-big"
              alt=""
              width={270}
              height={100}
              objectFit="contain"
            />
          </div>
          <div className="fullMenu-logo logo-small">
            <Image
              src={LogoSmallBlack}
              className="logo-small"
              alt=""
              width={100}
              height={100}
              objectFit="contain"
            />
          </div>
          {navMenus.map((navMenu, idx) => (
            <NavbarMenuItem
              key={idx}
              link={navMenu.sub.length ? null : navMenu.url}
              submenu={navMenu.sub}
              activeMenu={activeMenu}
              setActiveMenu={setActiveMenu}
              openSubmenu={openSubmenu}
              closeMenu={closeMenu}
              fullMenu={true}
            >
              {navMenu.title}
            </NavbarMenuItem>
          ))}
        </ul>

        <ul
          className="gap-6 items-center menu-dekstop hidden xl:flex navbar-menu__items"
          id="menu-items"
        >
          {navMenus.map((navMenu, idx) => (
            <NavbarMenuItem
              key={idx}
              link={navMenu.url}
              submenu={navMenu.sub}
              closeMenu={closeMenu}
              fullMenu={false}
            >
              {navMenu.title}
            </NavbarMenuItem>
          ))}
        </ul>

        <div className="flex items-center mobile-left">
          <div className="container flex justify-center items-center ml-4">
            <i
              className="fa fa-search text-xl mr-3 text-gray-400 z-20 hover:text-gray-500 cursor-pointer"
              onClick={handleOpenSearch}
            ></i>
          </div>
          <Transition.Root show={openSearch} as={Fragment}>
            <Dialog
              as="div"
              className="relative z-10"
              initialFocus={cancelButtonRef}
              onClose={setOpenSearch}
            >
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0"
                enterTo="opacity-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
              </Transition.Child>
              <div className="fixed z-10 inset-0 overflow-y-auto">
                <div className="flex items-end justify-center pt-4 px-4 pb-40 text-center sm:block sm:p-0">
                  <span
                    className="hidden sm:inline-block sm:align-middle sm:h-screen"
                    aria-hidden="true"
                  >
                    &#8203;
                  </span>
                  <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                    enterTo="opacity-100 translate-y-0 sm:scale-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                    leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                  >
                    <Dialog.Panel className="relative inline-block align-bottom bg-white rounded text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-top md:max-w-4xl sm:w-full">
                      <div className="relative">
                        <div className="absolute top-4 left-3">
                          <i className="fa fa-search text-gray-400 z-20 hover:text-gray-500"></i>
                        </div>
                        <input
                          id="nav-search"
                          type="text"
                          className="h-10 w-full pl-10 pr-20 p-7 rounded-lg z-0 focus:shadow focus:outline-none"
                          placeholder="Search"
                          onKeyDown={(e) => handleSearch(e)}
                        />
                      </div>
                    </Dialog.Panel>
                  </Transition.Child>
                </div>
              </div>
            </Dialog>
          </Transition.Root>
          <ul
            className="flex gap-4 items-center navbar-menu__items-right"
            id="navbar-menu__items-right"
          >
            {/* <NavSearch /> */}
            {/* <NavbarMenuItem className="mt-1" link="/news" haveAngleDown={false}> */}
            {/* <Image
                alt=""
                src={Newspaper}
                style={{
                  mask: `url(/imgs/newspaper.png) no-repeat`,
                  WebkitMask: `url(/imgs/newspaper.png) no-repeat`,
                }}
              /> */}
            {/* <div
                className="h-6 w-6 duration-150 bg-white mix-blend-difference"
                style={{
                  mask: `url(/imgs/newspaper.png) no-repeat`,
                  WebkitMask: `url(/imgs/newspaper.png) no-repeat`,
                }}
              ></div> */}
            {/* </NavbarMenuItem> */}
            <LanguageSelector fullMenu={fullMenuOpen} />
          </ul>
          <div
            id="menu-toggler"
            className={
              className && className.includes("sticky") ? "" : "menu-show"
            }
            onClick={onMenuToggle}
          >
            <span className="menuIcon" />
            <span className="closeIcon" />
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
