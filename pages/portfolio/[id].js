import React, { useState } from "react";
import Main from "../../layout/Main";
import PageId from "../../components/Page/PageId";
import { useRouter } from "next/router";

const Destination = ({ data }) => {
  return <PageId data={data.data[0].attributes} />;
};

export async function getServerSideProps(context) {
  const { id } = context.query;
  const { locale } = context;
  const res = await fetch(
    `${process.env.baseURL}/api/destinations?locale=${locale}&populate%5B0%5D=features&populate%5B1%5D=features.point&populate%5B2%5D=feature_image&populate%5B3%5D=gallery_images&populate%5B4%5D=slider_images&populate%5B5%5D=features.Image&populate%5B6%5D=contact_info&populate%5B7%5D=logo&populate%5B8%5D=highlight&populate%5B9%5D=highlight.icon&populate%5B10%5D=awards&populate%5B11%5D=awards.image&filters%5Bslug%5D%5B$eq%5D=${id}`
  );
  const data = await res.json();
  return {
    props: { key: id, data },
  };
}

export default Destination;

Destination.PageLayout = Main;
