import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect, useMemo } from "react";
import Breadcrumb from "../components/Breadcrumb";
import Calendar from "../public/imgs/calendar-todo.png";
import ReadMoreImg from "../public/imgs/read-more.png";
import DefaultFeatured from "../public/imgs/default-featured.jpg";
import TitleStart from "../public/imgs/title_start.png";
import moment from "moment";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import language from "../components/JSON/locale.json";
import { useRouter } from "next/router";
import NextSEO from "../components/Next-SEO";
import Pagination from "react-responsive-pagination";
import cx from "classnames";

const NewsPage = ({ news }) => {
  const router = useRouter();
  const [newsData, setNewsData] = useState(news.data);
  const [tempNewsData] = useState(news.data);
  const [currentPage, setCurrentPage] = useState(
    Object.keys(router.query).length ? Number(router.query.id) : 1
  );
  const [openSearch, setOpenSearch] = useState(false);
  const [startDate, setStartDate] = useState(null);
  const localeKey = router.locale === "en" ? "english" : "arabic";
  const [tags, setTags] = useState(language.news_tags[localeKey]);

  const sortedNews = newsData.sort(
    (a, b) =>
      moment(b.attributes.publishedAt) - moment(a.attributes.publishedAt)
  );

  const handleTagChange = (tag) => {
    if (tag === tags[0].title) {
      setNewsData(tempNewsData);
    } else {
      const tempTag = tempNewsData.filter((item) => {
        const selectedTag = item.attributes.Category?.split(",").filter(
          (tagName) => tagName.toLowerCase().trim() === tag.toLowerCase()
        );
        if (selectedTag?.length) {
          return item;
        }
      });
      setNewsData(tempTag);
    }
    tags.map((tagValue) => {
      if (tagValue.title === tag) {
        tagValue.active = true;
      } else {
        tagValue.active = false;
      }
    });
    setTags([...tags]);
  };

  const handleSearch = (value) => {
    if (value.length) {
      const filteredData = tempNewsData.filter(
        (news) =>
          news.attributes.Category?.toLowerCase().indexOf(
            value.toLowerCase()
          ) !== -1
      );
      setNewsData(filteredData);
    } else {
      setNewsData(tempNewsData);
    }
  };

  const handleDateChange = (date) => {
    setStartDate(date);
    const filteredData = tempNewsData.filter(
      (news) =>
        moment(news.attributes.publishedAt).format("LL") ===
        moment(date).format("LL")
    );
    setNewsData(filteredData);
  };

  const handlePageChange = (pageNumber) => {
    if (pageNumber === 1) {
      router.push(`/news`);
    } else {
      router.push(`/news/page/${pageNumber}`);
    }
  };

  return (
    <>
      <NextSEO
        title="News & Updates - Shurooq"
        desc="Shurooq is the driving force behind the transformation of Sharjah. Guided by our traditions and inspired by innovation, we are committed to enhancing Sharjah’s appeal as an investment, tourism, and business destination"
        image={DefaultFeatured}
      />
      <div className="bg-gray-100">
        <section className="p-6 lg:p-8">
          <Breadcrumb
            color="black"
            list={[
              { text: "Home", href: "#" },
              { text: "News & Events", href: "#" },
            ]}
          />
          <h2 className="mt-20 text-3xl font-bold">
            {" "}
            {language.news_title[localeKey]}
          </h2>

          <div className="flex items-center flex-wrap">
            <div
              className={cx(
                "hidden flex text-center mt-7  text-black items-center",
                localeKey === "english" ? "mr-10" : "ml-10"
              )}
            >
              {localeKey === "english" ? (
                <span className="arrow-right" />
              ) : (
                <span className="arrow-left" />
              )}
            </div>
            <ul className="filter-ul list mt-7">
              {/* <DatePicker
                selected={startDate}
                onChange={(date) => handleDateChange(date)}
                placeholderText="Select Date"
              /> */}

              {tags.map((tag, idx) => (
                <li
                  className={tag.active && "active"}
                  onClick={() => handleTagChange(tag.title)}
                  key={idx}
                >
                  <a>{tag.title}</a>
                </li>
              ))}
              {/* <li className="select-location">
              <span>
                <svg
                  width="24"
                  height="25"
                  viewBox="0 0 24 25"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.6967 20.7612L13.4324 21.4385L12.6967 20.7612ZM11.3033 20.7612L10.5676 21.4385L11.3033 20.7612ZM18 10.5C18 11.0606 17.788 11.8125 17.36 12.718C16.9401 13.6064 16.3519 14.5608 15.6929 15.5028C14.3754 17.3859 12.8337 19.136 11.961 20.0838L13.4324 21.4385C14.3302 20.4633 15.9401 18.6383 17.3317 16.6493C18.0272 15.6552 18.6829 14.5994 19.1682 13.5726C19.6454 12.563 20 11.4949 20 10.5H18ZM12.039 20.0838C11.1663 19.136 9.62455 17.3859 8.30708 15.5028C7.64807 14.5608 7.05994 13.6064 6.64 12.718C6.21202 11.8125 6 11.0606 6 10.5H4C4 11.4949 4.35458 12.563 4.83182 13.5726C5.31711 14.5994 5.97284 15.6552 6.66833 16.6493C8.05988 18.6383 9.66976 20.4633 10.5676 21.4385L12.039 20.0838ZM6 10.5C6 7.18629 8.68629 4.5 12 4.5V2.5C7.58172 2.5 4 6.08172 4 10.5H6ZM12 4.5C15.3137 4.5 18 7.18629 18 10.5H20C20 6.08172 16.4183 2.5 12 2.5V4.5ZM11.961 20.0838C11.9609 20.084 11.9621 20.0827 11.9648 20.0808C11.9674 20.0789 11.9708 20.077 11.9748 20.0752C11.9828 20.0717 11.9915 20.07 12 20.07C12.0085 20.07 12.0172 20.0717 12.0252 20.0752C12.0292 20.077 12.0326 20.0789 12.0352 20.0808C12.0379 20.0827 12.0391 20.084 12.039 20.0838L10.5676 21.4385C11.3428 22.2805 12.6572 22.2805 13.4324 21.4385L11.961 20.0838Z"
                    fill="#919195"
                  />
                  <path
                    d="M15 10.5C15 12.1569 13.6569 13.5 12 13.5C10.3431 13.5 9 12.1569 9 10.5C9 8.84315 10.3431 7.5 12 7.5C13.6569 7.5 15 8.84315 15 10.5Z"
                    stroke="#A4CF5F"
                  />
                </svg>
              </span>
              <select>
                <option>Location</option>
                <option>India</option>
              </select>
            </li> */}
              {/* <li className="last-li">
                <a href="#" className="btn-green-search" onClick={() => setOpenSearch(!openSearch)}>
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
              {openSearch && (
                <input
                  placeholder="Search"
                  className="input-green-search"
                  onChange={(e) => handleSearch(e.target.value)}
                />
              )} */}
            </ul>
          </div>
          {sortedNews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-x-4 gap-y-8 mt-4">
              {sortedNews.map((item, idx) => (
                <Link key={idx} href={`/news/${item.attributes.slug}`}>
                  <div
                    className="col-span-1 news-item"
                    style={{ cursor: "pointer" }}
                  >
                    <div className="relative">
                      <Image
                        objectFit="cover"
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
                        <span className="bg-theme-primary absolute text-xs py-1 px-3 rounded top-3 left-3 hidden">
                          {item.attributes.Category.split(",")[0]}
                        </span>
                      )}
                    </div>
                    <div>
                      <small className="text-xs">
                        {moment(item.attributes.publishedAt).format(
                          "DD-MM-YYYY"
                        )}
                      </small>
                      <p className="font-bold news-title">
                        {item.attributes.Heading}
                      </p>
                      {item.attributes.Content && (
                        <p className="text-sm cultural-description">
                          <div
                            className="news-description"
                            dangerouslySetInnerHTML={{
                              __html: item.attributes.Content.replace(
                                /<\/?[^>]+(>|$)/g,
                                ""
                              ),
                            }}
                          ></div>
                        </p>
                      )}
                      <a
                        href="#"
                        className="text-xs mt-4 font-bold flex items-center read-link"
                      >
                        {localeKey === "english" ? (
                          <span className="arrow-right" />
                        ) : (
                          <span className="arrow-left" />
                        )}
                        {language.read_more[localeKey]}
                      </a>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="search_criteria">
              {language.no_items_found[localeKey]}
            </div>
          )}
        </section>
        <Pagination
          current={currentPage}
          total={news.meta.pagination.total}
          onPageChange={(pageNumber) => handlePageChange(pageNumber)}
        />
      </div>
    </>
  );
};

export default NewsPage;
