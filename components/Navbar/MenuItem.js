import Link from "next/link";
import React, { useState, useEffect } from "react";
import cx from "classnames";

const NavbarMenuItem = ({
  link,
  openSubmenu,
  activeMenu,
  setActiveMenu,
  children,
  submenu,
  closeMenu,
  fullMenu,
}) => {
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 0
  );

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("resize", () => setWidth(window.innerWidth));
    }
  }, []);

  const subInsideMenu = (
    <>
      {submenu?.length > 0 && (
        <ul className="sub-menu">
          {submenu?.map((subMenu, subId) => (
            <li key={subId}>
              {subMenu.url ? (
                <Link href={subMenu.url}>
                  <a onClick={closeMenu}>{subMenu.title}</a>
                </Link>
              ) : (
                <span>{subMenu.title}</span>
              )}
              {subMenu.subMenu.length > 0 && (
                <i className="fa fa-angle-down"></i>
              )}
              {subMenu.subMenu.length > 0 && (
                <ul className="sub-section">
                  {subMenu.subMenu.map((subSection, subSecId) => (
                    <li key={subSecId}>
                      {subSection.url ? (
                        <Link href={subSection.url}>
                          <a onClick={closeMenu}>{subSection.title}</a>
                        </Link>
                      ) : (
                        <span>{subSection.title}</span>
                      )}
                      {subSection.subSectionMenu.length > 0 && (
                        <i className="fa fa-angle-down"></i>
                      )}
                      {subSection.subSectionMenu.length > 0 && (
                        <span className="sub-section-menu">
                          {subSection.subSectionMenu.map(
                            (subTreeMenu, subTreeId) => (
                              <li key={subTreeId}>
                                {subTreeMenu.url ? (
                                  <Link href={subTreeMenu.url}>
                                    <a onClick={closeMenu}>
                                      {subTreeMenu.title}
                                    </a>
                                  </Link>
                                ) : (
                                  <span onClick={closeMenu}>
                                    {subTreeMenu.title}
                                  </span>
                                )}
                              </li>
                            )
                          )}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </>
  );

  const styles = {
    display: "flex",
    alignItems: "center",
  };

  return (
    <li
      className={cx("navbar-menu__item", {
        "active-sub-menu": activeMenu === children,
      })}
      style={!fullMenu ? styles : {}}
    >
      <>
        {link ? (
          <>
            <Link href={link}>
              <a
                className="text-nav-link cursor-pointer inline-flex items-center"
                onClick={closeMenu}
              >
                {children}
                {submenu?.length > 0 && (
                  <i className="mx-2 my-1 fa fa-angle-down"></i>
                )}
              </a>
            </Link>
            {subInsideMenu}
          </>
        ) : (
          <>
            <a
              className="text-nav-link cursor-pointer inline-flex items-center"
              onClick={() => {
                if (activeMenu) {
                  setActiveMenu("");
                } else {
                  openSubmenu && openSubmenu(children, submenu?.length > 0);
                }
              }}
              onMouseOver={() => {
                width > 820 &&
                  openSubmenu &&
                  submenu?.length > 0 &&
                  openSubmenu(children, submenu?.length > 0);
              }}
            >
              {children}
              {submenu?.length > 0 && (
                <i className="mx-2 my-1 fa fa-angle-down"></i>
              )}
            </a>
            {subInsideMenu}
          </>
        )}
      </>
    </li>
  );
};

export default NavbarMenuItem;
