import Image from "next/image";
import Link from "next/link";
import React from "react";
import replaceImg from "../public/imgs/Shurooq-Logo.jpg";
import DefaultFeatured from "../public/imgs/default-featured.jpg";
import SocialAggregator from "../public/imgs/social_aggregator.png";
const ArticleCard = ({ data, param, language, localeKey }) => {
  return (
    <>
      <div className="image-container">
        <Link href={`${param}${data.attributes.slug}`}>
          <Image
            layout="responsive"
            src={
              data.attributes.feature_image?.data
                ? `${process.env.baseURL}${data.attributes.feature_image.data.attributes.url}`
                : DefaultFeatured
            }
            alt=""
            width={100}
            height={100}
          />
        </Link>
      </div>

      <div className="flex mt-2 cultural-card">
        <span className="text-black text-opacity-80 text-xs">
          <p>{data.attributes.tagline}</p>
        </span>
      </div>

      <Link href={`${param}${data.attributes.slug}`}>
        <h3 className="text-lg font-bold cultural-title">
          {" "}
          {data.attributes.name}
        </h3>
      </Link>

      <h4 className="text-xl font-bold mt-2">{data.title}</h4>
      <Link href={`${param}${data.attributes.slug}`}>
        <p className="text-sm text-black text-opacity-60 mt-1 cursor-pointer">
          {data.attributes.description
            ?.substring(0, 140)
            .replace(/<(.|\n)*?>/g, "")}
          ...
        </p>
      </Link>
      <Link href={`${param}${data.attributes.slug}`}>
        <div className="flex mt-4 cultural-card">
          <span className="text-black text-opacity-80 text-xs font-bold">
            {localeKey === "english" ? (
              <span className="arrow-right" />
            ) : (
              <span className="arrow-left" />
            )}
            {language.read_more[localeKey]}
          </span>
        </div>
      </Link>
    </>
  );
};

export default ArticleCard;
