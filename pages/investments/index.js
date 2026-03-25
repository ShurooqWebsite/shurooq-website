import React, { useState } from "react";
import Main from "../../layout/Main";
import Page from "../../components/Page/Page";
import language from "../../components/JSON/locale.json";
import { useRouter } from "next/router";

const Investments = ({ data }) => {
  const router = useRouter();
  const localeKey = router.locale === "en" ? "english" : "arabic";
  let [investmentData, setInvestmentData] = useState(data.data);
  let [tags, setTags] = useState([]);
  const contentData = {
    heading: language.investments[localeKey].title,
    description: language.investments[localeKey].desc,
  };

  return (
    <Page
      data={investmentData}
      setData={setInvestmentData}
      tempData={data.data}
      routeURL={"/investments/"}
      contentData={contentData}
      tags={tags}
      setTags={setTags}
    />
  );
};

export async function getServerSideProps(context) {
  const { locale } = context;
  const res = await fetch(
    `${process.env.baseURL}/api/investments?locale=${locale}&populate=*`
  );
  const data = await res.json();
  return {
    props: { key: Math.random(), data },
  };
}

export default Investments;

Investments.PageLayout = Main;
