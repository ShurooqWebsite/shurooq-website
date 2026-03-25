import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import Main from "../../layout/Main";
import News1 from "../../public/imgs/News1.png";
import News1Thumbnail from "../../public/imgs/news-thumbnail1.png";
import ReadMoreImg from "../../public/imgs/read-more.png";
import DefaultFeatured from "../../public/imgs/default-featured.jpg";
import NextSEO from "../../components/Next-SEO";
import ImageGallery from "react-image-gallery";
import { useRouter } from "next/router";
import { RWebShare } from "react-web-share";
import language from "../../components/JSON/locale.json";
import moment from "moment";

const NewsDetail = ({ news, recent }) => {
  const router = useRouter();
  const { id } = router.query;
  let galleryRef = useRef(null);
  const localeKey = router.locale === "en" ? "english" : "arabic";
  const [newsDetail, setNewsDetail] = useState(news.data[0]);

  useEffect(() => {
    setNewsDetail(news.data[0]);
  }, [localeKey]);

  var newsGallery;
  const recentNews = recent.data.sort(
    (a, b) =>
      moment(b.attributes.publishedAt) - moment(a.attributes.publishedAt)
  );

  if (newsDetail.attributes.Gallery.data) {
    newsGallery = newsDetail.attributes.Gallery.data.map((gal) => {
      return {
        original: `${process.env.baseURL}${gal.attributes.url}`,
        thumbnail: `${process.env.baseURL}${gal.attributes.url}`,
      };
    });
  }
  return (
    <>
      <NextSEO
        title={newsDetail.attributes.Heading}
        desc={newsDetail.attributes.Content.substring(0, 180)}
        image={newsGallery ? newsGallery[0].original : DefaultFeatured}
      />
      <div className="bg-gray-100">
        <section className="p-6 lg:p-8">
          <Breadcrumb
            color="black"
            list={[
              { text: "Home", href: "#" },
              { text: "News & Events", href: "#" },
              {
                text: "Moon Retreat: Shurooq gears up to offer guests a glamorous...",
                href: "#",
              },
            ]}
          />
          <div className="grid grid-cols-12 gap-4 mt-20 news-detail-main">
            <div className="col-span-full xl:col-span-7">
              <div className="bg-white rounded shadow-sm p-4 news-main-box">
                <div className="flex items-center">
                  {newsDetail.attributes.Category && (
                    <span className="bg-theme-primary text-sm py-1 px-3 mx-2 rounded">
                      {newsDetail.attributes.Category.split(",")[0]}
                    </span>
                  )}
                  <p className="md:ml-5 mt-2 md:mt-0 text-black text-opacity-40">
                    {moment(newsDetail.attributes.publishedAt).format(
                      "DD-MM-YYYY"
                    )}
                  </p>
                  <div className="flex items-center ml-auto mt-2 md:mt-0 text-black text-opacity-40 cursor-pointer">
                    <RWebShare
                      data={{
                        text: newsDetail.attributes.Heading,
                        url: `https://shurooq.gov.ae/news/${id}`,
                        title: "Shurooq",
                      }}
                    >
                      <i className="fab fa-facebook-f mx-1"></i>
                    </RWebShare>
                    <RWebShare
                      data={{
                        text: newsDetail.attributes.Heading,
                        url: `https://shurooq.gov.ae/news/${id}`,
                        title: "Shurooq",
                      }}
                    >
                      <i className="fab fa-instagram mx-1"></i>
                    </RWebShare>
                    <RWebShare
                      data={{
                        text: newsDetail.attributes.Heading,
                        url: `https://shurooq.gov.ae/news/${id}`,
                        title: "Shurooq",
                      }}
                    >
                      <i className="fab fa-twitter  mx-1"></i>
                    </RWebShare>
                  </div>
                </div>
                <h3 className="text-black text-opacity-80 text-3xl xl:text-4xl font-bold mt-4">
                  {newsDetail.attributes.Heading}
                </h3>
                {/* <div className="grid grid-cols-12 mt-4 gap-4 mb-16"> */}
                {newsGallery && (
                  <ImageGallery
                    ref={galleryRef}
                    items={newsGallery}
                    showNav={false}
                    thumbnailPosition="right"
                    showPlayButton={false}
                    showFullscreenButton={false}
                    isRTL={router.locale === "ar"}
                    // onClick={() => galleryRef.current.fullScreen()}
                  />
                )}
                {/* {newsDetail.attributes.Featured_Image.data && (
                    <div className="col-span-10">
                      <div className="image-container h-full">
                        <Image
                          alt=""
                          src={`${process.env.baseURL}${newsDetail.attributes.Featured_Image.data.attributes.url}`}
                          layout="responsive"
                          width={1000}
                          height={800}
                        />
                      </div>
                    </div>
                  )} */}
                {/* <div className="col-span-2 grid gap-4">
                    {newsDetail.attributes.Gallery.data &&
                      newsDetail.attributes.Gallery.data.map(
                        (galleryImg, idx) => (
                          <div key={idx}>
                            <Image
                              alt=""
                              src={`${process.env.baseURL}${galleryImg.attributes.url}`}
                              layout="responsive"
                              width={100}
                              height={80}
                            />
                          </div>
                        )
                      )}
                  </div> */}
                {/* </div> */}
                <p className="mt-5">
                  <div
                    className="description"
                    dangerouslySetInnerHTML={{
                      __html: newsDetail.attributes.Content,
                    }}
                  ></div>
                </p>
              </div>
            </div>
            <div className="col-span-full xl:col-span-5 news-sidebar">
              {/* <div className="bg-white rounded shadow-sm p-6">
                <h4 className="text-xl font-bold">Featured</h4>
                {featuredNews.data.map((featured, k) => (
                  <Link key={k} href={`/news/${featured.attributes.slug}`}>
                    <div className="grid grid-cols-12 gap-4 mt-4 items-center">
                      <div className="col-span-full sm:col-span-5">
                        <div className="h-full image-container rounded overflow-hidden feature-img">
                          <Image
                            src={
                              featured.attributes.Featured_Image.data
                                ? `${process.env.baseURL}${featured.attributes.Featured_Image.data.attributes.url}`
                                : DefaultFeatured
                            }
                            layout="responsive"
                            width={1000}
                            height={800}
                          />
                        </div>
                      </div>
                      <div className="col-span-full sm:col-span-7">
                        <div className="flex items-center">
                          {featured.attributes.Category && (
                            <span className="bg-theme-primary text-xs py-1 px-3 rounded">
                              {featured.attributes.Category}
                            </span>
                          )}
                          <p className="text-xs ml-4 text-black text-opacity-60">
                            {moment(featured.attributes.publishedAt).format(
                              "LL"
                            )}
                          </p>
                        </div>
                        <h4 className="text-md font-bold mt-1">
                          {featured.attributes.Heading}
                        </h4>
                        <p className="mt-2 text-sm">
                          {featured.attributes.Content.substring(0, 70)}...
                        </p>
                        <a href="#" className="flex mt-6">
                          <span className="text-sm font-bold flex items-center read-link">
                            <i className="mr-2 read-more-img">
                              <Image alt="" src={ReadMoreImg} />
                            </i>
                            Read more
                          </span>
                        </a>
                      </div>
                    </div>
                  </Link>
                ))}
              </div> */}
              <div className="bg-white rounded shadow-sm p-6">
                <h4 className="text-xl font-bold">
                  {language.recent_news[localeKey]}
                </h4>
                {recentNews.map(
                  (recent, idx) =>
                    idx < 4 && (
                      <Link key={idx} href={`/news/${recent.attributes.slug}`}>
                        <div className="grid grid-cols-12 gap-4 mt-4 items-center">
                          <div className="col-span-full sm:col-span-5">
                            <div className="h-full image-container rounded overflow-hidden feature-img">
                              <Image
                                src={
                                  recent.attributes.Featured_Image.data
                                    ? `${process.env.baseURL}${recent.attributes.Featured_Image.data.attributes.url}`
                                    : DefaultFeatured
                                }
                                layout="responsive"
                                width={1000}
                                height={800}
                              />
                            </div>
                          </div>
                          <div className="col-span-full sm:col-span-7 news-item">
                            <div className="flex items-center">
                              {recent.attributes.Category && (
                                <span className="bg-theme-primary text-xs py-1 px-3 mx-2 rounded">
                                  {recent.attributes.Category.split(",")[0]}
                                </span>
                              )}
                              <p className="text-xs text-black text-opacity-60">
                                {moment(recent.attributes.publishedAt).format(
                                  "DD-MM-YYYY"
                                )}
                              </p>
                            </div>
                            <h4 className="text-md font-bold mt-1 cursor-pointer news-recent-description">
                              {recent.attributes.Heading}
                            </h4>
                            {recent.attributes.Content && (
                              <p className="mt-2 text-sm">
                                <div
                                  className="news-recent-description"
                                  dangerouslySetInnerHTML={{
                                    __html: recent.attributes.Content.replace(
                                      /<\/?[^>]+(>|$)/g,
                                      ""
                                    ),
                                  }}
                                ></div>
                              </p>
                            )}
                            <a href="#" className="flex mt-4">
                              <span className="text-sm font-bold flex items-center read-link">
                                {localeKey === "english" ? (
                                  <span className="arrow-right" />
                                ) : (
                                  <span className="arrow-left" />
                                )}
                                {language.read_more[localeKey]}
                              </span>
                            </a>
                          </div>
                        </div>
                      </Link>
                    )
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export async function getServerSideProps(context) {
  const { id } = context.query;
  const { locale } = context;
  const [news, recent] = await Promise.all([
    await fetch(
      `${process.env.baseURL}/api/news-updates?&locale=${locale}&filters[slug][$eq]=${id}&populate=*`
    ).then((r) => r.json()),
    await fetch(
      `${process.env.baseURL}/api/news-updates?sort=createdAt:desc&pagination[limit]=5&locale=${locale}&populate=*`
    ).then((r) => r.json()),
  ]);
  return {
    props: { key: id, news, recent },
  };
}

export default NewsDetail;

NewsDetail.PageLayout = Main;
