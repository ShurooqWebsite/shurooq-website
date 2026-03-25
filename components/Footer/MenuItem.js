import Link from "next/link";
import React from "react";
import { useRouter } from "next/router";

const FooterMenuItem = ({ children, link }) => {
  const router = useRouter();
  return (
    <li className="mt-3">
      <Link href={link}>
        <a className="font-trebuchet-ms text-white text-opacity-50 cursor-pointer inline-flex items-center">
          {children}{" "}
          {router.locale === "en" ? (
            <i className="mx-2 fa fa-angle-right"></i>
          ) : (
            <i className="mx-2 fa fa-angle-left"></i>
          )}
        </a>
      </Link>
    </li>
  );
};

export default FooterMenuItem;
