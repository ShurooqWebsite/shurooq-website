import Image from "next/image";
import React, { useRef } from "react";
import Breadcrumb from "../components/Breadcrumb";
import Main from "../layout/Main";
import Link from "next/link";
import OurStrategy from "../public/imgs/Our-Strategy-New.jpg";
import DefaultFeatured from "../public/imgs/default-featured.jpg";
import ReadMoreImg from "../public/imgs/read-more.png";
import AboutHeroIcon from "../public/imgs/about_hero_icon.png";
import Chairman from "../public/imgs/chairman.png";
import ChairmanVideo from "../public/imgs/chairman_video.png";
import TitleStart from "../public/imgs/title_start.png";
import Business3 from "../public/imgs/pillars/People.png";
import Business2 from "../public/imgs/pillars/Sustainabilty.png";
import Business4 from "../public/imgs/pillars/Profit.png";
import Business1 from "../public/imgs/pillars/Quality.png";
import CoreValues from "../public/imgs/core_values.png";
import Business5 from "../public/imgs/business5.jpg";
import Arrowleft from "../public/imgs/arrow_left.png";
import ArrowRight from "../public/imgs/arrow_right.png";
import Excellence from "../public/imgs/exellence.png";
import Quality from "../public/imgs/quality.png";
import Star from "../public/imgs/star.png";
import StarFaculty from "../public/imgs/start_faculty.png";
import Marquee from "react-easy-marquee";
import Award1 from "../public/imgs/award1.png";
import Award2 from "../public/imgs/award2.png";
import Award3 from "../public/imgs/award3.png";
import Award4 from "../public/imgs/award4.png";
import Award5 from "../public/imgs/award5.png";
import Award6 from "../public/imgs/award6.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import language from "../components/JSON/locale.json";
import { useRouter } from "next/router";
import team1 from "../public/imgs/team1.png";
import team2 from "../public/imgs/team2.png";
import team3 from "../public/imgs/team3.png";
import cx from "classnames";
import annoucment1 from "../public/imgs/annoucment1.png";
import avatar1 from "../public/imgs/avatar1.png";
import SliderArrow from "../components/SliderArrow";
import NextSEO from "../components/Next-SEO";

const AboutUs = ({ awardsLogo }) => {
  let sliderRef = useRef(null);
  let sliderRef1 = useRef(null);
  const router = useRouter();
  const localeKey = router.locale === "en" ? "english" : "arabic";
  const pillarImages = [Business4, Business2, Business1, Business3, Business5];
  const settings = {
    dots: false,
    infinite: true,
    arrows: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  const settings1 = {
    dots: false,
    infinite: true,
    arrows: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  const gotoNext = (slider) => {
    slider.current.slickNext();
  };
  const gotoPrev = (slider) => {
    slider.current.slickPrev();
  };

  const ScrollToStrategy = () => {
    var elmntToView = document.getElementById("strategy");
    elmntToView.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <NextSEO
        title="About Us -Shurooq"
        desc="Shurooq is the driving force behind the transformation of Sharjah. Guided by our traditions and inspired by innovation, we are committed to enhancing Sharjah’s appeal as an investment, tourism, and business destination"
        image={DefaultFeatured}
      />
      <div className="bg-gray-100">
        <section className="hero relative w-full min-h-screen p-6 lg:p-8">
          {/* <Breadcrumb
          list={[
            { text: "Home", href: "#" },
            { text: "About Us", href: "#" },
          ]}
        /> */}
          <div className="mt-4 md:mt-0 w-full px-6 md:w-3/4 mx-auto md:absolute md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
            <h1 className="text-4xl md:text-5xl font-black  text-white text-center ">
              {language.about_us_slider_title[localeKey][0]}
              <br className="hidden md:block" />{" "}
              {language.about_us_slider_title[localeKey][1]}
            </h1>
            <p className="text-white text-center mt-12 w-50">
              {language.about_us_slider_desc[localeKey]}
            </p>
            <div
              className="flex justify-center flex-col md:flex-row mt-6 cursor-pointer"
              onClick={ScrollToStrategy}
            >
              <a className="flex text-center justify-center text-white items-center read-link">
                {localeKey === "english" ? (
                  <span className="arrow-right" />
                ) : (
                  <span className="arrow-left" />
                )}
                <span className="font-bold">
                  {language.about_us_learnmore[localeKey]}
                </span>
              </a>
              {/* <button className="md:ml-12 mt-8 md:mt-0 bg-theme-primary rounded px-5 py-3 text-white">
              See Chairman&quot;s Message
            </button> */}
            </div>
          </div>
          <a href="#message-section" className="scroll-links">
            <i>{language.main_scroll_down[localeKey]}</i>
            <span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7.5 9.75034L3.75 6.00034L7.5 2.25034"
                  stroke="#A4CF5F"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
        </section>
        {/* <section
        className="relative chairman-message grid grid-cols-6 lg:my-4 p-6 lg:p-14 lg:pr-0"
        id="message-section"
      >
        <div className="col-span-full lg:w-6/12 xl:w-5/12 z-50 lg:absolute lg:mt-12">
          <h3 className="font-black home-title">Chairman&quot;s Message</h3>
          <div className="shadow-md rounded-sm mt-10 p-6 bg-white chairman-box">
            <div className="sm:flex items-center">
              <div className="shrink-0 w-full sm:w-auto">
                <Image alt="" src={Chairman} />
              </div>
              <p className="sm:ml-2 text-sm">
                On the 23rd of April 2019, the Sharjah Investment Opportunities
                and Development Authority unveiled two exciting and future
                deﬁning projects for the city. The Scroll Monument and the House
                of Wisdom.
              </p>
            </div>
            <p className="mt-2 text-sm">
              The Scroll, this visually striking artwork is a contemporary
              interpretation of the ancient Arabic scroll and a monument to
              celebrate Sharjah as the UNESCO World Book Capital for 2019.
            </p>
            <p className="mt-2 text-sm">
              The House of Wisdom, which opened on 9 December 2020, is an iconic
              Library and Cultural Center, designed by international
              architecture ﬁrm Foster + Partners.
            </p>
          </div>
        </div>
        <div className="mt-4 lg:mt-0 col-span-full lg:col-span-4 lg:col-start-3">
          <Image alt="" src={ChairmanVideo} />
        </div>
      </section> */}
        {/* <section className="meet-our-leaders p-6 lg:pb-20 hidden">
        <div className="grid grid-cols-3 gap-6 items-end">
          <div className="col-span-full md:col-span-1 mb-3">
            <h4 className="font-black text-2xl home-title mb-3">
              Meet Our
              <br />
              Leaders
            </h4>
            <p className="mb-6 w-[90%]">
              Developing Sharjah&quot;s business potential, cultural heritage
              and natural beauty for today and generations to come.
            </p>
            <div className="flex items-center w-[90%]">
              <a href="#" className="flex items-center mr-auto">
                <Image alt="" src={TitleStart} />
                <span className="font-bold ml-2">Our Leaders</span>
              </a>
              <div className="flex items-center mt-2">
                <SliderArrow
                  onClick={(e) => {
                    gotoPrev(sliderRef);
                  }}
                  direction="left"
                ></SliderArrow>
                <SliderArrow
                  onClick={(e) => {
                    gotoNext(sliderRef);
                  }}
                ></SliderArrow>
              </div>
            </div>
          </div>
          <div className="col-span-full md:col-span-2">
            <Slider ref={sliderRef} {...settings}>
              <div className="team-image">
                <div className="team-image-container">
                  <Image alt="" layout="responsive" src={team1} />
                  <div className="team-info">
                    <h6>Lorem Lipsum</h6>
                    <p>CEO</p>
                  </div>
                </div>
              </div>
              <div className="team-image">
                <div className="team-image-container">
                  <Image alt="" layout="responsive" src={team2} />
                  <div className="team-info">
                    <h6>Lorem Lipsum</h6>
                    <p>CEO</p>
                  </div>
                </div>
              </div>
              <div className="team-image">
                <div className="team-image-container">
                  <Image alt="" layout="responsive" src={team3} />
                  <div className="team-info">
                    <h6>Lorem Lipsum</h6>
                    <p>CEO</p>
                  </div>
                </div>
              </div>
              <div className="team-image">
                <div className="team-image-container">
                  <Image alt="" layout="responsive" src={team1} />
                  <div className="team-info">
                    <h6>Lorem Lipsum</h6>
                    <p>CEO</p>
                  </div>
                </div>
              </div>
              <div className="team-image">
                <div className="team-image-container">
                  <Image alt="" layout="responsive" src={team2} />
                  <div className="team-info">
                    <h6>Lorem Lipsum</h6>
                    <p>CEO</p>
                  </div>
                </div>
              </div>
              <div className="team-image">
                <div className="team-image-container">
                  <Image alt="" layout="responsive" src={team3} />
                  <div className="team-info">
                    <h6>Lorem Lipsum</h6>
                    <p>CEO</p>
                  </div>
                </div>
              </div>
            </Slider>
          </div>
        </div>
      </section> */}
        {/* about us should include our core values “our strategy” under the leaders
      section. */}
        <section id="strategy" className="p-6 lg:p-8">
          {/* <span className="bg-theme-primary text-sm py-1 px-3 rounded">
            {language.about_us_strategy_title[localeKey]}
          </span> */}
          <h2 className="text-4xl font-black mt-4 home-title">
            {language.about_us_strategy_title[localeKey]}
          </h2>
          <div className="flex items-end flex-wrap">
            <p
              className={cx(
                "text-xl w-2/3 text-black text-opacity-50 values-width",
                localeKey === "english" ? "mr-auto" : "ml-auto"
              )}
            >
              {language.about_us_strategy_desc[localeKey]}
            </p>
            {/* <div className="shrink-0">
            <p className="font-bold text-xl mb-2">
              {language.about_us_match[localeKey]}
            </p>
            <Link href="/contact">
              <a className="text-sm flex items-center read-link">
                <span
                  className={cx(
                    "read-more-img",
                    localeKey === "english" ? "mr-2" : "ml-2"
                  )}
                >
                  <Image alt="" src={ReadMoreImg} />
                </span>
                {language.about_us_business[localeKey]}
              </a>
            </Link>
          </div> */}
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-12 justify-center">
            <div className="lg:col-span-7 order-2 lg:order-1 bg-white sharjah-boxs strategic_pillars">
              <div className="font-bold text-4xl mt-6 ml-6">
                {language.about_us_pillar_title[localeKey]}
              </div>
              <div className="mt-6">
                <div className="grid gap-4 p-4 grid-cols-2 ">
                  {language.about_us_pillar_points[localeKey].map(
                    (pillarPoint, idx) => (
                      <div key={idx} className="col-span-1">
                        <div className="business-item">
                          <Image alt="" src={pillarImages[idx]} />
                          <div className="business1-img"></div>
                          <h3 className="text-xl font-bold">
                            {pillarPoint.title}
                          </h3>
                          {pillarPoint.desc.map((des, id) => (
                            <p key={id} className="text-sm mt-3 leading-6 my-6">
                              <li className="list-none">{des}</li>
                            </p>
                          ))}
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
            <div className="flex justify-center lg:col-span-5 order-1 lg:order-2">
              <Image alt="" src={OurStrategy} />
            </div>
          </div>
          <section className="p-6 xl:p-6 lg:pr-0 mt-5 bg-white">
            {/* <section className="grid gap-4 grid-cols-12 items-center"> */}
            <div className="col-span-full lg:col-span-8 xl:col-span-8">
              <div className="components-div-wrap">
                <div className="components-subdiv-wrap">
                  <ul className="components-ul-wrap">
                    {language.about_us_points[localeKey].map((point, idx) => (
                      <li key={idx} className="mt-2 flex items-start">
                        <a>
                          <span className="text-xl font-bold">
                            {point.title}
                          </span>
                          {point.points.map((subpoint, id) => (
                            <div key={id} className="text-sm mt-3">
                              <span
                                className={cx(
                                  "shrink-0",
                                  localeKey === "english" ? "mr-2" : "ml-2"
                                )}
                              >
                                <span className="dot"></span>
                              </span>
                              {subpoint}
                            </div>
                          ))}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            {/* </section> */}
          </section>
        </section>

        {/* About us page all the sections under leaders should be removed after
      adding our core values. */}
        {/* <section className="relative grid grid-cols-6 lg:my-4 p-6 lg:p-14 lg:pr-0">
        <div className="col-span-full lg:w-8/12 xl:w-8/12 z-50 lg:absolute lg:mt-12">
          <div className="shadow-md rounded-sm mt-12 lg:p-16 xs: p-6 bg-white guarante-info">
            <h3 className="font-black text-3xl home-title mt-6">
              Guarantee Of Excellence
            </h3>
            <p className="mt-5">
              The Sharjah Investment and Development Authority, also known as
              Shurooq, was established as per the Emiri Decree no.2 of 2009 that
              was issued by His Highness Sheikh Dr. Sultan bin Muhammad Al
              Qasimi, Member of the Supreme Council Ruler of Sharjah, for which
              it shall perform the following tasks:
            </p>
            <p className="mt-6">
              As an independent government entity, Shurooq has been empowered to
              work with investors across different sectors to develop
              tailor-made investment and development opportunities that are
              aligned with the strategic objectives of Sharjah and that further
              diversify the Emirate&quot;s economy.
            </p>
          </div>
        </div>
        <div className="mt-4 lg:mt-0 col-span-full lg:col-span-3 lg:col-start-4">
          <Image alt="" src={Excellence} />
        </div>
      </section>
      <section className="quality p-6 lg:p-8 lg:pl-0">
        <div className="grid grid-cols-6 gap-6">
          <div className="col-span-full lg:col-span-3 order-2 lg:order-1">
            <Image alt="" src={Quality} />
          </div>
          <div className="col-span-full lg:col-span-3 order-1 lg:order-2 lg:right-20 xs: right-0 corporate-info">
            <div className="bg-white mt-10 lg:p-20 xs: p-6">
              <h3 className="font-black text-3xl home-title">
                Quality and Corporate Excellence
              </h3>
              <p className="font-bold" style={{ fontSize: 16 }}>
                <span className="text-black">
                  “ Sharjah Investment and Development Authority (Shurooq) is
                  committed to the future of Sharjah. We balance generating
                  return on investments with our genuine commitment to develop
                  projects that benefit{" "}
                </span>
                citizens, residents and visitors alike.
              </p>
            </div>
          </div>
        </div>
      </section>
      <div className="relative">
        <section className="faculty bg-white p-6 lg:px-8 lg:pt-8 lg:py-14">
          <div className="grid grid-cols-6 gap-6">
            <div className="col-span-full lg:col-span-4">
              <h4 className="text-2xl home-title">Facilities</h4>
              <ul>
                <li className="mt-6 flex items-start">
                  <span className="shrink-0">
                    <Image alt="" src={Star} />
                  </span>
                  <span className="ml-3">
                    Evaluate Infrastructure projects in the various investment,
                    tourist and heritage areas and set the necessary programs
                    for their completion.
                  </span>
                </li>
                <li className="mt-6 flex items-start">
                  <span className="shrink-0">
                    <Image alt="" src={Star} />
                  </span>
                  <span className="ml-3">
                    Remove the obstacles facing the investment activity and
                    provide all possible facilities and incentives for
                    investors.
                  </span>
                </li>
                <li className="mt-6 flex items-start">
                  <span className="shrink-0">
                    <Image alt="" src={Star} />
                  </span>
                  <span className="ml-3">
                    Establish a comprehensive information center and prepare a
                    media plan to encourage all types of investments upon
                    coordination with relevant entities to issue necessary media
                    material.
                  </span>
                </li>
                <li className="mt-6 flex items-start">
                  <span className="shrink-0">
                    <Image alt="" src={Star} />
                  </span>
                  <span className="ml-3">
                    Prepare the infrastructure of investment project and update
                    and upgrade existing one, and establish special investment
                    areas.
                  </span>
                </li>
                <li className="mt-6 flex items-start">
                  <span className="shrink-0">
                    <Image alt="" src={Star} />
                  </span>
                  <span className="ml-3">
                    Cooperate with the government departments, institutions,
                    authorities, and members of the community to develop and
                    promote the Emirate as an investment destination in the
                    state to enhance the reputation and position of the Emirate
                    at the local and international levels.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="awards p-6 lg:px-8 lg:py-20 ">
          <div className="grid grid-cols-6 items-center gap-6">
            <div className="col-span-full lg:col-span-2 order-2 mt-8 lg:order-1">
              <Marquee
                duration={20000}
                background="#F4F4F4"
                height="300px"
                width="100%"
                axis="Y"
                align="center"
                pauseOnHover={true}
                className="block"
                reverse
              >
                <div className="grid grid-cols-6 gap-8">
                  {awardsLogo.data.map((award, _idx) => (
                    <div
                      className="col-span-2 flex justify-center p-3"
                      key={_idx}
                    >
                      <Image
                        alt=""
                        src={`${process.env.baseURL}${award.attributes.image.data.attributes.url}`}
                        height={"120px"}
                        width={"200px"}
                        className="object-contain max-h-[70px] awards-logo-img"
                      />
                    </div>
                  ))}
                </div>
              </Marquee>

              <a
                href="#"
                className="flex text-center text-black items-center mt-12"
              >
                <Image alt="" src={TitleStart} />
                <span className="ml-2 font-bold">More Awards</span>
              </a>
            </div>
            <div className="col-span-full lg:col-span-4 order-1 lg:order-2 lg:pl-12 innovation-info">
              <span className="bg-theme-primary text-sm py-1 px-3 rounded">
                Awards
              </span>
              <div className="grid grid-cols-6 gap-6">
                <div className="col-span-3 mt-8">
                  <h3 className="font-black home-title text-4xl">
                    40+ awards for
                    <br />
                    digital innovation
                  </h3>
                </div>
                <div className="col-span-full mt-6">
                  <p className="text-lg text-black text-opacity-50">
                    Designs by the Sharjah regularly get recognition from the
                    professional community via design platforms and
                    international design competitions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="absolute top-1/2 right-8 -translate-y-1/2 w-96 hidden xl:block">
          <Image alt="" src={StarFaculty} />
        </div>
      </div>
      <section className="annual p-6 lg:p-12 bg-white">
        <div className="grid items-center gap-6 grid-cols-3">
          <div className="col-span-full md:col-span-1">
            <h3 className="font-black text-3xl home-title">
              Annual Participations
            </h3>
            <div className="flex items-center mt-8">
              <div className="flex items-center">
                <SliderArrow
                  onClick={(e) => {
                    gotoPrev(sliderRef1);
                  }}
                  direction="left"
                ></SliderArrow>
                <SliderArrow
                  onClick={(e) => {
                    gotoNext(sliderRef1);
                  }}
                ></SliderArrow>
              </div>
            </div>
          </div>
          <div className="col-span-full md:col-span-2">
            <Slider ref={sliderRef1} {...settings1}>
              <div className="annoucment-card">
                <div className="relative">
                  <Image alt="" src={annoucment1} layout="responsive" />
                  <div className="absolute top-2 left-2 bg-theme-primary text-xs py-1 px-3 rounded">
                    corporate
                  </div>
                  <small className="absolute right-2 top-3 -translate-y-1 text-white">
                    March 7, 2021
                  </small>
                  <div className="absolute right-5 -bottom-2 p-3 bg-white rounded">
                    <div className="flex">
                      <div className="w-10 mr-2 h-10">
                        <Image alt="" src={avatar1} layout="responsive" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold">Sophie Jullie</h4>
                        <div className="flex mt-1">
                          <i className="fa fa-map-marker-alt text-theme-primary mr-1" />
                          <p className="text-xs">Sarjah</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="annoucment-card">
                <div className="relative">
                  <Image alt="" src={annoucment1} layout="responsive" />
                  <div className="absolute top-2 left-2 bg-theme-primary text-xs py-1 px-3 rounded">
                    corporate
                  </div>
                  <small className="absolute right-2 top-3 -translate-y-1 text-white">
                    March 7, 2021
                  </small>
                  <div className="absolute right-5 -bottom-2 p-3 bg-white rounded">
                    <div className="flex">
                      <div className="w-10 mr-2 h-10">
                        <Image alt="" src={avatar1} layout="responsive" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold">Sophie Jullie</h4>
                        <div className="flex mt-1">
                          <i className="fa fa-map-marker-alt text-theme-primary mr-1" />
                          <p className="text-xs">Sarjah</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="annoucment-card">
                <div className="relative">
                  <Image alt="" src={annoucment1} layout="responsive" />
                  <div className="absolute top-2 left-2 bg-theme-primary text-xs py-1 px-3 rounded">
                    corporate
                  </div>
                  <small className="absolute right-2 top-3 -translate-y-1 text-white">
                    March 7, 2021
                  </small>
                  <div className="absolute right-5 -bottom-2 p-3 bg-white rounded">
                    <div className="flex">
                      <div className="w-10 mr-2 h-10">
                        <Image alt="" src={avatar1} layout="responsive" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold">Sophie Jullie</h4>
                        <div className="flex mt-1">
                          <i className="fa fa-map-marker-alt text-theme-primary mr-1" />
                          <p className="text-xs">Sarjah</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="annoucment-card">
                <div className="relative">
                  <Image alt="" src={annoucment1} layout="responsive" />
                  <div className="absolute top-2 left-2 bg-theme-primary text-xs py-1 px-3 rounded">
                    corporate
                  </div>
                  <small className="absolute right-2 top-3 -translate-y-1 text-white">
                    March 7, 2021
                  </small>
                  <div className="absolute right-5 -bottom-2 p-3 bg-white rounded">
                    <div className="flex">
                      <div className="w-10 mr-2 h-10">
                        <Image alt="" src={avatar1} layout="responsive" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold">Sophie Jullie</h4>
                        <div className="flex mt-1">
                          <i className="fa fa-map-marker-alt text-theme-primary mr-1" />
                          <p className="text-xs">Sarjah</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Slider>
          </div>
        </div>
      </section> */}
      </div>
    </>
  );
};

export async function getServerSideProps(context) {
  const { locale } = context;
  const res = await fetch(
    `${process.env.baseURL}/api/awards?locale=${locale}&populate=*`
  );
  const awardsLogo = await res.json();
  return {
    props: { key: Math.random(), awardsLogo },
  };
}

export default AboutUs;

AboutUs.PageLayout = Main;
