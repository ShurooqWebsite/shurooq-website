import React, { useEffect, useState } from "react";
import Main from "../../layout/Main";
import Page from "../../components/Page/Page";
import language from "../../components/JSON/locale.json";
import { useRouter } from "next/router";

const Destinations = ({ data }) => {
  const router = useRouter();
  const localeKey = router.locale === "en" ? "english" : "arabic";
  let [destinationData, setDestinationData] = useState([]);
  let [tags, setTags] = useState(language.page_tags[localeKey]);
  const contentData = {
    heading: language.portfolio[localeKey].title,
    description: language.portfolio[localeKey].desc,
  };

  const sortPortfolio = () => {
    return (a, b) => {
      if (a.attributes.position === b.attributes.position) {
        return 0;
      }
      if (a.attributes.position === null) {
        return 1;
      }
      if (b.attributes.position === null) {
        return -1;
      }
      return a.attributes.position < b.attributes.position ? -1 : 1;
    };
  };

  useEffect(() => {
    const destination = data.data.sort(sortPortfolio());
    setDestinationData(destination);
  }, [data]);

  return (
    <Page
      data={destinationData}
      setData={setDestinationData}
      tempData={data.data}
      routeURL={"/portfolio/"}
      contentData={contentData}
      tags={tags}
      setTags={setTags}
    />
  );
};

export async function getServerSideProps(context) {
  const { locale } = context;
  const res = await fetch(
    `${process.env.baseURL}/api/destinations?locale=${locale}&populate=*`
  );
  const data = await res.json();
  return {
    props: { key: Math.random(), data },
  };
}

export default Destinations;

Destinations.PageLayout = Main;
