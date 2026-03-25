import Image from "next/image";
import Link from "next/link";
import React from "react";
import ReadMoreImg from "../public/imgs/read-more.png";
import cx from "classnames";
import DefaultFeatured from "../public/imgs/default-featured.jpg";

const NewsCard = ({ image, name, description, id, language, localeKey }) => {
  return (
    <div
      className={cx("flex-shrink-0 px-2 cursor-pointer", {
        "text-right": localeKey !== "english",
      })}
    >
      <Link href={`/news/${id}`}>
        <Image
          layout="responsive"
          width={1000}
          height={800}
          src={
            image
              ? `${process.env.baseURL}${image.attributes.url}`
              : DefaultFeatured
          }
          alt=""
        />
      </Link>
      <Link href={`/news/${id}`}>
        <h3 className="text-lg font-bold news-title">{name}</h3>
      </Link>
      {description && (
        <p className="text-tiny cultural-description">
          <div
            className="news-description"
            dangerouslySetInnerHTML={{
              __html: description.replace(/<\/?[^>]+(>|$)/g, ""),
            }}
          ></div>
        </p>
      )}
      {description && (
        <small
          className={cx("font-bold read-more flex items-center read-link", {
            "justify-end": localeKey !== "english",
          })}
        >
          {localeKey === "english" && <span className="arrow-right" />}
          <Link href={`/news/${id}`}>{language.read_more[localeKey]}</Link>
          {localeKey === "arabic" && <span className="arrow-left" />}
        </small>
      )}
    </div>
  );
};

export default NewsCard;
