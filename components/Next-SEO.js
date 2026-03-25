import React from "react";
import { NextSeo } from "next-seo";

export default function NextSEO({ title, desc, image }) {
  return (
    <NextSeo
      title={title}
      description={desc}
      canonical="https://shurooq.gov.ae/"
      openGraph={{
        url: "https://shurooq.gov.ae/",
        title: title,
        description: desc,
        images: [
          {
            url: image,
          },
        ],
        site_name: title,
      }}
      twitter={{
        handle: "@_shurooq",
        site: "@_shurooq",
        cardType: "summary_large_image",
      }}
    />
  );
}
