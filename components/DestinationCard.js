import Image from "next/image";
import Link from "next/link";
import React from "react";
import ReadMoreImg from "../public/imgs/read-more.png";
import DefaultFeatured from "../public/imgs/default-featured.jpg";
import cx from "classnames";

const DestinationCard = ({
  image,
  name,
  description,
  slug,
  tagline,
  language,
  localeKey,
}) => {
  return (
    <div
      className={cx("flex-shrink-0 px-2", {
        "text-right": localeKey !== "english",
      })}
      style={{ cursor: "pointer" }}
    >
      <Link href={`/portfolio/${slug}`}>
        <Image
          layout="responsive"
          className="cultural-img"
          src={
            image
              ? `${process.env.baseURL}${image.attributes.url}`
              : DefaultFeatured
          }
          alt=""
          width={100}
          height={100}
        />
      </Link>

      <Link href={`/portfolio/${slug}`}>
        <h3 className="text-lg font-bold cultural-title mt-2">{name}</h3>
      </Link>
      <div className="h-4 mt-2 mb-2 cultural-card">
        <div className="text-black text-opacity-80 text-xs">{tagline}</div>
      </div>
      {/* <p className="text-tiny cultural-description">
        {description.substring(0, 140).replace(/<(.|\n)*?>/g, "")}
        ...
      </p> */}
      {description && (
        <small className="font-bold read-more flex items-center read-link">
          {localeKey === "english" && <span className="arrow-right" />}
          <Link href={`/portfolio/${slug}`}>
            {language.read_more[localeKey]}
          </Link>
          {localeKey === "arabic" && <span className="arrow-left" />}
        </small>
      )}
    </div>
  );
};

export default DestinationCard;
