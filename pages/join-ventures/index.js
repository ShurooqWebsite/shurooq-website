import React, { useState } from "react";
import Main from "../../layout/Main";
import Page from "../../components/Page/Page";
import language from "../../components/JSON/locale.json";
import { useRouter } from "next/router";

const JoinVentures = ({ data }) => {
  const router = useRouter();
  const localeKey = router.locale === "en" ? "english" : "arabic";
  let [joinVenturesData, setjoinVenturesData] = useState(data.data);
  let [tags, setTags] = useState([]);
  const contentData = {
    heading: language.join_ventures[localeKey].title,
    description: language.join_ventures[localeKey].desc,
  };

  return (
    <Page
      data={joinVenturesData}
      setData={setjoinVenturesData}
      tempData={data.data}
      routeURL={"/join-ventures/"}
      contentData={contentData}
      tags={tags}
      setTags={setTags}
    />
  );
};

export async function getServerSideProps(context) {
  const { locale } = context;
  const res = await fetch(
    `${process.env.baseURL}/api/joint-ventures?locale=${locale}&populate=*`
  );
  const data = await res.json();
  return {
    props: { key: Math.random(), data },
  };
}

export default JoinVentures;

JoinVentures.PageLayout = Main;
