import Head from "next/head";
import React, { useEffect, useState } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useRouter } from "next/router";

const Main = ({ children }) => {
  let router = useRouter();
  const [menus, setMenus] = useState();
  const [logo, setLogo] = useState();

  useEffect(async () => {
    const { locale } = router;
    const res = await fetch(
      `${process.env.baseURL}/api/menus/nav-${locale}`
    ).then((r) => r.json());
    const resLogo = await fetch(
      `https://cms.shurooq.gov.ae/api/logo?locale=${locale}&populate=*`
    ).then((r) => r.json());
    setLogo(resLogo);
    setMenus(res);
  }, [router.locale]);

  return (
    <>
      <Head>
        <link
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          rel="stylesheet"
        />
        <link rel="shortcut icon" href="/favicon.png" />
        <link
          rel="apple-touch-icon"
          sizes="76x76"
          href="/apple-touch-icon.png"
        />
        {/* <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        /> */}
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#ffffff" />
      </Head>
      <div className="bg-white main-naviigation">
        <Navbar menus={menus} logo={logo?.data.attributes} />
      </div>
      {children}
      <Footer />
    </>
  );
};

export default Main;
