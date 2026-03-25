import Image from "next/image";
import Link from "next/link";
import React, { useState, forwardRef, useEffect } from "react";
import Breadcrumb from "../../components/Breadcrumb";
import Main from "../../layout/Main";
import Calendar from "../../public/imgs/calendar-todo.png";
import ReadMoreImg from "../../public/imgs/read-more.png";
import DefaultFeatured from "../../public/imgs/default-featured.jpg";
import TitleStart from "../../public/imgs/title_start.png";
import moment from "moment";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import language from "../../components/JSON/locale.json";
import { useRouter } from "next/router";
import cx from "classnames";
import ArticleCard from "../../components/ArticleCard";
import NextSEO from "../../components/Next-SEO";

const Search = ({
  destinations,
  news,
  retails,
  joinVentures,
  investments,
  initiatives,
}) => {
  const destinationsData = destinations.data.map((item) => {
    return { ...item, param: "/portfolio/" };
  });
  const retailsData = retails.data.map((item) => {
    return { ...item, param: "/retails/" };
  });
  const joinVenturesData = joinVentures.data.map((item) => {
    return { ...item, param: "/join-ventures/" };
  });
  const investmentsData = investments.data.map((item) => {
    return { ...item, param: "/investments/" };
  });
  const initiativesData = initiatives.data.map((item) => {
    return { ...item, param: "/initiatives/" };
  });
  const [newsData, setNewsData] = useState([]);
  const [data, setData] = useState([
    ...destinationsData,
    ...retailsData,
    ...joinVenturesData,
    ...investmentsData,
    ...initiativesData,
  ]);
  const router = useRouter();
  const localeKey = router.locale === "en" ? "english" : "arabic";

  useEffect(() => {
    document.getElementById("search").value = router.query.input;
  }, []);

  // const handleSearch = () => {
  //   const value = document.getElementById("search").value;
  //   if (value.length >= 3) {
  //     if (value.length) {
  //       const filteredNewsData = news.data.filter((news) => {
  //         if (news.attributes.Category) {
  //           return (
  //             news.attributes.Category.toLowerCase().indexOf(
  //               value.toLowerCase()
  //             ) !== -1
  //           );
  //         }
  //       });
  //       const filteredData = [
  //         ...destinations.data,
  //         ...news.data,
  //         ...retails.data,
  //         ...joinVentures.data,
  //         ...investments.data,
  //         ...initiatives.data,
  //       ].filter((item) => {
  //         if (item.attributes.name) {
  //           return (
  //             item.attributes.name
  //               .toLowerCase()
  //               .indexOf(value.toLowerCase()) !== -1
  //           );
  //         }
  //       });
  //       setNewsData(filteredNewsData);
  //       setData(filteredData);
  //     } else {
  //       setNewsData([]);
  //       setData([]);
  //     }
  //   } else {
  //     alert(language.search_min_char[localeKey]);
  //   }
  // };

  const handleSearch = () => {
    const value = document.getElementById("search").value;
    if (value.length >= 3) {
      router.push({
        pathname: `/search`,
        query: { input: value },
      });
    } else {
      alert(language.search_min_char[localeKey]);
    }
  };

  return (
    <>
      <NextSEO
        title="Search-Shurooq"
        desc="Shurooq is the driving force behind the transformation of Sharjah. Guided by our traditions and inspired by innovation, we are committed to enhancing Sharjah’s appeal as an investment, tourism, and business destination"
        image={DefaultFeatured}
      />
      <div className="bg-gray-100">
        <section className="p-6 lg:p-8">
          <div className="flex items-center justify-center mb-20">
            <>
              <input
                placeholder="Search"
                className="input-search"
                id="search"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
              />
              <li
                className={cx("last-li", {
                  "hidden lg:flex": false,
                  flex: true,
                })}
              >
                <a
                  href="#"
                  className="btn-green-search p-3 ml-2"
                  onClick={handleSearch}
                >
                  <svg
                    width="25"
                    height="25"
                    viewBox="0 0 25 25"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M14.1055 14.5L20.1055 20.5" stroke="white" />
                    <circle cx="9.60547" cy="10" r="5.5" stroke="white" />
                  </svg>
                </a>
              </li>
            </>
          </div>
          <h2 className="text-3xl mt-10 font-bold">
            {language.portfolio[localeKey].title}
          </h2>
          {data.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-4 gap-y-8 mt-4">
              {data.map(
                (item, idx) =>
                  idx < 4 && (
                    <article className="col-span-1" key={idx}>
                      <ArticleCard
                        data={item}
                        param={item.param}
                        language={language}
                        localeKey={localeKey}
                      />
                    </article>
                  )
              )}
            </div>
          ) : (
            <div className="search_criteria">
              {language.no_items_found[localeKey]}
            </div>
          )}
          <h2 className="text-3xl font-bold mt-10">
            {language.news_title[localeKey]}
          </h2>
          {newsData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-4 gap-y-8 mt-4">
              {newsData.map(
                (item, idx) =>
                  idx < 4 && (
                    <Link key={idx} href={`/news/${item.attributes.slug}`}>
                      <div
                        className="col-span-1 news-item"
                        style={{ cursor: "pointer" }}
                      >
                        <div className="relative">
                          <Image
                            alt=""
                            src={
                              item.attributes.Featured_Image.data
                                ? `${process.env.baseURL}${item.attributes.Featured_Image.data.attributes.url}`
                                : DefaultFeatured
                            }
                            layout="responsive"
                            width={1000}
                            height={800}
                          />
                          {item.attributes.Category && (
                            <span className="bg-theme-primary absolute text-xs py-1 px-3 rounded top-3 left-3">
                              {item.attributes.Category}
                            </span>
                          )}
                        </div>
                        <div>
                          <small className="text-xs">
                            {moment(item.attributes.publishedAt).format("LL")}
                          </small>
                          <p className="font-bold">{item.attributes.Heading}</p>
                          <p className="text-sm">
                            {item.attributes.Content.substring(0, 140)}...
                          </p>
                          <a
                            href="#"
                            className="text-xs mt-4 font-bold flex items-center read-link"
                          >
                            <span className="mr-2 read-more-img">
                              <Image alt="" src={ReadMoreImg} />
                            </span>
                            Read more
                          </a>
                        </div>
                      </div>
                    </Link>
                  )
              )}
            </div>
          ) : (
            <div className="search_criteria">
              {language.no_items_found[localeKey]}
            </div>
          )}
        </section>
      </div>
    </>
  );
};

export async function getServerSideProps(context) {
  const { locale, query } = context;
  const [destinations, news, retails, joinVentures, investments, initiatives] =
    await Promise.all([
      await fetch(
        `${process.env.baseURL}/api/destinations?filters[name][$contains]=${query.input}&locale=${locale}&populate=*`
      ).then((r) => r.json()),
      await fetch(
        `${process.env.baseURL}/api/news-updates?filters[Heading][$contains]=${query.input}&locale=${locale}&populate=*`
      ).then((r) => r.json()),
      await fetch(
        `${process.env.baseURL}/api/retails?filters[name][$contains]=${query.input}&locale=${locale}&populate=*`
      ).then((r) => r.json()),
      await fetch(
        `${process.env.baseURL}/api/joint-ventures?filters[name][$contains]=${query.input}&locale=${locale}&populate=*`
      ).then((r) => r.json()),
      await fetch(
        `${process.env.baseURL}/api/investments?filters[name][$contains]=${query.input}&locale=${locale}&populate=*`
      ).then((r) => r.json()),
      await fetch(
        `${process.env.baseURL}/api/initiatives?filters[name][$contains]=${query.input}&locale=${locale}&populate=*`
      ).then((r) => r.json()),
    ]);
  return {
    props: {
      key: Math.random(),
      news,
      destinations,
      retails,
      joinVentures,
      investments,
      initiatives,
    },
  };
}

export default Search;

Search.PageLayout = Main;
