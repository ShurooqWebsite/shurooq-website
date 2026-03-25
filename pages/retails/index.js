import React, { useState } from "react";
import Main from "../../layout/Main";
import Page from "../../components/Page/Page";
import language from "../../components/JSON/locale.json";
import { useRouter } from "next/router";

const Retails = ({ data }) => {
  let [retailData, setRetailData] = useState(data.data);
  const router = useRouter();
  const localeKey = router.locale === "en" ? "english" : "arabic";
  const contentData = {
    heading: language.retails[localeKey].title,
    description: language.retails[localeKey].desc,
  };
  const tags = [];

  return (
    <Page
      data={retailData}
      setData={setRetailData}
      tempData={data.data}
      routeURL={"/retails/"}
      contentData={contentData}
      tags={tags}
    />
  );
};

export async function getServerSideProps(context) {
  const { locale } = context;
  const res = await fetch(
    `${process.env.baseURL}/api/retails?locale=${locale}&populate=*`
  );
  const data = await res.json();
  return {
    props: { key: Math.random(), data },
  };
}

export default Retails;

Retails.PageLayout = Main;
