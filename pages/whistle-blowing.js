import React, { useState, useEffect } from "react";
import bodyParser from "body-parser";
import util from "util";
import Breadcrumb from "../components/Breadcrumb";
import RadioButton from "../components/RadioButton";
import ContactIcon1 from "../public/imgs/contact_icon-1.png";
import DefaultFeatured from "../public/imgs/default-featured.jpg";
import ContactMap from "../public/imgs/contact_map.png";
import MainWithoutLayout from "../layout/MainWithoutLayout";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { Menu, Transition } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/solid";
import Container from "../components/Container";
import language from "../components/JSON/locale.json";
import { useRouter } from "next/router";
import cx from "classnames";
import NextSEO from "../components/Next-SEO";

const WhistleBlowing = ({ values, message }) => {
  // const router = useRouter();
  // const localeKey = router.locale === "en" ? "english" : "arabic";

  // useEffect(() => {
  //   console.log(values);
  //   if (
  //     values?.firstname?.length &&
  //     values?.lastname?.length &&
  //     values?.message?.length
  //   ) {
  //     setTimeout(() => {
  //       alert("Thank you");
  //     }, [500]);
  //   }
  // }, [values]);

  // const handleSendMessage = (e) => {
  //   e.preventDefault();
  // };

  return (
    <>
      <NextSEO
        title="Whistleblower - Shurooq"
        desc="Shurooq is the driving force behind the transformation of Sharjah. Guided by our traditions and inspired by innovation, we are committed to enhancing Sharjah’s appeal as an investment, tourism, and business destination"
        image={DefaultFeatured}
      />
      <section className="bg-gray-100 h-[100vh]">
        <iframe
          title="whistleblowing"
          src="https://www.faceup.com/c/hili8fai"
          width="100%"
          height="100%"
          frameBorder="0"
          allow="*"
        />
        {/* <Container className="contact-us">
          <h1 className="text-4xl font-black mt-10 text-black text-opacity-90">
            {language.whistle_title[localeKey]}
          </h1>
          <p className="mt-4 text-black font-bold text-opacity-85">
            {language.contact_us_speakdirectly[localeKey]}
          </p>
          <section className="mt-8 text-center md:text-justify">
            <p className="mt-4 text-black text-opacity-85">
              {language.whistle_desc1[localeKey]}
            </p>
            <p className="mt-4 text-black text-opacity-85">
              {language.whistle_desc2[localeKey]}
            </p>
          </section>
        </Container>
        <Container className="bg-white !py-16">
          <div className="px-8">
            <form id="myForm" method="post">
              <section className="grid grid-cols-5 lg:grid-cols-5 xl:grid-cols-4 mt-8 gap-4 md:gap-8">
                <section className="col-span-7 sm:col-span-5 md:col-span-3 lg:col-span-2 xl:col-span-1 ">
                  <h3 className="text-theme-primary text-lg font-bold">
                    {language.whistle_details[localeKey]}
                  </h3>
                  <input
                    type="text"
                    name="firstname"
                    placeholder={language.contact_us_firstname[localeKey]}
                    className="border-b-2 py-3 placeholder:text-black placeholder:text-opacity-70 w-full mt-4"
                    required
                  />
                  <input
                    type="text"
                    name="lastname"
                    placeholder={language.contact_us_lastname[localeKey]}
                    className="border-b-2 py-3 placeholder:text-black placeholder:text-opacity-70 w-full mt-4"
                  />
                  <input
                    type="text"
                    name="email"
                    placeholder={language.contact_us_email[localeKey]}
                    className="border-b-2 py-3 placeholder:text-black placeholder:text-opacity-70 w-full mt-4"
                  />
                  <input
                    type="text"
                    name="phonenumber"
                    placeholder={language.contact_us_phone[localeKey]}
                    className="border-b-2 py-3 placeholder:text-black placeholder:text-opacity-70 w-full mt-4"
                  />
                </section>
                <section className="col-span-7 sm:col-span-5 md:col-span-3 lg:col-span-2 mt-8 md:mt-0">
                  <h3 className="text-theme-primary text-lg font-bold">
                    {language.your_message[localeKey]}
                  </h3>
                  <textarea
                    type="text"
                    name="message"
                    placeholder={language.contact_us_message[localeKey]}
                    required
                    rows={6}
                    className="border-b-2 py-3 placeholder:text-black placeholder:text-opacity-70 w-full mt-4"
                  />
                  <button
                    type="submit"
                    className="text-white bg-theme-primary hover:opacity-80 rounded w-full block py-3 mt-5 font-bold"
                    onSubmit={handleSendMessage}
                  >
                    {language.contact_us_sendmessage[localeKey]}
                  </button>
                </section>
                <section className="col-span-7 sm:col-span-5 md:col-span-3 lg:col-span-2 mt-8 md:mt-0">
                  <h3 className="text-theme-primary text-lg font-bold">
                    Attachment
                  </h3>
                  <input
                    type="file"
                    name="file"
                    required
                    className="border-b-2 py-3 placeholder:text-black placeholder:text-opacity-70 w-full mt-4"
                  />
                </section>
              </section>
            </form>
          </div>
        </Container> */}
      </section>
    </>
  );
};

export async function getServerSideProps({ req, res }) {
  const getBody = util.promisify(bodyParser.urlencoded());
  await getBody(req, res);
  var response;
  if (Object.keys(req.body).length) {
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Bearer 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",
      },
      body: JSON.stringify({
        from: {
          email: "support@tanweerfestival.com",
        },
        personalizations: [
          {
            to: [
              {
                email: "arjun@blankbot.org",
              },
            ],
            dynamic_template_data: {
              first_name: req.body.firstname,
              last_name: req.body.lastname,
              email: req.body.email,
              phone: req.body.phonenumber,
              message: req.body.message,
            },
          },
        ],
        template_id: "d-1edfdb1605d84ca39fd4f26d6d31ab08",
        attachments: [
          {
            content: req.body.files,
            filename: "attachment.pdf",
            type: "application/pdf",
            disposition: "attachment",
          },
        ],
      }),
    };
    const sendgridResponse = await fetch(
      "https://api.sendgrid.com/v3/mail/send",
      options
    );

    if (sendgridResponse.ok) {
      try {
        const data = JSON.parse(sendgridResponse);
        console.log("Email sent successfully:", data);
      } catch (jsonError) {
        console.error("Failed to parse JSON response:", jsonError);
      }
    } else {
      console.error("Failed to send email:", sendgridResponse.status);
      const errorResponse = await sendgridResponse.text();
      console.error("Error details:", errorResponse);
    }
  }
  return {
    props: { values: req.body, message: response || "" },
  };
}

export default WhistleBlowing;

WhistleBlowing.PageLayout = MainWithoutLayout;
