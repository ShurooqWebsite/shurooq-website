import Image from "next/image";
import React, { useRef } from "react";
import Main from "../layout/Main";
import Link from "next/link";
import TitleStart from "../public/imgs/title_start.png";
import ReadMoreImg from "../public/imgs/read-more.png";
import Locker from "../public/imgs/locker.png";
import Culture from "../public/imgs/culture.png";
import Arrowleft from "../public/imgs/arrow_left.png";
import ArrowRight from "../public/imgs/arrow_right.png";
import SharjahAtGalance from "../public/imgs/sharjah_at_glance.png";
import DefaultFeatured from "../public/imgs/default-featured.jpg";
import Strategy from "../public/imgs/Shurooq Projects Presentation_V32 copy.jpg";
import CoreValues from "../public/imgs/core_values.png";
import SocialAggregator from "../public/imgs/social_aggregator.png";
import SocialAggregator2 from "../public/imgs/social_aggregator2.png";
import SocialAggregator3 from "../public/imgs/social_aggregator3.png";
import SocialAggregator4 from "../public/imgs/social_aggregator4.png";
import SocialAggregator5 from "../public/imgs/social_aggregator5.png";
import SocialAggregator6 from "../public/imgs/social_aggregator6.png";
import Galance1 from "../public/imgs/institute-icon.png";
import Galance2 from "../public/imgs/speaker-icon.png";
import Galance3 from "../public/imgs/waves-icon.png";
import Galance4 from "../public/imgs/doller-icon.png";
import Galance5 from "../public/imgs/newspaper-icon.png";
// import Galance6 from "../public/imgs/galance6.png";
// import Galance7 from "../public/imgs/galance7.png";
// import Galance8 from "../public/imgs/galance8.png";
// import Galance9 from "../public/imgs/galance4.png";
// import Galance10 from "../public/imgs/galance10.png";
import WhySharjahImg from "../public/imgs/sharjah-map-mobile-en.png";
import WhySharjahArabic from "../public/imgs/sharjah-map-mobile-ar.png";
import WhyShaIcon2 from "../public/imgs/why-sha-02.png";
import WhyShaIcon3 from "../public/imgs/why-sha-03.png";
import WhyShaIcon4 from "../public/imgs/why-sha-04.png";
import Business1 from "../public/imgs/business1.png";
import Business2 from "../public/imgs/business2.png";
import Business3 from "../public/imgs/business3.png";
import Business4 from "../public/imgs/business4.png";
import Business5 from "../public/imgs/business5.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick/lib/slider";
import SliderArrow from "../components/SliderArrow";
import Whysharjahpoints from "../components/Why-sharjah-points";
import language from "../components/JSON/locale.json";
import { useRouter } from "next/router";
import NextSEO from "../components/Next-SEO";

const SocialDatas = [
  SocialAggregator,
  SocialAggregator2,
  SocialAggregator3,
  SocialAggregator4,
  SocialAggregator5,
  SocialAggregator6,
];
const WhySharjah = ({ tweets }) => {
  console.log(tweets);
  // let sliderRef = useRef(null);
  const router = useRouter();
  const localeKey = router.locale === "en" ? "english" : "arabic";
  const glanceImages = [
    Galance1,
    Galance2,
    Galance3,
    Galance4,
    Galance5,
    // Galance6,
    // Galance7,
    // Galance8,
    // Galance9,
    // Galance10,
  ];
  let sliderRef1 = useRef(null);
  const gotoNext = (slider) => {
    slider.current.slickNext();
  };
  const gotoPrev = (slider) => {
    slider.current.slickPrev();
  };
  const settings = {
    dots: false,
    infinite: true,
    arrows: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    <>
      <NextSEO
        title="Why Sharjah - Shurooq"
        desc="Shurooq is the driving force behind the transformation of Sharjah. Guided by our traditions and inspired by innovation, we are committed to enhancing Sharjah’s appeal as an investment, tourism, and business destination"
        image={DefaultFeatured}
      />
      <div className="bg-gray-100">
        <section className="p-6 lg:p-8 ">
          <div className="grid grid-cols-12 mt-7 why-sha-imgs">
            <div className="col-span-full mt-8  md:mt-10 md:col-span-6 order-2 md:order-1 why-sha-info">
              <h2 className="font-black text-black text-opacity-90 text-2xl home-title">
                {language.main_whysharjah_title[localeKey]}
              </h2>
              <p className="text-black text-opacity-60 mt-3">
                {language.why_sharjah_desc[localeKey]}
              </p>
              {/* <a
              href="#"
              className="flex text-center mt-7 text-black items-center relative read-link"
            >
              <i className="read-more-img">
                <Image alt="" src={TitleStart} />
              </i>
              <span className="ml-3 font-bold text-light-black">
                Who are we
              </span>
            </a> */}
              <Whysharjahpoints language={language} localeKey={localeKey} />
            </div>
            <div className="col-span-full md:col-span-6 order-1 md:order-2 relative whysharjahimg-main">
              <Image
                alt=""
                src={localeKey === "english" ? WhySharjahImg : WhySharjahArabic}
              />
            </div>
          </div>

          {/* <div className="">
          <section className="grid gap-4 items-center lg:grid-cols-12 xl:grid-cols-11 justify-center">
            <div className="flex justify-center lg:block lg:col-span-6 xl:col-span-5 p-5 text-center">
              <div className="culturals-imgs">
                <Image alt="" src={Culture} />
                <p>
                  Shurroq compliments its resort by placing a great importance
                  on the quality of hospitality and comfort that they offer
                </p>
              </div>
            </div>
            <div className="lg:col-span-6 xl:pl-8">
              <div className="cultural-width">
                <h2 className="text-3xl font-bold">
                  Cultural and Industrial Hub of the U.A.E.
                </h2>
                <p className="mt-7 text-black text-opacity-70">
                  Over the years, Sharjah has grown into a centre for arts and
                  culture as well as a leading industrial hub. The emirate takes
                  a holistic and balanced approach to economic and social
                  development by creating human-centric experiences in
                  conjunction with the development of physical assets and
                  infrastructure.
                </p>
                <p className="mt-5 text-black text-opacity-70">
                  Sharjah’s cultural scene has flourished under the patronage of
                  His Highness Sheikh Dr. Sultan bin Muhammad Al Qasimi, Member
                  of the Supreme Council, Ruler of Sharjah. In 1998 Sharjah was
                  designated as UNESCO’s “Cultural Capital of the Arab World”
                  and today it is home to nearly a quarter of all of the
                  U.A.E.’s museums and to popular events such as the Sharjah
                  Biennial and the Sharjah International Book Fair.
                </p>
              </div>
            </div>
          </section>
        </div> */}
        </section>
        {/* Why Sharjah page shouldn’t contain Our Strategy */}
        {/* <section className="p-6 lg:p-8">
        <span className="bg-theme-primary text-sm py-1 px-3 rounded">
          Our Strategy
        </span>
        <h2 className="text-4xl font-black mt-4 home-title">Our Strategy</h2>
        <div className="flex items-end flex-wrap">
          <p className="mt-4 text-xl w-2/3 text-black text-opacity-50 values-width mr-auto">
            Sharjah Investment and Development Authority (Shurooq) is committed
            to enhance Sharjah’s appeal as an investment culture capital.
            Shurooq connects investors, corporations, and entrepreneurs with the
            right opportunities. Moreover, the authority is committed to ensure
            continuous growth of Sharjah’s image and forward strategic thinking
            in areas that cover Profit, Place-malting, Process, People and
            Partnership.
          </p>
          <div className="shrink-0">
            <p className="font-bold text-xl mb-2">Looks like a match?</p>
            <Link href="/contact">
              <a className="text-sm flex items-center read-link">
                <span className="mr-2 read-more-img">
                  <Image alt="" src={ReadMoreImg} />
                </span>
                Let’s go the business
              </a>
            </Link>
          </div>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-12 justify-center">
          <div className="lg:col-span-7 order-2 lg:order-1 bg-white sharjah-boxs">
            <div className="mt-6">
              <div className="grid gap-4 p-4 grid-cols-2 ">
                <div className="col-span-1">
                  <div className="business-item">
                    <Image alt="" src={Business4} />
                    <div className="business1-img"></div>
                    <h3 className="text-xl font-bold">PEOPLE</h3>
                    <p className="text-sm mt-3">
                      We will invest in and nurture talented and passionate
                      people and ensure we create the right environment that
                      brings out the best in them.
                    </p>
                  </div>
                </div>
                <div className="col-span-1">
                  <div className="business-item">
                    <Image alt="" src={Business2} />
                    <h3 className="text-xl font-bold">PARTNERS</h3>
                    <p className="text-sm mt-3">
                      We identify and cultivate mutually beneficial
                      relationships with strategic partners.
                    </p>
                  </div>
                </div>
                <div className="col-span-1">
                  <div className="business-item">
                    <Image alt="" src={Business1} />
                    <h3 className="text-xl font-bold">PROCESS</h3>
                    <p className="text-sm mt-3">
                      Ensure processes deliver fantastic outcomes, but are also
                      pragmatic, not slowing down our ability to work
                      effectively
                    </p>
                  </div>
                </div>
                <div className="col-span-1">
                  <div className="business-item">
                    <Image alt="" src={Business3} />
                    <h3 className="text-xl font-bold">PLACE-MAKING</h3>
                    <p className="text-sm mt-3">
                      To create places where people feel they belong and want to
                      spend time in
                    </p>
                  </div>
                </div>
                <div className="col-span-1">
                  <div className="business-item">
                    <Image alt="" src={Business5} />
                    <h3 className="text-xl font-bold">PROFIT</h3>
                    <p className="text-sm mt-3">
                      Our pragmatism extends to how we monetize and create value
                      for our stakeholders
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center lg:block lg:col-span-5 order-1 lg:order-2">
            <Image alt="" src={CoreValues} />
          </div>
        </div>
      </section> */}
        <section className="p-6 lg:p-8">
          <div className="grid gap-6 items-end lg:grid-cols-12 justify-center">
            <div className="flex justify-center lg:block lg:col-span-5 text-center">
              <Image alt="" src={SharjahAtGalance} />
              {/* <div className="sharjahatgalance"></div> */}
            </div>
            <div className="lg:col-span-7 mb-2">
              <div className="sharjah-width">
                <h2 className="text-4xl font-black home-title">
                  {language.sharjah_glance_title[localeKey]}
                </h2>
                {/* <p className="mt-7 text-xl text-black text-opacity-50">
                Sharjah Investment Opportunities and Development Authority
                (Shurooq) is committed to the future of Sharjah. We balance
                generating return on investments with our genuine commitment to
                develop projects that benefit
              </p>
              <p className="mt-5 text-black text-opacity-70">
                Over the years, Sharjah has grown into a centre for arts and
                culture as well as a leading industrial hub. The emirate takes a
                holistic and balanced approach to economic and social
                development by creating human-centric experiences in conjunction
                with the development of physical assets and infrastructure.
              </p> */}
                <p className="mt-5 text-black text-opacity-70">
                  {language.sharjah_glance_desc[localeKey]}
                </p>
              </div>
              <div className="bg-white mt-6 sharjah-boxs">
                <div className="grid gap-4 p-4 grid-cols-3 md:grid-cols-5 ">
                  {language.sharjah_glance_points[localeKey].map(
                    (glance, idx) => (
                      <div key={idx} className="col-span-1 sharjah-points">
                        <Image alt="" src={glanceImages[idx]} />
                        <p className="text-sm">{glance}</p>
                      </div>
                    )
                  )}
                  {/* <div className="col-span-1 sharjah-points">
                  <Image alt="" src={Galance1} />
                  <p className="text-sm">
                    Borders with all 6 emirates and Sultanate of Oman
                  </p>
                </div>
                <div className="col-span-1 sharjah-points">
                  <Image alt="" src={Galance2} />
                  <p className="text-sm">
                    An A-3 Moody’s ratings and a BBB-/A-3 Standard and Poor’s
                    rating
                  </p>
                </div>
                <div className="col-span-1 sharjah-points">
                  <Image alt="" src={Galance3} />
                  <p className="text-sm">1,117 new jobs created in 2020</p>
                </div>
                <div className="col-span-1 sharjah-points">
                  <Image alt="" src={Galance4} />
                  <p className="text-sm">
                    Air Arabia is the region’s first and largest low cost
                    airline
                  </p>
                </div>
                <div className="col-span-1 sharjah-points">
                  <Image alt="" src={Galance5} />
                  <p className="text-sm">Modern city</p>
                </div>

                <div className="col-span-1 sharjah-points">
                  <Image alt="" src={Galance6} />
                  <p className="text-sm">
                    Three deep water harbors / Seaports on Arabian Gulf and
                    Arabian Gulf - Khalid Port, Hamriya port & Khorfakkan port
                  </p>
                </div>
                <div className="col-span-1 sharjah-points">
                  <Image alt="" src={Galance7} />
                  <p className="text-sm">
                    USD 220 billion foreign investment (2020) with a 60%
                    increase between Q3-Q4 of 2020
                  </p>
                </div>
                <div className="col-span-1 sharjah-points">
                  <Image alt="" src={Galance8} />
                  <p className="text-sm">
                    100% foreign ownership with exemption of custom duties and
                    repatriation of capital and profits
                  </p>
                </div>
                <div className="col-span-1 sharjah-points">
                  <Image alt="" src={Galance9} />
                  <p className="text-sm">
                    Sharjah Airport (SHJ) reached 13.6 miilion passengers in
                    2019 with an estimate of 25 milion passengers capacity at
                    SIA by 2025
                  </p>
                </div>
                <div className="col-span-1 sharjah-points">
                  <Image alt="" src={Galance10} />
                  <p className="text-sm">
                    Largest SME sector in the region: 59,966+ of small
                    businesses (SMEs) of the UAE are based in Sharjah (MOE)
                    (2019)
                  </p>
                </div> */}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="p-100 gallery-section-02 hidden">
          <div className="flex items-end">
            {/* <div>
            <h3 className="text-2xl font-black home-title">
              Social Aggregator
            </h3>
            <p className="text-black text-opacity-75 mt-4">
              Developing Sharjah&apos;s business potential, cultural heritage
              <br />
              and natural beauty for today and generations to come.
            </p>
          </div> */}
            <div className="flex items-center mt-2 ml-auto">
              {/* <span
              className="cursor-pointer"
              onClick={(e) => {
                gotoPrev(sliderRef1);
              }}
            >
              <Image alt="" src={Arrowleft} />
            </span>
            <span
              className="cursor-pointer ml-3"
              onClick={(e) => {
                gotoNext(sliderRef1);
              }}
            >
              <Image alt="" src={ArrowRight} />
            </span> */}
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
          <div className="mt-3">
            <Slider ref={sliderRef1} {...settings}>
              <div className="why-slider-item">
                <div className="grid gap-4 grid-cols-12 mt-6">
                  <div className="col-span-full xl:col-span-7">
                    <div className="grid grid-cols-4 md:grid-cols-3 gap-4">
                      {SocialDatas.map((image, k) => (
                        <div className="col-span-2 md:col-span-1" key={k}>
                          <div className="relative aggregator-img">
                            <Image alt="" src={image} />
                            <div className="text-white absolute top-1 right-2">
                              <i className="fab fa-instagram"></i>
                            </div>
                            <div className="flex text-white absolute bottom-2 left-2">
                              <div className="">
                                <i className="fa fa-heart"></i>
                              </div>
                              <div className="flex flex-col ml-2 font-bold">
                                <span className="text-xs">12</span>
                                <span className="text-xs">1</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-full xl:col-span-5">
                    <div className="bg-white aggregator-bg p-4">
                      <div className="testimonial-head flex relative">
                        <div className="flex text-black text-opacity-40 absolute right-0 top-0">
                          <span className="ml-auto">
                            <i className="fab fa-twitter"></i>
                          </span>
                        </div>
                        <div className="w-12 h-12 rounded-full overflow-hidden  mt-2">
                          <Image alt="" src={SocialAggregator} />
                        </div>
                        <div className="flex flex-col mx-3 mt-2">
                          <p className="text-lg font-bold">Shurooq</p>
                          <div className="flex items-center">
                            <p className="text-xs font-bold">@_shurooq</p>
                            <p className="ml-3 text-black text-opacity-40 text-xs font-bold">
                              Sep 11
                            </p>
                          </div>
                        </div>
                      </div>
                      <p className="mt-4 text-black text-opacity-70">
                        The Sharjah Light Festival (SLF), a nine-day-long
                        festival held in February of each year, brings to life
                        12 popular landmarks across the city with a breathtaking
                        display of colours, lights and video installations. SLF
                        features a highly talented, diverse group of
                        international and local artists, experts in outdoor
                        special events.
                      </p>
                    </div>
                    <div className="bg-white aggregator-bg p-4 mt-4">
                      <div className="testimonial-head flex relative">
                        <div className="flex text-black text-opacity-40 absolute right-0 top-0">
                          <span className="ml-auto">
                            <i className="fab fa-twitter"></i>
                          </span>
                        </div>
                        <div className="w-12 h-12 rounded-full overflow-hidden  mt-2">
                          <Image alt="" src={SocialAggregator} />
                        </div>
                        <div className="flex flex-col mx-3 mt-2">
                          <p className="text-lg font-bold">Shurooq</p>
                          <div className="flex items-center">
                            <p className="text-xs font-bold">@_shurooq</p>
                            <p className="ml-3 text-black text-opacity-40 text-xs font-bold">
                              Sep 11
                            </p>
                          </div>
                        </div>
                      </div>
                      <p className="mt-4 text-black text-opacity-70">
                        The Sharjah Light Festival (SLF), a nine-day-long
                        festival held in February of each year, brings to life
                        12 popular landmarks across the city with a breathtaking
                        display of colours, lights and video installations. SLF
                        features a highly talented, diverse group of
                        international and local artists, experts in outdoor
                        special events.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="why-slider-item">
                <div className="grid gap-4 grid-cols-12 mt-6">
                  <div className="col-span-full xl:col-span-7">
                    <div className="grid grid-cols-4 md:grid-cols-3 gap-4">
                      {SocialDatas.map((image, k) => (
                        <div className="col-span-2 md:col-span-1" key={k}>
                          <div className="relative aggregator-img">
                            <Image alt="" src={image} />
                            <div className="text-white absolute top-1 right-2">
                              <i className="fab fa-instagram"></i>
                            </div>
                            <div className="flex text-white absolute bottom-2 left-2">
                              <div className="">
                                <i className="fa fa-heart"></i>
                              </div>
                              <div className="flex flex-col ml-2 font-bold">
                                <span className="text-xs">12</span>
                                <span className="text-xs">1</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-full xl:col-span-5">
                    <div className="bg-white aggregator-bg p-4">
                      <div className="testimonial-head flex relative">
                        <div className="flex text-black text-opacity-40 absolute right-0 top-0">
                          <span className="ml-auto">
                            <i className="fab fa-twitter"></i>
                          </span>
                        </div>
                        <div className="w-12 h-12 rounded-full overflow-hidden  mt-2">
                          <Image alt="" src={SocialAggregator} />
                        </div>
                        <div className="flex flex-col mx-3 mt-2">
                          <p className="text-lg font-bold">Shurooq</p>
                          <div className="flex items-center">
                            <p className="text-xs font-bold">@_shurooq</p>
                            <p className="ml-3 text-black text-opacity-40 text-xs font-bold">
                              Sep 11
                            </p>
                          </div>
                        </div>
                      </div>
                      <p className="mt-4 text-black text-opacity-70">
                        The Sharjah Light Festival (SLF), a nine-day-long
                        festival held in February of each year, brings to life
                        12 popular landmarks across the city with a breathtaking
                        display of colours, lights and video installations. SLF
                        features a highly talented, diverse group of
                        international and local artists, experts in outdoor
                        special events.
                      </p>
                    </div>
                    <div className="bg-white aggregator-bg p-4 mt-4">
                      <div className="testimonial-head flex relative">
                        <div className="flex text-black text-opacity-40 absolute right-0 top-0">
                          <span className="ml-auto">
                            <i className="fab fa-twitter"></i>
                          </span>
                        </div>
                        <div className="w-12 h-12 rounded-full overflow-hidden  mt-2">
                          <Image alt="" src={SocialAggregator} />
                        </div>
                        <div className="flex flex-col mx-3 mt-2">
                          <p className="text-lg font-bold">Shurooq</p>
                          <div className="flex items-center">
                            <p className="text-xs font-bold">@_shurooq</p>
                            <p className="ml-3 text-black text-opacity-40 text-xs font-bold">
                              Sep 11
                            </p>
                          </div>
                        </div>
                      </div>
                      <p className="mt-4 text-black text-opacity-70">
                        The Sharjah Light Festival (SLF), a nine-day-long
                        festival held in February of each year, brings to life
                        12 popular landmarks across the city with a breathtaking
                        display of colours, lights and video installations. SLF
                        features a highly talented, diverse group of
                        international and local artists, experts in outdoor
                        special events.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Slider>
          </div>
        </section>
        <section className="pl-12 speak-directly py-12">
          <div className="grid grid-cols-12">
            <div className="col-span-full md:col-start-4 lg:col-start-6 md:col-span-9 lg:col-span-7">
              <div className="bg-white p-6 md:p-20 speak-box">
                <h1 className="text-3xl font-bold">
                  {language.speak_representatives[localeKey]}
                </h1>
                {/* <p className="text-black text-xl text-opacity-70 mt-6">
                Over the years, Sharjah has grown into a centre for arts and
                culture as well as a leading industrial hub. Sharjah Investment
                Opportunities and Development Authority (Shurooq) is committed
                to the future of Sharjah. We balance generating return on
                invest.
              </p> */}
                <Link href="/contact">
                  <a className="flex items-center mt-8 read-link">
                    {localeKey === "english" ? (
                      <span className="arrow-right" />
                    ) : (
                      <span className="arrow-left" />
                    )}
                    <span className="mx-2 font-bold">
                      {language.getin_touch[localeKey]}
                    </span>
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export async function getServerSideProps() {
  const options = {
    method: "GET",
    headers: {
      Authorization: "Bearer " + process.env.twitter_BEARER_TOKEN,
    },
  };
  const tweets = await fetch(
    `https://api.twitter.com/2/tweets/search/recent?query=from:narendramodi&max_results=10`,
    options
  ).then((r) => r.json());
  return {
    props: { tweets },
  };
}

export default WhySharjah;

WhySharjah.PageLayout = Main;
