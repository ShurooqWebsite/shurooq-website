import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import MainWithoutNav from "../layout/MainWithoutNav";
import TitleStart from "../public/imgs/title_start.png";
import Arrowleft from "../public/imgs/arrow_left.png";
import ArrowRight from "../public/imgs/arrow_right.png";
import Locker from "../public/imgs/locker.png";
import WhyShaIcon2 from "../public/imgs/why-sha-02.png";
import WhyShaIcon3 from "../public/imgs/why-sha-03.png";
import WhyShaIcon4 from "../public/imgs/why-sha-04.png";
import Marquee from "react-easy-marquee";
import DefaultFeatured from "../public/imgs/default-featured.jpg";
import awardIndex1 from "../public/imgs/award-index1.svg";
import awardIndex2 from "../public/imgs/award-index2.svg";
import awardIndex3 from "../public/imgs/award-index3.svg";
import award1 from "../public/imgs/awards/A__design.png";
import award2 from "../public/imgs/awards/arabian_property_awards.png";
import award3 from "../public/imgs/awards/arabian_travel_awards.png";
import award4 from "../public/imgs/awards/architect_awards.png";
import award5 from "../public/imgs/awards/architecture_masterprize.png";
import award6 from "../public/imgs/awards/Booking-Logo.png";
import award7 from "../public/imgs/awards/Cannes.png";
import award8 from "../public/imgs/awards/cityscape_awards.png";
import award9 from "../public/imgs/awards/commercial_interior_design.png";
import award10 from "../public/imgs/awards/conde_nast.png";
import award11 from "../public/imgs/awards/dezeen_logo.png";
import award12 from "../public/imgs/awards/download.png";
import award13 from "../public/imgs/awards/Emarat_Al_Youm_Logo_.png";
import award14 from "../public/imgs/awards/european_ceo_awards.png";
import award15 from "../public/imgs/awards/european_global_banking___finance_.png";
import award16 from "../public/imgs/awards/Forbes.png";
import award17 from "../public/imgs/awards/german_design_award.png";
import award18 from "../public/imgs/awards/global-infrastructure-partners-gip-vector-logo.png";
import award19 from "../public/imgs/awards/guinness-world-records-logo-vector.png";
import award20 from "../public/imgs/awards/haute_grandeur_global_award.png";
import award21 from "../public/imgs/awards/haute_grandeur.png";
import award22 from "../public/imgs/awards/hospitality.png";
import award23 from "../public/imgs/awards/identity_design_awards.png";
import award24 from "../public/imgs/awards/if_award.png";
import award25 from "../public/imgs/awards/innovative_architecture.png";
import award26 from "../public/imgs/awards/international_investor.png";
import award27 from "../public/imgs/awards/International-Business-Magazine-2.png";
import award28 from "../public/imgs/awards/international-finance-awards-logo.png";
import award29 from "../public/imgs/awards/leaf.png";
import award30 from "../public/imgs/awards/light_middle_east_awards.png";
import award31 from "../public/imgs/awards/luxury_lifestyle.png";
import award32 from "../public/imgs/awards/meed.png";
import award33 from "../public/imgs/awards/ministry_of_foreign_affairs.png";
import award34 from "../public/imgs/awards/mohamed_bin_rashid_awards_for_young_business_leaders.png";
import award35 from "../public/imgs/awards/real_estate_registration_directorate.png";
import award36 from "../public/imgs/awards/Sept-23-Featured.png";
import award37 from "../public/imgs/awards/shams.png";
import award38 from "../public/imgs/awards/sharjah_sports_desert_festival.png";
import award39 from "../public/imgs/awards/sharjah-government-communication-award.png";
import award40 from "../public/imgs/awards/sharjah-tourism-excellence-award-logo.png";
import award41 from "../public/imgs/awards/site_selection_magazine.png";
import award42 from "../public/imgs/awards/spanish_business_council.png";
import award43 from "../public/imgs/awards/TATWEEJ_.png";
import award44 from "../public/imgs/awards/the_burj_ceo.png";
import award45 from "../public/imgs/awards/The_Prix_Versailles.png";
import award46 from "../public/imgs/awards/top_investment_promotion_agencies.png";
import award47 from "../public/imgs/awards/travel_myth.png";
import award48 from "../public/imgs/awards/traveler_s_choice.png";
import award49 from "../public/imgs/awards/wan_awards.png";
import award50 from "../public/imgs/awards/world_culinary_awards.png";
import award51 from "../public/imgs/awards/world_luxury_hotel_awards.png";
import award52 from "../public/imgs/awards/world_travel_awards.png";
import newsImage1 from "../public/imgs/news-01.png";
import newsImage2 from "../public/imgs/news-02.png";
import newsImage3 from "../public/imgs/news-03.png";
import newsImage4 from "../public/imgs/news-04.png";
import newsImage5 from "../public/imgs/news-05.png";
import eventImage1 from "../public/imgs/eventImage01.png";
import eventImage2 from "../public/imgs/eventImage02.png";
import eventImage3 from "../public/imgs/eventImage03.png";
import eventImage4 from "../public/imgs/eventImage04.png";
import eventImage5 from "../public/imgs/eventImage05.png";
import AboutHeroIcon from "../public/imgs/about_hero_icon.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import carouselImage from "../public/imgs/news_sm.png";
import WhySharjah from "../public/imgs/sharjah-map-mobile-en.png";
import WhySharjahArabic from "../public/imgs/sharjah-map-mobile-ar.png";
import arrowLeft from "../public/imgs/new_branding/arrow-left.svg";
import arrowRight from "../public/imgs/new_branding/arrow-right.svg";
import { useEffect, useRef, useState } from "react";
import HeroItem from "../components/HeroItem";
import slider from "react-slick/lib/slider";
import SliderArrow from "../components/SliderArrow";
import ReactFullpage from "@fullpage/react-fullpage";
import DestinationCard from "../components/DestinationCard";
import Container from "../components/Container";
import AwardItem from "../components/AwardItem";
import NewsCard from "../components/NewsCard";
import InvestmentCard from "../components/InvestmentCard";
import Whysharjahpoints from "../components/Why-sharjah-points";
import Modal from "../components/Modal";
import language from "../components/JSON/locale.json";
import { useRouter } from "next/router";
import cx from "classnames";
import moment from "moment";
import NextSEO from "../components/Next-SEO";

// const culturalData = [
//   {
//     title: "House of Wisdom",
//     description:
//       "A Sharjah Investment and Development Authority (Shurooq) project, House of Wisdom reimagines libraries for the 21st reimagines libraries for...",
//     image: newsImage1,
//   },
//   {
//     title: "Shurooq’s Al Montazah Parks",
//     description:
//       "Sharjah Investment and Development Authority (Shurooq) has announced the reopening of Sharjah’s leading family...",
//     image: newsImage2,
//   },
//   {
//     title: "Al Noor Island",
//     description:
//       "To set foot within Al Noor Island is to be transported into a a new world that delights the senses and inspires the...",
//     image: newsImage3,
//   },
//   {
//     title: "Discover the Magic",
//     description:
//       "A Sharjah Investment and Development Authority (Shurooq) project, House of Wisdom reimagines libraries for the 21st reimagines libraries for...",
//     image: newsImage4,
//   },
//   {
//     title: "House of Wisdom",
//     description:
//       "A Sharjah Investment and Development Authority (Shurooq) project, House of Wisdom reimagines libraries for the 21st reimagines libraries for...",
//     image: newsImage5,
//   },
//   {
//     title: "Discover the Magic",
//     description:
//       "A Sharjah Investment and Development Authority (Shurooq) project, House of Wisdom reimagines libraries for the 21st reimagines libraries for...",
//     image: newsImage1,
//   },
// ];

// const newsEventdata = [
//   {
//     date: "",
//     name: "",
//     description: "",
//     image: eventImage1,
//   },
//   {
//     date: "March 7, 2021",
//     name: "Shurooq opens Kshisha and Shaghrafa parks in Al Rahmaniyah neighbourhood",
//     description:
//       "The Sharjah Investment Opportunities and Development Authority (Shurooq) has announced the opening of two new...",
//     image: eventImage2,
//   },
//   {
//     date: "March 7, 2021",
//     name: "Moon Retreat: Shurooq gears up to offer guests a glamorous introduction",
//     description:
//       "Sharjah Investment Opportunities and Development Authority (Shurooq) is gearing up to cross a brand new...",
//     image: eventImage3,
//   },
//   {
//     date: "March 7, 2021",
//     name: "Sharjah Economic Ramadan Majlis to address impact of stimulus packages on UAE’",
//     description:
//       "The sixth edition of the Sharjah Economic Ramadan Majlis will get underway on May 13 at 1pm virtual...",
//     image: eventImage4,
//   },
//   {
//     date: "March 7, 2021",
//     name: "Bodour Al Qasimi Oversees Progress of House of Wisdom",
//     description:
//       "Sheikha Bodour bint Sultan Al Qasimi, Head of Advisory Committee of Sharjah World Book Capital...",
//     image: eventImage5,
//   },
//   {
//     date: "March 7, 2021",
//     name: "Moon Retreat: Shurooq gears up to offer guests a glamorous introduction",
//     description:
//       "Sharjah Investment Opportunities and Development Authority (Shurooq) is gearing up to cross a brand new...",
//     image: eventImage3,
//   },
//   {
//     date: "March 7, 2021",
//     name: "Sharjah Economic Ramadan Majlis to address impact of stimulus packages on UAE’",
//     description:
//       "The sixth edition of the Sharjah Economic Ramadan Majlis will get underway on May 13 at 1pm virtual...",
//     image: eventImage4,
//   },
//   {
//     date: "March 7, 2021",
//     name: "Bodour Al Qasimi Oversees Progress of House of Wisdom",
//     description:
//       "Sheikha Bodour bint Sultan Al Qasimi, Head of Advisory Committee of Sharjah World Book Capital...",
//     image: eventImage5,
//   },
// ];

const PreLoadedImages = () => {
  // this only loads the images but will not show them
  return (
    <>
      <div className={`main-hero slider1 h-0 w-full`} />
      <div className={`main-hero slider2 h-0 w-full`} />
      <div className={`main-hero slider3 h-0 w-full`} />
      <div className={`main-hero slider4 h-0 w-full`} />
      <div className={`main-hero slider5 h-0 w-full`} />
    </>
  );
};

export default function Home(props) {
  const {
    destinations,
    investments,
    investorsLogo,
    awardsLogo,
    menus,
    sliders,
    newsEventData,
    logo,
  } = props;
  let [className, setClassName] = useState("sticky top-0 hide-nav-items pt-12");
  let [culturalData, setCulturalData] = useState([]);
  let [open, setOpen] = useState(false);
  let [awardsPopup, setAwardsPopup] = useState();
  const router = useRouter();
  const localeKey = router.locale === "en" ? "english" : "arabic";
  const [newsData, setNewsData] = useState(
    newsEventData.data.sort(
      (a, b) =>
        moment(b.attributes.publishedAt) - moment(a.attributes.publishedAt)
    )
  );
  const [tempNewsData] = useState(newsEventData.data);
  const [newsTag, setNewsTag] = useState(language.news_tags[localeKey]);
  let [activeSlide, setActiveSlide] = useState(0);
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  });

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
    const destination = destinations.data.sort(sortPortfolio());
    setCulturalData(destination);
  }, [destinations.data]);

  const handleScroll = (e) => {
    let mainHero = document.getElementById("main-hero");
    let navbar = document.getElementById("navbar");
    let menuToggler = document.getElementById("menu-toggler");

    let menuItems = document.getElementById("menu-items");
    let navbarMenuItemsRight = document.getElementById(
      "navbar-menu__items-right"
    );
    if (window.pageYOffset > mainHero?.clientHeight - navbar.clientHeight) {
      setClassName("fixed top-0 left-0 w-full z-50 !bg-white shadow-lg ");
      menuToggler.classList.add("menu_toggler");
      menuItems.classList.add("animation_fadeInRight");
      navbarMenuItemsRight.classList.add("move-to-right");
    } else if (window.pageYOffset > 50) {
      setClassName(
        "fixed top-0 left-0 w-full z-50 !bg-white shadow-lg hide-nav-items"
      );
      menuToggler.classList.remove("menu_toggler");
      menuItems.classList.remove("animation_fadeInRight");
      navbarMenuItemsRight.classList.remove("move-to-right");
    } else {
      setClassName("sticky top-0 hide-nav-items pt-12");
    }
  };
  let sliderRef = useRef(null);
  let sliderRef1 = useRef(null);
  let sliderHeroRef = useRef(null);
  let sliderRefHero1 = useRef(null);
  var timeoutHandle;

  const gotoNext = (slider) => {
    slider.current.slickNext();
  };
  const gotoPrev = (slider) => {
    slider.current.slickPrev();
  };

  const settingsHero = {
    fade: true,
    center: true,
    adaptiveHeight: true,
    dots: false,
    infinite: false,
    arrows: false,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    rtl: router.locale === "ar",
  };

  const settings = {
    dots: false,
    infinite: culturalData.length > 20,
    arrows: false,
    speed: 500,
    draggable: false,
    slidesToShow: 5,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 3,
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
  const newsSettings = {
    dots: false,
    arrows: false,
    speed: 500,
    draggable: false,
    infinite: newsData.length > 5,
    slidesToShow: 5,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 3,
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
  const settingsHero1 = {
    dots: false,
    infinite: true,
    arrows: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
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

  const gotoSlide = (slide) => {
    sliderHeroRef.current?.slickGoTo(slide);
    clearTimeout(timeoutHandle);
    timeoutHandle = 0;
  };

  useEffect(() => {
    timeoutHandle = setTimeout(() => {
      gotoSlide(activeSlide + 1 === 4 ? 0 : activeSlide + 1);
      setActiveSlide(activeSlide + 1 === 4 ? 0 : activeSlide + 1);
    }, 10000);
  }, [activeSlide]);

  const handleTagFilter = (ChosedTag) => {
    if (ChosedTag.title === newsTag[0].title) {
      setNewsData(tempNewsData);
    } else {
      const tempTag = tempNewsData.filter((item) => {
        const selectedTag = item.attributes.Category?.split(",").filter(
          (tagName) =>
            tagName.toLowerCase().trim() === ChosedTag.title.toLowerCase()
        );
        if (selectedTag?.length) {
          return item;
        }
      });
      setNewsData(tempTag);
    }
    newsTag.map((tag) => {
      if (tag.title === ChosedTag.title) {
        tag.active = true;
      } else {
        tag.active = false;
      }
    });
    setNewsTag([...newsTag]);
  };

  return (
    <>
      <NextSEO
        title="Shurooq - Sharjah Investment and Development Authority"
        desc="Shurooq is the driving force behind the transformation of Sharjah. Guided by our traditions and inspired by innovation, we are committed to enhancing Sharjah’s appeal as an investment, tourism, and business destination"
        image={DefaultFeatured}
      />
      <div className="bg-white">
        {/* <pre>{JSON.stringify({ props }, null, 2)}</pre> */}
        <PreLoadedImages />
        <section id="home-main">
          <div
            className={`h-screen w-full main-hero`}
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${process.env.baseURL}${sliders.data[activeSlide].attributes.Image.data.attributes.url})`,
            }}
            id="main-hero"
          >
            {/* <Image
              className={`h-screen w-full main-hero`}
              alt="slider"
              src={`${process.env.baseURL}${sliders.data[activeSlide].attributes.Image.data.attributes.url}`}
              layout="fill"
              objectFit="cover"
            /> */}
            <div className="hero-text h-full w-full absolute top-0 left-0">
              <div className="absolute w-full px-6 lg:px-24 pt-48 lg:pt-56">
                {/* <Slider ref={sliderHeroRef} {...settingsHero}> */}
                {sliders.data.map(
                  (slider, id) =>
                    id === activeSlide && (
                      <div
                        key={id}
                        className={cx(
                          "fade-in",
                          localeKey === "english" ? "" : "text-right"
                        )}
                        dir={router.locale === "ar" ? "rtl" : "ltr"}
                      >
                        <Link href={slider.attributes.link_url}>
                          <a>
                            <h4 className="text-white text-xl lg:text-theme-h5 mb-5 font-extrabold">
                              {slider.attributes.Heading}
                            </h4>
                          </a>
                        </Link>
                        <div className="text-white text-sm inline lg:text-theme-h7 mt-3">
                          <Link href={slider.attributes.link_url}>
                            <a>
                              {slider.attributes.Description?.replace(
                                /<(.|\n)*?>/g,
                                ""
                              )}
                            </a>
                          </Link>
                        </div>
                        <Link href={slider.attributes.link_url}>
                          <a>
                            <div className="flex items-center mt-3 md:mt-5 cursor-pointer">
                              <div className="hero-icon p-0">
                                <span className="arrow-right" />
                              </div>
                              <span className="text-white mb-[6px]">
                                {slider.attributes.link_text}
                              </span>
                            </div>
                          </a>
                        </Link>
                      </div>
                    )
                )}
                {/* </Slider> */}
              </div>
              <div className="absolute bottom-4 xl:bottom-20 left-6 sm:left-12 right-6 sm:right-12 xl:left-24 xl:right-24 slider-width">
                <div className="grid  gap-y-4 xl:gap-y-6 grid-cols-2 sm:grid-cols-4 md:grid-cols-4 xl:w-4/4">
                  <HeroItem
                    title={sliders.data[0].attributes.link_text}
                    active={activeSlide == 0}
                    onClick={(e) => {
                      gotoSlide(0);
                      setActiveSlide(0);
                    }}
                  />
                  <HeroItem
                    title={sliders.data[1].attributes.link_text}
                    active={activeSlide == 1}
                    onClick={(e) => {
                      gotoSlide(1);
                      setActiveSlide(1);
                    }}
                  />
                  <HeroItem
                    title={sliders.data[2].attributes.link_text}
                    active={activeSlide == 2}
                    onClick={(e) => {
                      gotoSlide(2);
                      setActiveSlide(2);
                    }}
                  />
                  <HeroItem
                    title={sliders.data[3].attributes.link_text}
                    active={activeSlide == 3}
                    onClick={(e) => {
                      gotoSlide(3);
                      setActiveSlide(3);
                    }}
                  />
                </div>
              </div>
            </div>

            <Navbar
              className={className}
              menus={menus}
              logo={logo.data.attributes}
            />
          </div>
          <a
            href="#portfolio-section"
            className="scroll-link scroll-link-slider"
          >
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
        <section
          className="px-6 pt-6 lg:px-8 lg:pt-8 gallery-section-02"
          id="portfolio-section"
        >
          <div className="flex flex-wrap items-center">
            <div
              className={cx(
                "mb-3 sm:w-2/3 ms:w-3/5",
                localeKey === "english" ? "mr-auto" : "ml-auto"
              )}
            >
              <h2 className="font-black home-title text-black text-opacity-90 text-2xl">
                {language.main_destinationslist_title[localeKey]}
              </h2>
              <p className="mt-4 text-light-black">
                {language.main_destinationslist_desc[localeKey]}
              </p>
            </div>
            <ul className="section-link mb-3">
              <li>
                <a href="#home-main">
                  {language.main_scroll_points[localeKey][0]}
                </a>
              </li>
              <li>
                <a className="active" href="#portfolio-section">
                  {language.main_scroll_points[localeKey][1]}
                </a>
              </li>
              <li>
                <a href="#sharjah-section">
                  {language.main_scroll_points[localeKey][2]}
                </a>
              </li>
              <li>
                <a href="#news-section">
                  {language.main_scroll_points[localeKey][3]}
                </a>
              </li>
            </ul>
          </div>
        </section>
        <div className="flex items-center p-6 lg:p-8 gallery-section-02">
          <Link href="/portfolio">
            <a className="flex text-center text-black items-center read-link">
              {localeKey === "english" ? (
                <span className="arrow-right" />
              ) : (
                <span className="arrow-left" />
              )}
              <span className="font-bold text-light-black">
                {language.main_destinationslist_arrow[localeKey]}
              </span>
            </a>
          </Link>
          <div
            className={cx(
              "flex items-center mt-2",
              localeKey === "english" ? "ml-auto" : "mr-auto"
            )}
          >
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
        <div className="gallery-section-02 cultural-owl">
          <a href="#sharjah-section" className="scroll-link">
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
          <div
            className={cx(
              "carousel px-6 md:px-0 overflow-x-auto gallery-section-02",
              localeKey === "english" ? "md:ml-32" : "md:mr-32"
            )}
          >
            <Slider ref={sliderRef} {...settings}>
              {culturalData.map((item, idx) => (
                <DestinationCard
                  key={`PortfolioCard${idx}`}
                  image={item.attributes.feature_image.data}
                  date={item.attributes.updatedAt}
                  name={item.attributes.name}
                  description={item.attributes.description}
                  slug={item.attributes.slug}
                  tagline={item.attributes.tagline}
                  language={language}
                  localeKey={localeKey}
                />
              ))}
            </Slider>
          </div>
        </div>
        <section
          className=" p-6 lg:p-8 why-sha-section why-sha-imgs why-sha-index-img"
          id="sharjah-section"
        >
          <div className="grid grid-cols-12 mt-7">
            <div className="col-span-full mt-8 md:mt-0 md:col-span-6 order-2 md:order-1 why-sha-info py-3">
              <h2 className="font-black text-black text-opacity-90 text-2xl home-title">
                {language.main_whysharjah_title[localeKey]}
              </h2>
              <p className="text-black text-opacity-60 mt-3">
                {language.why_sharjah_desc[localeKey]}
              </p>
              <Link href="/why-sharjah">
                <a className="flex text-center mt-7 text-black items-center relative read-link">
                  {localeKey === "english" ? (
                    <span className="arrow-right" />
                  ) : (
                    <span className="arrow-left" />
                  )}
                  <span className="font-bold text-light-black">
                    {language.main_whysharjah_whoarewe[localeKey]}
                  </span>
                </a>
              </Link>
              <Whysharjahpoints language={language} localeKey={localeKey} />
            </div>
            <div className="col-span-full md:col-span-6 order-1 md:order-2 relative">
              <ul className="section-link mb-3 section-link2">
                <li>
                  <a href="#home-main">
                    {language.main_scroll_points[localeKey][0]}
                  </a>
                </li>
                <li>
                  <a href="#portfolio-section">
                    {language.main_scroll_points[localeKey][1]}
                  </a>
                </li>
                <li>
                  <a className="active" href="#sharjah-section">
                    {language.main_scroll_points[localeKey][2]}
                  </a>
                </li>
                <li>
                  <a href="#news-section">
                    {language.main_scroll_points[localeKey][3]}
                  </a>
                </li>
              </ul>
              <div className="whysharjahimg-main">
                <Image
                  alt=""
                  src={localeKey === "english" ? WhySharjah : WhySharjahArabic}
                />
              </div>
            </div>
          </div>
        </section>
        <section id="news-section">
          <div className="flex text-center flex-wrap items-center px-6 py-2 sm:py-6 lg:p-8 bg-main-gray">
            <div
              className={cx(
                "mb-3",
                localeKey === "english" ? "mr-auto" : "ml-auto"
              )}
            >
              <h2 className="font-black text-black text-opacity-90 text-2xl home-title news-title">
                {language.news_title[localeKey]}
              </h2>

              <Link href="/news">
                <a className="flex text-center text-black items-center read-link">
                  {localeKey === "english" ? (
                    <span className="arrow-right" />
                  ) : (
                    <span className="arrow-left" />
                  )}
                  <span className="font-bold text-light-black">
                    {language.main_newslist_arrow[localeKey]}
                  </span>
                </a>
              </Link>
            </div>
            <ul className="section-link mb-3">
              <li>
                <a href="#home-main">
                  {language.main_scroll_points[localeKey][0]}
                </a>
              </li>
              <li>
                <a href="#portfolio-section">
                  {language.main_scroll_points[localeKey][1]}
                </a>
              </li>
              <li>
                <a href="#sharjah-section">
                  {language.main_scroll_points[localeKey][2]}
                </a>
              </li>
              <li>
                <a className="active" href="#news-section">
                  {language.main_scroll_points[localeKey][3]}
                </a>
              </li>
            </ul>
          </div>
        </section>
        <div className="flex items-center p-6 lg:p-8 gallery-section-02">
          <ul
            className={cx(
              "news-tag-wrap cursor-pointer",
              localeKey === "english" ? "md:mr-auto" : "md:ml-auto"
            )}
          >
            {newsTag.map((tag, idx) => (
              <li key={idx}>
                <span
                  className={tag.active && "active"}
                  onClick={() => handleTagFilter(tag)}
                >
                  {tag.title}
                </span>
              </li>
            ))}
            {/* <li>
            <span className="active">{language.news_tags[localeKey][0]}</span>
          </li>
          <li>
            <span>{language.news_tags[localeKey][1]}</span>
          </li>
          <li>
            <span>{language.news_tags[localeKey][2]}</span>
          </li>
          <li>
            <span>{language.news_tags[localeKey][3]}</span>
          </li> */}
          </ul>
          {newsData.length > 0 && (
            <div
              className={cx(
                "flex items-center mt-2",
                localeKey === "english" ? "ml-auto" : "mr-auto"
              )}
            >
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
          )}
        </div>
        <div className="bg-main-gray cultural-owl">
          <a href="#facilitating-secions" className="scroll-link">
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
          <div
            className={cx(
              "carousel px-6 md:px-0 overflow-x-auto",
              localeKey === "english" ? "md:ml-32" : "md:mr-32"
            )}
          >
            {newsData.length > 0 ? (
              <Slider ref={sliderRef1} {...newsSettings}>
                {newsData.map((item, idx) => (
                  <NewsCard
                    key={`newEvent${idx}`}
                    image={item.attributes.Featured_Image.data}
                    name={item.attributes.Heading}
                    description={item.attributes.Content}
                    id={item.attributes.slug}
                    language={language}
                    localeKey={localeKey}
                  />
                ))}
              </Slider>
            ) : (
              <div className="search_criteria">
                {language.no_items_found[localeKey]}
              </div>
            )}
          </div>
        </div>

        {/* <section id="facilitating-secions">
        <Container className="max-w-[1460px] mx-auto news-logo">
          <div className="grid grid-cols-12 gap-4 sm:gap-8 items-center py-8">
            {investorsLogo.data.map((investor, _idx) => (
              <div
                key={_idx}
                className="col-span-3 md:col-span-2 lg:col-span-1"
              >
                <Image
                  alt=""
                  src={`${process.env.baseURL}${investor.attributes.image.data.attributes.url}`}
                  layout="responsive"
                  height={"100px"}
                  width={"100px"}
                />
              </div>
            ))}
          </div>
        </Container>
      </section> */}

        <section>
          <Container className="bg-[#F4F4F4] p-100">
            <div className="grid grid-cols-12 items-center gap-6">
              <div className="xl:order-1 lg:mt-5 xl:mt-0 col-span-full xl:col-span-4">
                <h2 className="font-black text-black text-opacity-90 text-2xl home-title news-title">
                  {language.main_awards_title[localeKey]}
                </h2>
                <p className="text-[#919195] mt-4">
                  {language.main_awards_desc[localeKey]}
                </p>
                {/* <Link href="/about-us">
                <a className="flex text-center mt-8 font-trebuchet-ms text-black  items-center read-link">
                  <i className="read-more-img">
                    <Image alt="" src={TitleStart} />
                  </i>
                  <span className="ml-2 font-bold text-[#5F6062] ">
                    Learn More
                  </span>
                </a>
              </Link> */}
              </div>
              <div className="xl:order-2 col-span-full xl:col-span-8">
                {/* <div className="text-center text-lg font-bold mb-10 font-trebuchet-ms">
                {language.awards[localeKey]}
              </div> */}
                {/* <div className="grid grid-cols-3 gap-4 items-center mb-10">
                <div className="col-span-full md:col-span-1 mt-8">
                  <AwardItem image={awardIndex1} />
                </div>
                <div className="col-span-full md:col-span-1 mt-8">
                  <AwardItem image={awardIndex2} />
                </div>
                <div className="col-span-full md:col-span-1 mt-8">
                  <AwardItem image={awardIndex3} />
                </div>
              </div> */}
                {/* <Marquee
                duration={20000}
                background="#F4F4F4"
                height="300px"
                width="100%"
                axis="Y"
                align="center"
                pauseOnHover={true}
                className="block"
                reverse
              > */}
                {/* <marquee
                attribute_name="attribute_value"
                direction="up"
                id="marquee"
              > */}
                <div
                  className="awards grid grid-cols-8 gap-8"
                  // onMouseOver={() => {
                  //   document.getElementById("marquee").stop();
                  // }}
                  // onMouseLeave={() => {
                  //   document.getElementById("marquee").start();
                  // }}
                >
                  {awardsLogo.data &&
                    awardsLogo.data.map((award, _idx) => (
                      <div
                        className="col-span-2 award-img flex justify-center p-3"
                        key={_idx}
                        onClick={() => {
                          setAwardsPopup(award.attributes);
                          setOpen(true);
                        }}
                      >
                        <Image
                          alt=""
                          src={`${process.env.baseURL}${award.attributes.image.data.attributes.url}`}
                          height={"120px"}
                          width={"200px"}
                          className="object-contain max-h-[70px] awards-logo-img"
                        />
                        {/* {(award.attributes.name ||
                            award.attributes.year ||
                            award.attributes.awarded_by) && (
                            <div className="tooltip">
                              <span style={{ wordBreak: "break-word" }}>
                                {award.attributes.name && (
                                  <span>{award.attributes.name} </span>
                                )}
                                {award.attributes.year && (
                                  <span>, {award.attributes.year}</span>
                                )}
                              </span>
                              <br></br>
                              {award.attributes.awarded_by && (
                                <div>by : {award.attributes.awarded_by}</div>
                              )}
                            </div>
                          )} */}
                      </div>
                    ))}
                </div>
                {/* </marquee> */}
                {/* </Marquee> */}
              </div>
            </div>
          </Container>
        </section>
        <Modal awardsPopup={awardsPopup} open={open} setOpen={setOpen} />
      </div>
    </>
  );
}

export async function getServerSideProps(context) {
  const { locale } = context;
  const [
    destinations,
    investments,
    investorsLogo,
    awardsLogo,
    menus,
    sliders,
    newsEventData,
    logo,
  ] = await Promise.all([
    await fetch(
      `${process.env.baseURL}/api/destinations?locale=${locale}&populate=*`
    ).then((r) => r.json()),
    await fetch(
      `${process.env.baseURL}/api/investments?locale=${locale}&populate=*`
    ).then((r) => r.json()),
    await fetch(
      `${process.env.baseURL}/api/investors?locale=${locale}&populate=*`
    ).then((r) => r.json()),
    await fetch(
      `${process.env.baseURL}/api/awards?locale=${locale}&populate=*`
    ).then((r) => r.json()),
    await fetch(`${process.env.baseURL}/api/menus/nav-${locale}`).then((r) =>
      r.json()
    ),
    await fetch(
      `${process.env.baseURL}/api/home-sliders?locale=${locale}&populate=*`
    ).then((r) => r.json()),
    await fetch(
      `${process.env.baseURL}/api/news-updates?sort=createdAt:desc&locale=${locale}&populate=*`
    ).then((r) => r.json()),
    await fetch(
      `https://cms.shurooq.gov.ae/api/logo?locale=${locale}&populate=*`
    ).then((r) => r.json()),
  ]);

  return {
    props: {
      key: Math.random(),
      destinations,
      investments,
      investorsLogo,
      awardsLogo,
      menus,
      sliders,
      newsEventData,
      logo,
    },
  };
}

Home.PageLayout = MainWithoutNav;
