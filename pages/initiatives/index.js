import React, { useState } from "react";
import Main from "../../layout/Main";
import Page from "../../components/Page/Page";
import language from "../../components/JSON/locale.json";
import { useRouter } from "next/router";

const Initiatives = ({ data }) => {
  const router = useRouter();
  const localeKey = router.locale === "en" ? "english" : "arabic";
  let [intiativeData, setInitiativeData] = useState(data.data);
  let [tags, setTags] = useState([]);
  const contentData = {
    heading: language.initiatives[localeKey].title,
    description: language.initiatives[localeKey].desc,
  };

  return (
    <Page
      data={intiativeData}
      setData={setInitiativeData}
      tempData={data.data}
      routeURL={"/initiatives/"}
      contentData={contentData}
      tags={tags}
      setTags={setTags}
    />
  );
};

export async function getServerSideProps(context) {
  const { locale } = context;
  const res = await fetch(
    `${process.env.baseURL}/api/initiatives?locale=${locale}&populate=*`
  );
  const data = await res.json();
  return {
    props: { key: Math.random(), data },
  };
}

export default Initiatives;

Initiatives.PageLayout = Main;
