import Image from "next/image";
import React, { useRef, useState } from "react";
import TitleStart from "../../public/imgs/title_start.png";
import ArticleCard from "../ArticleCard";
import DefaultFeatured from "../../public/imgs/default-featured.jpg";
import Arrowleft from "../../public/imgs/arrow_left.png";
import ArrowRight from "../../public/imgs/arrow_right.png";
import Gallery1 from "../../public/imgs/gallery01.png";
import Gallery2 from "../../public/imgs/gallery02.png";
import Gallery3 from "../../public/imgs/gallery03.png";
import Gallery4 from "../../public/imgs/gallery04.png";
import Gallery5 from "../../public/imgs/gallery05.png";
import Footer from "../../public/imgs/destination_footer.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import language from "../../components/JSON/locale.json";
import { useRouter } from "next/router";
import cx from "classnames";
import NextSEO from "../Next-SEO";

export default function Page(props) {
  const { data, setData, tempData, routeURL, contentData, tags, setTags } =
    props;
  const router = useRouter();
  const localeKey = router.locale === "en" ? "english" : "arabic";
  let [openSearch, setOpenSearch] = useState(false);

  const handleTagChange = (tag) => {
    if (tag === language.page_tags[localeKey][0].title) {
      setData(tempData);
    } else {
      const tempTag = tempData.filter((item) => {
        const selectedTag = item.attributes.tags
          ?.split(",")
          .filter(
            (tagName) => tagName.toLowerCase().trim() === tag.toLowerCase()
          );
        if (selectedTag?.length) {
          return item;
        }
      });
      setData(tempTag);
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
      const filteredData = tempData.filter(
        (destination) =>
          destination.attributes.name
            .toLowerCase()
            .indexOf(value.toLowerCase()) !== -1
      );
      setData(filteredData);
    } else {
      setData(tempData);
    }
  };

  function renderSearch({ desktop }) {
    return (
      <>
        <li
          className={cx("last-li", {
            "hidden lg:flex": desktop,
            flex: !desktop,
          })}
        >
          <a
            href="#"
            className="btn-green-search"
            onClick={() => setOpenSearch(!openSearch)}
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
        {openSearch && (
          <input
            placeholder="Search"
            className={cx("input-green-search", { "hidden lg:flex": desktop })}
            onChange={(e) => handleSearch(e.target.value)}
          />
        )}
      </>
    );
  }

  return (
    <>
      <NextSEO
        title={contentData.heading + " - Shurooq"}
        desc={contentData.description.substring(0, 180)}
        image={DefaultFeatured}
      />
      <section className="p-100 data-main-banner">
        <h2 className="font-bold text-black sub-text-title text-2xl">
          {contentData.heading}
        </h2>
        <p className="text-black text-opacity-70 mt-3">
          {contentData.description}
          {/* Developing Sharjah&apos;s business potential, cultural heritage and
          natural beauty for today and generations to come. */}
        </p>
        <div className={cx("flex lg:hidden items-center flex-wrap")}>
          <div
            className={cx(
              "flex text-center lg:mt-7 text-black items-center",
              localeKey === "english" ? "mr-auto" : "ml-auto"
            )}
          />
          <ul className={cx("filter-ul mt-7")}>
            {renderSearch({ desktop: false })}
          </ul>
        </div>
        <div className={cx("flex items-center flex-wrap ")}>
          <div
            className={cx(
              "flex text-center lg:mt-7 text-black items-center",
              localeKey === "english" ? "mr-auto" : "ml-auto"
            )}
          >
            <span className="hidden">
              <Image alt="" src={TitleStart} />
            </span>
          </div>

          <ul className={cx("filter-ul list mt-7")}>
            {tags.map((tag, idx) => (
              <li
                onClick={() => handleTagChange(tag.title)}
                key={idx}
                className={tag.active && "active"}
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
            {renderSearch({ desktop: true })}
          </ul>
        </div>
        {data.length > 0 ? (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 mt-10 gap-x-4 gap-y-10">
            {data.map((item, k) => (
              <article className="col-span-1" key={k}>
                <ArticleCard
                  data={item}
                  param={routeURL}
                  language={language}
                  localeKey={localeKey}
                />
              </article>
            ))}
          </div>
        ) : (
          <div className="search_criteria">
            {language.no_items_found[localeKey]}
          </div>
        )}
        {/* <a href="#" className="load-more">
          Load More{" "}
          <span>
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17.5 2.02073C16.5718 1.48483 15.4282 1.48483 14.5 2.02073L4.64359 7.71133C3.71539 8.24722 3.14359 9.2376 3.14359 10.3094V21.6906C3.14359 22.7624 3.71539 23.7528 4.64359 24.2887L14.5 29.9793C15.4282 30.5152 16.5718 30.5152 17.5 29.9793L27.3564 24.2887C28.2846 23.7528 28.8564 22.7624 28.8564 21.6906V10.3094C28.8564 9.2376 28.2846 8.24722 27.3564 7.71133L17.5 2.02073Z"
                stroke="#ffb71b"
              />
              <path
                d="M19.1818 14.6364L16 17.3637L12.8182 14.6364"
                stroke="#5F6062"
              />
            </svg>
          </span>
        </a> */}
      </section>
      {/* <section className="p-100 gallery-section-02">
        <div className="flex">
          <h2 className="font-bold sub-text-title text-2xl">Gallery</h2>
          <div className="flex items-center mt-2 ml-auto"> */}
      {/* <span
              className="cursor-pointer harrow-prev"
              onClick={(e) => {
                gotoPrev(sliderRef);
                gotoPrev(sliderRef1);
              }}
            >
              <Image alt="" src={Arrowleft} />
            </span>
            <span
              className="cursor-pointer ml-3 harrow-next"
              onClick={(e) => {
                gotoNext(sliderRef);
                gotoNext(sliderRef1);
              }}
            >
              <Image alt="" src={ArrowRight} />
            </span> */}
      {/* <SliderArrow
              onClick={(e) => {
                gotoPrev(sliderRef);
                gotoPrev(sliderRef1);
              }}
              direction="left"
            ></SliderArrow>
            <SliderArrow
              onClick={(e) => {
                gotoNext(sliderRef);
                gotoNext(sliderRef1);
              }}
            ></SliderArrow>
          </div>
        </div>
        <div className="mt-3">
          <Slider ref={sliderRef} {...settings1}>
            <div className="gallery2-img">
              <Image alt="" src={Gallery1} />
            </div>
            <div className="gallery2-img">
              <Image alt="" src={Gallery2} />
            </div>
            <div className="gallery2-img">
              <Image alt="" src={Gallery1} />
            </div>
            <div className="gallery2-img">
              <Image alt="" src={Gallery2} />
            </div>
          </Slider>
          <Slider ref={sliderRef1} {...settings}>
            <div className="gallery2-img">
              <Image alt="" src={Gallery3} />
            </div>
            <div className="gallery2-img">
              <Image alt="" src={Gallery4} />
            </div>
            <div className="gallery2-img">
              <Image alt="" src={Gallery5} />
            </div>
            <div className="gallery2-img">
              <Image alt="" src={Gallery3} />
            </div>
          </Slider>
        </div> */}
      {/* <div className="flex">
          <div className="ml-auto text-right">
            <div className="flex items-end justify-end font-bold text-black text-opacity-60">
              <span className="text-2xl text-black">01</span>
              <span className="mb-1 inline-block px-1">|</span>
              <span>10</span>
            </div>
            <span className="text-sm text-black text-opacity-60">
              next portfolio
            </span>
          </div>
        </div> */}

      {/* </section>
      <section className="grid sm:grid-cols-2 items-center investment-section hidden">
        <div className="col-span-1 p-12 ">
          <h1 className="md:text-xl lg:text-2xl xl:text-3xl font-bold text-black text-opacity-40">
            {language.page_bottom_content[localeKey]}
          </h1>
        </div>
        <div className="col-span-1">
          <Image layout="responsive" src={Footer} alt="" />
        </div>
      </section>

       */}
    </>
  );
}
