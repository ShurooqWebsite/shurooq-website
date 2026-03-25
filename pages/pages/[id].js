import Image from "next/image";
import React, { useRef } from "react";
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
import moment from "moment";

const PageDetail = ({ pages }) => {
  return (
    <>
      <NextSEO
        title={pages.data[0].attributes.Title}
        desc={pages.data[0].attributes.content}
        image={DefaultFeatured}
      />
      <div className="bg-gray-100">
        <section className="p-6 lg:p-8">
          <div className="grid grid-cols-12 gap-4 news-detail-main">
            <div className="col-span-full">
              <div className="bg-white rounded shadow-sm p-12 news-main-box">
                <div className="md:flex items-center">
                  <p className="md:ml-5 mt-2 md:mt-0 text-black text-opacity-40">
                    {moment(pages.data[0].attributes.updatedAt).format("LL")}
                  </p>
                </div>
                <h3 className="text-black text-opacity-80 text-2xl font-bold mt-4">
                  {pages.data[0].attributes.Title}
                </h3>
                <p>{pages.data[0].attributes.content}</p>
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
  const pages = await fetch(
    `${process.env.baseURL}/api/pages?locale=${locale}&populate=*&filters[slug][$contains]=terms`
  ).then((r) => r.json());
  return {
    props: { key: id, pages },
  };
}

export default PageDetail;

PageDetail.PageLayout = Main;
