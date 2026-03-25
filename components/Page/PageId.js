import Image from "next/image";
import React, { useRef, useState } from "react";
import Modal from "../Modal";
import Star from "../../public/imgs/star.png";
import DefaultFeatured from "../../public/imgs/default-featured.jpg";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Link from "next/link";
import Lightbox from "react-image-lightbox";
import "react-image-lightbox/style.css";
import SliderArrow from "../SliderArrow";
import language from "../../components/JSON/locale.json";
import { useRouter } from "next/router";
import cx from "classnames";
import NextSEO from "../Next-SEO";

export default function PageId(props) {
  const { data } = props;
  let [open, setOpen] = useState(false);
  let [awardsPopup, setAwardsPopup] = useState();
  const router = useRouter();
  const localeKey = router.locale === "en" ? "english" : "arabic";
  let sliderRef = useRef(null);
  const gotoNext = (slider) => {
    slider.current.slickNext();
  };
  const gotoPrev = (slider) => {
    slider.current.slickPrev();
  };
  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const settings = {
    dots: false,
    infinite: data.gallery_images.data?.length > 20,
    arrows: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 3,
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
    autoplay: false,
    autoplaySpeed: 10000,
    dots: false,
    infinite: true,
    arrows: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const toggleModal = () => {
    var modal = document.getElementById("myModal");
    modal.style.display = "block";
  };

  if (typeof window !== "undefined") {
    window.onclick = function (event) {
      var modal = document.getElementById("myModal");
      if (event.target === modal) modal.style.display = "none";
    };
  }

  return (
    <>
      <NextSEO
        title={data.name}
        desc={data.description.substring(0, 180)}
        image={
          data.logo.data
            ? `${process.env.baseURL}${data.logo.data.attributes.url}`
            : data.slider_images.data
            ? `${process.env.baseURL}${data.slider_images.data[0].attributes.url}`
            : DefaultFeatured
        }
      />
      <section className="data-slider bg-lightgray">
        {/* <Slider ref={sliderRef} {...settings1}> */}
        {data.slider_images.data &&
          data.slider_images.data.map((sliderImg, idx) => (
            <div className="gallery2-img" key={idx}>
              <Image
                alt=""
                src={`${process.env.baseURL}${sliderImg.attributes.url}`}
                height={sliderImg.attributes.height}
                width={sliderImg.attributes.width}
                layout="responsive"
              />
            </div>
          ))}
        {/* </Slider> */}
      </section>
      <section className="p-100 bg-lightgray pt-20">
        <section className="grid grid-cols-3 gap-4 items-center">
          <div className="col-span-full lg:col-span-2 waterfrontInfo">
            <h2 className="text-3xl font-black">{data.name}</h2>
            <div className="flex mt-2 cultural-card">
              <span className="text-black text-opacity-80 text-xs">
                <p>{data.tagline}</p>
              </span>
            </div>
            <div className="grid grid-cols-4 items-center">
              <div className="col-span-full sm:col-span-2 md:col-span-full lg:col-span-full">
                <p className="mt-6">
                  <div
                    className="description"
                    dangerouslySetInnerHTML={{ __html: data.description }}
                  ></div>
                </p>
              </div>
              {data.logo.data && (
                <div className="block mt-6 sm:mt-0 col-span-full sm:col-span-2 lg:hidden md:col-span-4 relative waterfrontImg1">
                  <Image
                    alt=""
                    src={`${process.env.baseURL}${data.logo.data.attributes.url}`}
                    layout={"fill"}
                    objectFit={"contain"}
                  />
                </div>
              )}
            </div>
            {data.contact_info && (
              <div className="flex text-4xl mt-12 social-links">
                {data.contact_info.website && (
                  <a
                    href={`${data.contact_info.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="webiste"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="40"
                      height="47"
                      viewBox="0 0 512 512"
                    >
                      <path
                        d="M512 256C512 397.4 397.4 512 256 512C114.6 512 0 397.4 0 256C0 114.6 114.6 0 256 0C397.4 0 512 114.6 512 256zM51.68 295.1L83.41 301.5C91.27 303.1 99.41 300.6 105.1 294.9L120.5 279.5C132 267.1 151.6 271.1 158.9 285.8L168.2 304.3C172.1 313.9 182.8 319.1 193.5 319.1C208.7 319.1 219.6 305.4 215.2 290.8L209.3 270.9C204.6 255.5 216.2 240 232.3 240H234.6C247.1 240 260.5 233.3 267.9 222.2L278.6 206.1C284.2 197.7 283.9 186.6 277.8 178.4L261.7 156.9C251.4 143.2 258.4 123.4 275.1 119.2L292.1 114.1C299.6 113.1 305.7 107.8 308.6 100.6L324.9 59.69C303.4 52.12 280.2 48 255.1 48C141.1 48 47.1 141.1 47.1 256C47.1 269.4 49.26 282.5 51.68 295.1L51.68 295.1zM450.4 300.4L434.6 304.9C427.9 306.7 420.8 304 417.1 298.2L415.1 295.1C409.1 285.7 398.7 279.1 387.5 279.1C376.4 279.1 365.1 285.7 359.9 295.1L353.8 304.6C352.4 306.8 350.5 308.7 348.2 309.1L311.1 330.1C293.9 340.2 286.5 362.5 294.1 381.4L300.5 393.8C309.1 413 331.2 422.3 350.1 414.9L353.5 413.1C363.6 410.2 374.8 411.8 383.5 418.1L385 419.2C422.2 389.7 449.1 347.8 459.4 299.7C456.4 299.4 453.4 299.6 450.4 300.4H450.4zM156.1 367.5L188.1 375.5C196.7 377.7 205.4 372.5 207.5 363.9C209.7 355.3 204.5 346.6 195.9 344.5L163.9 336.5C155.3 334.3 146.6 339.5 144.5 348.1C142.3 356.7 147.5 365.4 156.1 367.5V367.5zM236.5 328.1C234.3 336.7 239.5 345.4 248.1 347.5C256.7 349.7 265.4 344.5 267.5 335.9L275.5 303.9C277.7 295.3 272.5 286.6 263.9 284.5C255.3 282.3 246.6 287.5 244.5 296.1L236.5 328.1zM321.7 120.8L305.7 152.8C301.7 160.7 304.9 170.4 312.8 174.3C320.7 178.3 330.4 175.1 334.3 167.2L350.3 135.2C354.3 127.3 351.1 117.6 343.2 113.7C335.3 109.7 325.6 112.9 321.7 120.8V120.8z"
                        fill="#0066FF"
                      />
                    </svg>
                    <defs>
                      <clipPath id="clip0_0_7469">
                        <rect
                          width="46.905"
                          height="46.905"
                          fill="white"
                          transform="translate(0.608887)"
                        />
                      </clipPath>
                    </defs>
                  </a>
                )}
                {data.contact_info.email && (
                  <a
                    href={`mailto:${data.contact_info.email}`}
                    className="email"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="48"
                      height="47"
                      fill="none"
                      viewBox="0 0 16 16"
                    >
                      <path
                        d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V5.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 5.383v5.722Z"
                        fill="#7FAE34"
                      />
                    </svg>
                    <defs>
                      <clipPath id="clip0_0_7463">
                        <rect
                          width="46.905"
                          height="46.905"
                          fill="white"
                          transform="translate(0.608887)"
                        />
                      </clipPath>
                    </defs>
                  </a>
                )}
                {data.contact_info.phone && (
                  <a href={`tel:${data.contact_info.phone}`} className="phone">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="44"
                      height="43"
                      fill="none"
                      viewBox="0 0 16 16"
                    >
                      <path
                        d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.568 17.568 0 0 0 4.168 6.608 17.569 17.569 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.678.678 0 0 0-.58-.122l-2.19.547a1.745 1.745 0 0 1-1.657-.459L5.482 8.062a1.745 1.745 0 0 1-.46-1.657l.548-2.19a.678.678 0 0 0-.122-.58L3.654 1.328zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z"
                        fill="#7FAE34"
                      />
                    </svg>
                    <defs>
                      <clipPath id="clip0_0_7464">
                        <rect
                          width="46.905"
                          height="46.905"
                          fill="white"
                          transform="translate(0.608887)"
                        />
                      </clipPath>
                    </defs>
                  </a>
                )}
                {data.contact_info.map_link && (
                  <a
                    href={data.contact_info.map_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="map"
                  >
                    <svg
                      width="48"
                      height="47"
                      viewBox="0 0 48 47"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clipPath="url(#clip0_0_7462)">
                        <path
                          d="M36.499 33.9357L24.0614 46.3734L11.6237 33.9357C9.16383 31.4758 7.48862 28.3417 6.80995 24.9297C6.13128 21.5177 6.47962 17.9811 7.81092 14.767C9.14223 11.553 11.3967 8.80594 14.2893 6.8732C17.1818 4.94047 20.5825 3.90887 24.0614 3.90887C27.5402 3.90887 30.9409 4.94047 33.8335 6.8732C36.726 8.80594 38.9805 11.553 40.3118 14.767C41.6431 17.9811 41.9914 21.5177 41.3128 24.9297C40.6341 28.3417 38.9589 31.4758 36.499 33.9357V33.9357ZM24.0614 29.3156C26.1347 29.3156 28.1231 28.492 29.5892 27.0259C31.0552 25.5598 31.8789 23.5714 31.8789 21.4981C31.8789 19.4248 31.0552 17.4364 29.5892 15.9703C28.1231 14.5042 26.1347 13.6806 24.0614 13.6806C21.988 13.6806 19.9996 14.5042 18.5336 15.9703C17.0675 17.4364 16.2439 19.4248 16.2439 21.4981C16.2439 23.5714 17.0675 25.5598 18.5336 27.0259C19.9996 28.492 21.988 29.3156 24.0614 29.3156V29.3156ZM24.0614 25.4068C23.0247 25.4068 22.0305 24.995 21.2975 24.262C20.5644 23.529 20.1526 22.5348 20.1526 21.4981C20.1526 20.4614 20.5644 19.4672 21.2975 18.7342C22.0305 18.0012 23.0247 17.5893 24.0614 17.5893C25.098 17.5893 26.0922 18.0012 26.8253 18.7342C27.5583 19.4672 27.9701 20.4614 27.9701 21.4981C27.9701 22.5348 27.5583 23.529 26.8253 24.262C26.0922 24.995 25.098 25.4068 24.0614 25.4068Z"
                          fill="#07A387"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_0_7462">
                          <rect
                            width="46.905"
                            height="46.905"
                            fill="white"
                            transform="translate(0.608887)"
                          />
                        </clipPath>
                      </defs>
                    </svg>
                  </a>
                )}
                {data.contact_info.address && (
                  <>
                    <a href="#" className="address" onClick={toggleModal}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="48"
                        height="47"
                        viewBox="0 0 512 512"
                      >
                        <path
                          d="M384 0H96C60.65 0 32 28.65 32 64v384c0 35.35 28.65 64 64 64h288c35.35 0 64-28.65 64-64V64C448 28.65 419.3 0 384 0zM240 128c35.35 0 64 28.65 64 64s-28.65 64-64 64c-35.34 0-64-28.65-64-64S204.7 128 240 128zM336 384h-192C135.2 384 128 376.8 128 368C128 323.8 163.8 288 208 288h64c44.18 0 80 35.82 80 80C352 376.8 344.8 384 336 384zM496 64H480v96h16C504.8 160 512 152.8 512 144v-64C512 71.16 504.8 64 496 64zM496 192H480v96h16C504.8 288 512 280.8 512 272v-64C512 199.2 504.8 192 496 192zM496 320H480v96h16c8.836 0 16-7.164 16-16v-64C512 327.2 504.8 320 496 320z"
                          fill="#F80505"
                        />
                      </svg>
                    </a>
                    <div id="myModal" className="modal">
                      <div
                        className="modal-content"
                        style={{ marginTop: "200px", textAlign: "center" }}
                      >
                        {data.contact_info.address}
                      </div>
                    </div>
                  </>
                )}
                {data.contact_info.whatsapp && (
                  <a
                    href={`whatsapp://send?phone=${data.contact_info.whatsapp}`}
                    className="whatsapp"
                  >
                    <svg
                      width="47"
                      height="47"
                      viewBox="0 0 47 47"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3.91657 42.9962L6.55888 33.2869C4.8178 30.3023 3.90307 26.9078 3.90875 23.4525C3.90875 12.6585 12.6585 3.90875 23.4525 3.90875C34.2465 3.90875 42.9962 12.6585 42.9962 23.4525C42.9962 34.2465 34.2465 42.9962 23.4525 42.9962C19.9987 43.0018 16.6056 42.0878 13.622 40.3481L3.91657 42.9962ZM16.3992 14.2826C16.1468 14.2982 15.9002 14.3647 15.6741 14.478C15.4621 14.5981 15.2685 14.7482 15.0995 14.9236C14.865 15.1445 14.7321 15.336 14.5894 15.5216C13.8671 16.4617 13.4786 17.6156 13.4852 18.8011C13.4891 19.7587 13.7393 20.691 14.1301 21.5626C14.9295 23.3255 16.2448 25.1919 17.9822 26.9215C18.4004 27.3378 18.8089 27.756 19.2486 28.145C21.4051 30.0436 23.9748 31.4127 26.7534 32.1436L27.8655 32.3136C28.227 32.3332 28.5886 32.3058 28.9521 32.2882C29.5213 32.2588 30.0771 32.1047 30.5801 31.8368C30.9045 31.6648 31.057 31.5788 31.3286 31.4068C31.3286 31.4068 31.4127 31.3521 31.5729 31.2309C31.8368 31.0355 31.999 30.8967 32.2179 30.668C32.3801 30.5 32.5208 30.3026 32.6283 30.0778C32.7807 29.7593 32.9332 29.1515 32.9957 28.6453C33.0426 28.2583 33.0289 28.0472 33.0231 27.9163C33.0152 27.7072 32.8413 27.4902 32.6517 27.3984L31.5143 26.8883C31.5143 26.8883 29.814 26.1476 28.7762 25.6746C28.6668 25.6269 28.5495 25.5998 28.4303 25.5945C28.2966 25.5808 28.1615 25.5958 28.034 25.6386C27.9066 25.6814 27.7898 25.751 27.6915 25.8427V25.8388C27.6818 25.8388 27.5508 25.9502 26.1378 27.6622C26.0567 27.7712 25.945 27.8536 25.8169 27.8988C25.6888 27.9441 25.5502 27.9501 25.4186 27.9163C25.2913 27.8822 25.1665 27.8391 25.0453 27.7873C24.803 27.6857 24.7189 27.6466 24.5528 27.5743L24.543 27.5704C23.425 27.0822 22.3898 26.4228 21.4747 25.616C21.2284 25.401 20.9998 25.1665 20.7652 24.9398C19.9963 24.2034 19.3263 23.3704 18.7718 22.4616L18.6565 22.276C18.5736 22.1512 18.5067 22.0166 18.4571 21.8753C18.3828 21.588 18.5763 21.3574 18.5763 21.3574C18.5763 21.3574 19.0512 20.8375 19.2721 20.5561C19.456 20.3222 19.6275 20.0789 19.7861 19.8271C20.0167 19.4558 20.089 19.0747 19.9678 18.7796C19.4206 17.4428 18.8539 16.1119 18.2714 14.7907C18.1561 14.5288 17.8141 14.3412 17.5034 14.3041C17.3978 14.2923 17.2923 14.2806 17.1868 14.2728C16.9243 14.2598 16.6613 14.2624 16.3992 14.2806V14.2826Z"
                        fill="#7FAE34"
                      />
                    </svg>
                  </a>
                )}
                {data.contact_info.facebook && (
                  <a
                    href={data.contact_info.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="facebook"
                  >
                    <svg
                      width="47"
                      height="47"
                      viewBox="0 0 47 47"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clipPath="url(#clip0_0_7461)">
                        <path
                          d="M23.5248 3.90875C12.7308 3.90875 3.98102 12.6585 3.98102 23.4525C3.98102 33.2068 11.1282 41.292 20.472 42.7598V29.1006H15.5079V23.4525H20.472V19.147C20.472 14.2493 23.388 11.5445 27.8537 11.5445C29.9918 11.5445 32.2276 11.9256 32.2276 11.9256V16.7334H29.7651C27.3358 16.7334 26.5795 18.2402 26.5795 19.7861V23.4525H31.9989L31.1331 29.1006H26.5795V42.7598C35.9214 41.294 43.0685 33.2048 43.0685 23.4525C43.0685 12.6585 34.3188 3.90875 23.5248 3.90875Z"
                          fill="#4267B2"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_0_7461">
                          <rect
                            width="46.905"
                            height="46.905"
                            fill="white"
                            transform="translate(0.0722656)"
                          />
                        </clipPath>
                      </defs>
                    </svg>
                  </a>
                )}
                {data.contact_info.instagram && (
                  <a
                    href={data.contact_info.instagram}
                    className="instagram"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg
                      width="48"
                      height="47"
                      viewBox="0 0 48 47"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clipPath="url(#clip0_0_7460)">
                        <path
                          d="M23.9886 3.90875C29.2987 3.90875 29.9612 3.9283 32.0446 4.02601C34.126 4.12373 35.5429 4.45011 36.7898 4.9348C38.0797 5.43121 39.1663 6.10351 40.2529 7.18819C41.2467 8.16518 42.0157 9.34697 42.5063 10.6513C42.9891 11.8963 43.3174 13.3152 43.4151 15.3966C43.507 17.4799 43.5324 18.1425 43.5324 23.4525C43.5324 28.7625 43.5128 29.4251 43.4151 31.5084C43.3174 33.5898 42.9891 35.0068 42.5063 36.2536C42.0171 37.5587 41.2479 38.7408 40.2529 39.7168C39.2757 40.7103 38.094 41.4792 36.7898 41.9702C35.5448 42.4529 34.126 42.7813 32.0446 42.879C29.9612 42.9708 29.2987 42.9962 23.9886 42.9962C18.6786 42.9962 18.0161 42.9767 15.9327 42.879C13.8513 42.7813 12.4344 42.4529 11.1875 41.9702C9.88259 41.4806 8.70059 40.7115 7.72433 39.7168C6.73034 38.74 5.96135 37.5581 5.47093 36.2536C4.98625 35.0087 4.65987 33.5898 4.56215 31.5084C4.47029 29.4251 4.44489 28.7625 4.44489 23.4525C4.44489 18.1425 4.46443 17.4799 4.56215 15.3966C4.65987 13.3132 4.98625 11.8982 5.47093 10.6513C5.95999 9.34617 6.72917 8.16405 7.72433 7.18819C8.70087 6.19387 9.88279 5.42482 11.1875 4.9348C12.4344 4.45011 13.8493 4.12373 15.9327 4.02601C18.0161 3.93416 18.6786 3.90875 23.9886 3.90875ZM23.9886 13.6806C21.397 13.6806 18.9115 14.7102 17.0789 16.5427C15.2463 18.3753 14.2168 20.8608 14.2168 23.4525C14.2168 26.0442 15.2463 28.5297 17.0789 30.3623C18.9115 32.1948 21.397 33.2244 23.9886 33.2244C26.5803 33.2244 29.0658 32.1948 30.8984 30.3623C32.731 28.5297 33.7605 26.0442 33.7605 23.4525C33.7605 20.8608 32.731 18.3753 30.8984 16.5427C29.0658 14.7102 26.5803 13.6806 23.9886 13.6806V13.6806ZM36.6921 13.192C36.6921 12.5441 36.4347 11.9227 35.9765 11.4646C35.5184 11.0064 34.897 10.7491 34.2491 10.7491C33.6012 10.7491 32.9798 11.0064 32.5217 11.4646C32.0635 11.9227 31.8061 12.5441 31.8061 13.192C31.8061 13.8399 32.0635 14.4613 32.5217 14.9195C32.9798 15.3776 33.6012 15.635 34.2491 15.635C34.897 15.635 35.5184 15.3776 35.9765 14.9195C36.4347 14.4613 36.6921 13.8399 36.6921 13.192ZM23.9886 17.5894C25.5436 17.5894 27.0349 18.2071 28.1345 19.3066C29.234 20.4062 29.8518 21.8975 29.8518 23.4525C29.8518 25.0075 29.234 26.4988 28.1345 27.5984C27.0349 28.6979 25.5436 29.3156 23.9886 29.3156C22.4336 29.3156 20.9423 28.6979 19.8428 27.5984C18.7432 26.4988 18.1255 25.0075 18.1255 23.4525C18.1255 21.8975 18.7432 20.4062 19.8428 19.3066C20.9423 18.2071 22.4336 17.5894 23.9886 17.5894V17.5894Z"
                          fill="#E95950"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_0_7460">
                          <rect
                            width="46.905"
                            height="46.905"
                            fill="white"
                            transform="translate(0.536133)"
                          />
                        </clipPath>
                      </defs>
                    </svg>
                  </a>
                )}
                {data.contact_info.twitter && (
                  <a
                    href={`${data.contact_info.twitter}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="twitter"
                    style={{ marginTop: "-4px" }}
                  >
                    <i className="fab fa-x-twitter"></i>
                    <defs>
                      <clipPath id="clip0_0_7468">
                        <rect
                          width="46.905"
                          height="46.905"
                          fill="white"
                          transform="translate(0.608887)"
                        />
                      </clipPath>
                    </defs>
                  </a>
                )}
                {data.contact_info.youtube && (
                  <a
                    href={`${data.contact_info.youtube}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="youtube"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="48"
                      height="47"
                      fill="none"
                      viewBox="0 0 16 16"
                    >
                      <path
                        d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.007 2.007 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.007 2.007 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31.4 31.4 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.007 2.007 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A99.788 99.788 0 0 1 7.858 2h.193zM6.4 5.209v4.818l4.157-2.408L6.4 5.209z"
                        fill="#FF0000"
                      />
                    </svg>
                    <defs>
                      <clipPath id="clip0_0_7469">
                        <rect
                          width="46.905"
                          height="46.905"
                          fill="white"
                          transform="translate(0.608887)"
                        />
                      </clipPath>
                    </defs>
                  </a>
                )}
                {data.contact_info.snapchat && (
                  <a
                    href={`${data.contact_info.snapchat}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="snapChat"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="48"
                      height="47"
                      fill="none"
                      viewBox="0 0 16 16"
                    >
                      <path
                        d="M15.943 11.526c-.111-.303-.323-.465-.564-.599a1.416 1.416 0 0 0-.123-.064l-.219-.111c-.752-.399-1.339-.902-1.746-1.498a3.387 3.387 0 0 1-.3-.531c-.034-.1-.032-.156-.008-.207a.338.338 0 0 1 .097-.1c.129-.086.262-.173.352-.231.162-.104.289-.187.371-.245.309-.216.525-.446.66-.702a1.397 1.397 0 0 0 .069-1.16c-.205-.538-.713-.872-1.329-.872a1.829 1.829 0 0 0-.487.065c.006-.368-.002-.757-.035-1.139-.116-1.344-.587-2.048-1.077-2.61a4.294 4.294 0 0 0-1.095-.881C9.764.216 8.92 0 7.999 0c-.92 0-1.76.216-2.505.641-.412.232-.782.53-1.097.883-.49.562-.96 1.267-1.077 2.61-.033.382-.04.772-.036 1.138a1.83 1.83 0 0 0-.487-.065c-.615 0-1.124.335-1.328.873a1.398 1.398 0 0 0 .067 1.161c.136.256.352.486.66.701.082.058.21.14.371.246l.339.221a.38.38 0 0 1 .109.11c.026.053.027.11-.012.217a3.363 3.363 0 0 1-.295.52c-.398.583-.968 1.077-1.696 1.472-.385.204-.786.34-.955.8-.128.348-.044.743.28 1.075.119.125.257.23.409.31a4.43 4.43 0 0 0 1 .4.66.66 0 0 1 .202.09c.118.104.102.26.259.488.079.118.18.22.296.3.33.229.701.243 1.095.258.355.014.758.03 1.217.18.19.064.389.186.618.328.55.338 1.305.802 2.566.802 1.262 0 2.02-.466 2.576-.806.227-.14.424-.26.609-.321.46-.152.863-.168 1.218-.181.393-.015.764-.03 1.095-.258a1.14 1.14 0 0 0 .336-.368c.114-.192.11-.327.217-.42a.625.625 0 0 1 .19-.087 4.446 4.446 0 0 0 1.014-.404c.16-.087.306-.2.429-.336l.004-.005c.304-.325.38-.709.256-1.047Zm-1.121.602c-.684.378-1.139.337-1.493.565-.3.193-.122.61-.34.76-.269.186-1.061-.012-2.085.326-.845.279-1.384 1.082-2.903 1.082-1.519 0-2.045-.801-2.904-1.084-1.022-.338-1.816-.14-2.084-.325-.218-.15-.041-.568-.341-.761-.354-.228-.809-.187-1.492-.563-.436-.24-.189-.39-.044-.46 2.478-1.199 2.873-3.05 2.89-3.188.022-.166.045-.297-.138-.466-.177-.164-.962-.65-1.18-.802-.36-.252-.52-.503-.402-.812.082-.214.281-.295.49-.295a.93.93 0 0 1 .197.022c.396.086.78.285 1.002.338.027.007.054.01.082.011.118 0 .16-.06.152-.195-.026-.433-.087-1.277-.019-2.066.094-1.084.444-1.622.859-2.097.2-.229 1.137-1.22 2.93-1.22 1.792 0 2.732.987 2.931 1.215.416.475.766 1.013.859 2.098.068.788.009 1.632-.019 2.065-.01.142.034.195.152.195a.35.35 0 0 0 .082-.01c.222-.054.607-.253 1.002-.338a.912.912 0 0 1 .197-.023c.21 0 .409.082.49.295.117.309-.04.56-.401.812-.218.152-1.003.638-1.18.802-.184.169-.16.3-.139.466.018.14.413 1.991 2.89 3.189.147.073.394.222-.041.464Z"
                        fill="#2b3e52"
                      />
                    </svg>
                    <defs>
                      <clipPath id="clip0_0_7467">
                        <rect
                          width="46.905"
                          height="46.905"
                          fill="white"
                          transform="translate(0.608887)"
                        />
                      </clipPath>
                    </defs>
                  </a>
                )}
                {data.contact_info.pinterest && (
                  <a
                    href={`${data.contact_info.pinterest}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pinInterest"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="48"
                      height="47"
                      fill="none"
                      viewBox="0 0 16 16"
                    >
                      <path
                        d="M8 0a8 8 0 0 0-2.915 15.452c-.07-.633-.134-1.606.027-2.297.146-.625.938-3.977.938-3.977s-.239-.479-.239-1.187c0-1.113.645-1.943 1.448-1.943.682 0 1.012.512 1.012 1.127 0 .686-.437 1.712-.663 2.663-.188.796.4 1.446 1.185 1.446 1.422 0 2.515-1.5 2.515-3.664 0-1.915-1.377-3.254-3.342-3.254-2.276 0-3.612 1.707-3.612 3.471 0 .688.265 1.425.595 1.826a.24.24 0 0 1 .056.23c-.061.252-.196.796-.222.907-.035.146-.116.177-.268.107-1-.465-1.624-1.926-1.624-3.1 0-2.523 1.834-4.84 5.286-4.84 2.775 0 4.932 1.977 4.932 4.62 0 2.757-1.739 4.976-4.151 4.976-.811 0-1.573-.421-1.834-.919l-.498 1.902c-.181.695-.669 1.566-.995 2.097A8 8 0 1 0 8 0z"
                        fill="#c8232c"
                      />
                    </svg>
                    <defs>
                      <clipPath id="clip0_0_7466">
                        <rect
                          width="46.905"
                          height="46.905"
                          fill="white"
                          transform="translate(0.608887)"
                        />
                      </clipPath>
                    </defs>
                  </a>
                )}
                {data.contact_info.linkedin && (
                  <a
                    href={`${data.contact_info.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="linkedin"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="45"
                      height="44"
                      fill="none"
                      viewBox="0 0 16 16"
                    >
                      <path
                        d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"
                        fill="#0e76a8"
                      />
                    </svg>
                    <defs>
                      <clipPath id="clip0_0_7465">
                        <rect
                          width="46.905"
                          height="46.905"
                          fill="white"
                          transform="translate(0.608887)"
                        />
                      </clipPath>
                    </defs>
                  </a>
                )}
                {data.contact_info.weibo && (
                  <a
                    href={`${data.contact_info.weibo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="linkedin"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="48"
                      height="47"
                      viewBox="0 0 512 512"
                    >
                      <path
                        d="M407 177.6c7.6-24-13.4-46.8-37.4-41.7-22 4.8-28.8-28.1-7.1-32.8 50.1-10.9 92.3 37.1 76.5 84.8-6.8 21.2-38.8 10.8-32-10.3zM214.8 446.7C108.5 446.7 0 395.3 0 310.4c0-44.3 28-95.4 76.3-143.7C176 67 279.5 65.8 249.9 161c-4 13.1 12.3 5.7 12.3 6 79.5-33.6 140.5-16.8 114 51.4-3.7 9.4 1.1 10.9 8.3 13.1 135.7 42.3 34.8 215.2-169.7 215.2zm143.7-146.3c-5.4-55.7-78.5-94-163.4-85.7-84.8 8.6-148.8 60.3-143.4 116s78.5 94 163.4 85.7c84.8-8.6 148.8-60.3 143.4-116zM347.9 35.1c-25.9 5.6-16.8 43.7 8.3 38.3 72.3-15.2 134.8 52.8 111.7 124-7.4 24.2 29.1 37 37.4 12 31.9-99.8-55.1-195.9-157.4-174.3zm-78.5 311c-17.1 38.8-66.8 60-109.1 46.3-40.8-13.1-58-53.4-40.3-89.7 17.7-35.4 63.1-55.4 103.4-45.1 42 10.8 63.1 50.2 46 88.5zm-86.3-30c-12.9-5.4-30 .3-38 12.9-8.3 12.9-4.3 28 8.6 34 13.1 6 30.8.3 39.1-12.9 8-13.1 3.7-28.3-9.7-34zm32.6-13.4c-5.1-1.7-11.4.6-14.3 5.4-2.9 5.1-1.4 10.6 3.7 12.9 5.1 2 11.7-.3 14.6-5.4 2.8-5.2 1.1-10.9-4-12.9z"
                        fill="#DF2029"
                      />
                    </svg>
                    <defs>
                      <clipPath id="clip0_0_7465">
                        <rect
                          width="46.905"
                          height="46.905"
                          fill="white"
                          transform="translate(0.608887)"
                        />
                      </clipPath>
                    </defs>
                  </a>
                )}
              </div>
            )}
          </div>
          {data.logo.data && (
            <div className="hidden lg:block lg:col-span-1 relative waterfrontImg">
              <Image
                alt=""
                src={`${process.env.baseURL}${data.logo.data.attributes.url}`}
                layout={"fill"}
                objectFit={"contain"}
              />
            </div>
          )}
        </section>
      </section>
      {data.highlight?.length > 0 && (
        <section className="p-100 bg-lightgray waterfront-bg">
          <section className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {data.highlight.map((highLight, idx) => (
              <div className="col-span-1" key={idx}>
                {highLight.heading && (
                  <>
                    <div className="waterfront-box p-4 text-white h-full">
                      {highLight.icon.data && (
                        <Image
                          alt=""
                          src={`${process.env.baseURL}${highLight.icon.data.attributes.url}`}
                          height={"100"}
                          width={"100"}
                          className="object-cover max-h-[70px] features-icon"
                        />
                      )}
                     <h3 className="font-black text-md mt-2">
                      {highLight.heading}
                    </h3>
                      <p>{highLight.description}</p>
                    </div>
                   
                  </>
                )}
              </div>
            ))}
          </section>
        </section>
      )}
      <section className="p-6 xl:p-8 lg:pr-0 bg-lightgray">
        <section className="grid gap-4 grid-cols-12 items-center">
          {data.features?.length > 0 && (
            <div className="col-span-full lg:col-span-12 xl:col-span-12">
              <h4 className="text-2xl font-bold sub-text-title">
                {data.features[0].Heading}
              </h4>
              <div className="components-div-wrap">
                <div className="components-subdiv-wrap">
                  <ul className="components-ul-wrap">
                    {data.features[0].point.map((highLight, idx) => (
                      <li className="mt-2 flex items-start" key={idx}>
                        <a>
                          <span
                            className={cx(
                              localeKey === "english" ? "ml-4" : "mr-4"
                            )}
                          >
                            {highLight.point}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* <div className="features-img">
                  {data.features?.length > 0 && data.features[0].Image.data && (
                    <Image className="object-cover"
                      alt=""
                      src={`${process.env.baseURL}${data.features[0].Image.data.attributes.url}`}
                      layout={"cover"}
                    />
                  )}
                </div> */}
              </div>
            </div>
          )}
        </section>
      </section>
      {data.gallery_images.data && (
        <section
          className={cx(
            "p-8 bg-lightgray",
            localeKey === "english" ? "lg:pr-1 xl:pr-1" : "lg:pl-1 xl:pl-1"
          )}
        >
          <div className="flex">
            <h2 className="font-bold sub-text-title">
              {language.gallery_title[localeKey]}
            </h2>
            <div
              className={cx(
                "flex items-center",
                localeKey === "english" ? "ml-auto" : "mr-auto"
              )}
            >
              {/* <span
              className="cursor-pointer"
              onClick={(e) => gotoPrev(sliderRef)}
            >
              <Image alt="" src={Arrowleft} />
            </span>
            <span
              className="cursor-pointer ml-3"
              onClick={(e) => gotoNext(sliderRef)}
            >
              <Image alt="" src={ArrowRight} />
            </span> */}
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
          <div className="w-full mt-10">
            <Slider ref={sliderRef} {...settings}>
              {data.gallery_images.data &&
                data.gallery_images.data.map((gallery, idx) => (
                  <div
                    className="image-container"
                    key={idx}
                    onClick={() => {
                      var element = document.getElementById("navbar");
                      element.style.visibility = "hidden";
                      setIsOpen(true);
                      setPhotoIndex(idx);
                    }}
                  >
                    <Image
                      alt="gallery"
                      src={`${process.env.baseURL}${gallery.attributes.url}`}
                      className="rounded-lg"
                      layout="responsive"
                      width={100}
                      height={100}
                    />
                  </div>
                ))}
            </Slider>
            {isOpen && data.gallery_images.data.length > 0 && (
              <Lightbox
                mainSrc={
                  process.env.baseURL +
                  data.gallery_images.data[photoIndex].attributes.url
                }
                nextSrc={
                  process.env.baseURL +
                  data.gallery_images.data[
                    (photoIndex + 1) % data.gallery_images.data.length
                  ]
                }
                prevSrc={
                  process.env.baseURL +
                  data.gallery_images.data[
                    (photoIndex + data.gallery_images.data.length - 1) %
                      data.gallery_images.data.length
                  ].attributes.url
                }
                onCloseRequest={() => {
                  var element = document.getElementById("navbar");
                  element.style.visibility = "visible";
                  setIsOpen(false);
                }}
                onMovePrevRequest={() =>
                  setPhotoIndex(
                    (photoIndex + data.gallery_images.data.length - 1) %
                      data.gallery_images.data.length
                  )
                }
                onMoveNextRequest={() =>
                  setPhotoIndex(
                    (photoIndex + 1) % data.gallery_images.data.length
                  )
                }
                clickOutsideToClose
                imageLoadErrorMessage="Loading..."
              />
            )}
          </div>

          {/* <div className="flex">
            <div className="ml-auto text-right flex items-center">
              <span className="text-sm text-black text-opacity-60">
                next portfolio
              </span>
              <div className="flex items-end justify-end font-bold text-black text-opacity-60 ml-6">
                <span className="text-2xl text-black">01</span>
                <span className="mb-1 inline-block px-1">|</span>
                <span>10</span>
              </div>
            </div>
          </div> */}
        </section>
      )}
      {data.awards?.length > 0 && (
        <section
          className={cx(
            "p-8 bg-lightgray",
            localeKey === "english" ? "lg:pr-1 xl:pr-1" : "lg:pl-1 xl:pl-1"
          )}
        >
          <h2 className="font-bold sub-text-title">
            {language.awards[localeKey]}
          </h2>
          <div className="awards grid grid-cols-12 gap-8">
            {data.awards.map((award, idx) => (
              <div
                key={idx}
                className="col-span-2 award-img flex justify-center"
                onClick={() => {
                  setAwardsPopup(award);
                  setOpen(true);
                }}
              >
                <Image
                  alt=""
                  src={
                    award.image.data
                      ? `${process.env.baseURL}${award.image.data.attributes.url}`
                      : DefaultFeatured
                  }
                  height={"120px"}
                  width={"200px"}
                  className="object-contain max-h-[70px] awards-logo-img"
                />
                {/* {(award.name || award.year || award.awarded_by) && (
                  <div className="tooltip">
                    <span style={{ wordBreak: "break-word" }}>
                      {award.name && <span>{award.name} </span>}
                      {award.year && <span>, {award.year}</span>}
                    </span>
                    <br></br>
                    {award.awarded_by && <div>By: {award.awarded_by}</div>}
                  </div>
                )} */}
              </div>
            ))}
          </div>
        </section>
      )}
      <Modal awardsPopup={awardsPopup} open={open} setOpen={setOpen} />
    </>
  );
}
