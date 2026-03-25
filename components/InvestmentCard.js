import Image from "next/image";
import Link from "next/link";
import React from "react";
import ReadMoreImg from "../public/imgs/read-more.png";

const InvestmentCard = ({ image, name, description, slug, tagline }) => {
  return (
    <div className=" flex-shrink-0 px-2" style={{ cursor: "pointer" }}>
      <Link href={`/investments/${slug}`}>
        <Image
          layout="responsive"
          className="cultural-img"
          src={`${process.env.baseURL}${image.url}`}
          alt=""
          width={100}
          height={100}
        />
      </Link>

      <div className="flex mt-2 cultural-card">
        <span className="text-white text-opacity-80 text-xs">
          <p></p> {tagline}
        </span>
      </div>

      <Link href={`/investments/${slug}`}>
        <h3 className="text-lg font-bold cultural-title mt-2">{name}</h3>
      </Link>

      <p className="text-tiny cultural-description">
        {description.substring(0, 140)}
        ...
      </p>
      {description && (
        <small className="font-bold read-more flex items-center read-link">
          <span className="mr-2 read-more-img">
            <Image alt="" src={ReadMoreImg} />
          </span>{" "}
          <Link href={`/investments/${slug}`}>Read More</Link>
        </small>
      )}
    </div>
  );
};

export default InvestmentCard;
