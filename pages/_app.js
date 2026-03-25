import "../styles/globals.scss";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { useState } from "react";

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const { locale } = router;
  const [direction, setDirection] = useState("");

  const updatePageProps = { ...pageProps, direction };

  useEffect(() => {
    const dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.dir = dir;
    document.body.style.fontFamily =
      locale === "ar" ? "FrutigerLTArabic" : "MetaProRegular";
    setDirection(dir);
  }, [locale]);

  const Layout = Component.PageLayout;
  if (Layout)
    return (
      <Layout>
        <Component {...updatePageProps} />
      </Layout>
    );
  return <Component {...updatePageProps} />;
}

export default MyApp;
