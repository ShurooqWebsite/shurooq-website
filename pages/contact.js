import React, { useState, useEffect } from "react";
import bodyParser from "body-parser";
import util from "util";
import Breadcrumb from "../components/Breadcrumb";
import RadioButton from "../components/RadioButton";
import ContactIcon1 from "../public/imgs/contact_icon-1.png";
import DefaultFeatured from "../public/imgs/default-featured.jpg";
import ContactMap from "../public/imgs/contact_map.png";
import Main from "../layout/Main";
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

const Contact = ({ values, message }) => {
  const [selectedValue, setSelectedValue] = useState("");
  const router = useRouter();
  const localeKey = router.locale === "en" ? "english" : "arabic";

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

  function classNames(...classes) {
    return classes.filter(Boolean).join(" ");
  }

  useEffect(() => {
    if (
      values?.firstname?.length &&
      values?.lastname?.length &&
      values?.message?.length
    ) {
      setTimeout(() => {
        alert(
          "Thank you for getting in touch! We will get back in touch with you soon!"
        );
      }, [500]);
    }
  }, [values]);

  const handleSendMessage = () => {};

  return (
    <>
      <NextSEO
        title="Contact Us - Shurooq"
        desc="Shurooq is the driving force behind the transformation of Sharjah. Guided by our traditions and inspired by innovation, we are committed to enhancing Sharjah’s appeal as an investment, tourism, and business destination"
        image={DefaultFeatured}
      />
      <section className="bg-gray-100">
        <Container className="contact-us">
          {/* <Breadcrumb
          color="black"
          list={[
            { text: "Home", href: "#" },
            { text: "Contact", href: "#" },
          ]}
        /> */}
          <h1 className="text-4xl font-black mt-10 text-black text-opacity-90">
            {language.contact_us_title[localeKey]}
          </h1>
          <p className="mt-4 text-black text-opacity-85">
            {language.contact_us_speakdirectly[localeKey]}
          </p>
          {/* <p className="mt-10 text-black text-opacity-75 w-2/4">
          We take our commitment to our seriously. If you need our help with
          your user account, have questions about how to use the platform or are
          experiencing technical difficulties, please do not hesitate to contact
          us.
        </p> */}
          <section className="contact-section mt-12 text-center md:text-justify">
            <section className="contact-inner-section mt-5">
              {/* <div className="flex font-bold text-theme-primary items-center mb-3">
                <i
                  className={cx(
                    "fa fa-phone-alt mt-1",
                    localeKey === "english" ? "mr-3" : "ml-3"
                  )}
                ></i>
                {language.contact_us_phone_title[localeKey]}
              </div> */}
              <div>
                <div className="flex justify-start text-black text-opacity-80 mt-1">
                  <i
                    className={cx(
                      "fa fa-phone-alt mt-1 text-theme-primary",
                      localeKey === "english" ? "mr-3" : "ml-3"
                    )}
                  ></i>
                  {language.contact_us_phone_number[localeKey]}
                </div>
                <div className="flex justify-start break-all text-black text-opacity-80 mt-1">
                  <i
                    className={cx(
                      "fa fa-envelope mt-1 text-theme-primary",
                      localeKey === "english" ? "mr-3" : "ml-3"
                    )}
                  ></i>
                  {language.email[localeKey]}
                </div>
                <div className="flex justify-start text-black text-opacity-80 mt-1">
                  <i
                    className={cx(
                      "fab fa-whatsapp mt-1 text-theme-primary",
                      localeKey === "english" ? "mr-3" : "ml-3"
                    )}
                  ></i>
                  {language.whatsapp[localeKey]}
                </div>
              </div>
            </section>
            <section className="mt-5">
              <div className="contact-hours flex font-bold text-theme-primary items-center mb-3">
                <i
                  className={cx(
                    "fa fa-history mt-1",
                    localeKey === "english" ? "mr-3" : "ml-3"
                  )}
                ></i>
                {language.contact_us_workinghours_title[localeKey]}
              </div>
              <div className="flex pl-7 pr-7 flex-col">
                <span className="text-black text-opacity-80">
                  {language.contact_us_workinghours_desc[localeKey]}
                </span>
                <span className="mt-1 text-black text-opacity-80">
                  {language.contact_us_workinghours[localeKey]}
                </span>
              </div>
            </section>
            <section className="contact-office mt-5">
              <div className="contact-address flex font-bold text-theme-primary items-center mb-3">
                <i
                  className={cx(
                    "fa fa-map-marker-alt mt-1 ",
                    localeKey === "english" ? "mr-3" : "ml-3"
                  )}
                ></i>
                {language.contact_us_ofcaddress_title[localeKey]}
              </div>
              <div className="flex pl-7 pr-7 flex-col">
                <span className="text-black text-opacity-80 md:text-left">
                  {language.contact_us_ofcaddress_desc[localeKey]}
                </span>

                <span className="text-black text-opacity-80 md:text-left">
                  {language.contact_us_ofcaddress_desc_poaddress[localeKey]}
                </span>
              </div>
            </section>
            <section className="mt-5 flex items-center justify-center">
              <button
                onClick={toggleModal}
                className="rounded xl:ml-auto bg-theme-primary py-2 px-5 text-white font-bold"
              >
                <i className="far fa-map mx-2"></i>
                {language.contact_us_viewmap[localeKey]}
              </button>
            </section>
          </section>
        </Container>
        <Container className="bg-white !py-16">
          <div className="px-8">
            <p className="text-lg text-black text-opacity-75">
              {language.contact_us_getintouch[localeKey]}
            </p>
            <form id="myForm" method="post">
              <section className="grid grid-cols-7 lg:grid-cols-5 xl:grid-cols-4 mt-8 gap-4 md:gap-8">
                <section className="col-span-7 sm:col-span-5 md:col-span-3 lg:col-span-2 xl:col-span-1 ">
                  <h3 className="text-theme-primary text-lg font-bold">
                    {language.contact_us_personaldetails[localeKey]}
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
                <section className="col-span-7 sm:col-span-5 md:col-span-3 lg:col-span-2 xl:col-span-1 md:mt-20">
                  <h3 className="text-xl font-bold"></h3>
                  <p className="text-black text-opacity-70">
                    {language.contact_us_choosegender[localeKey]}
                  </p>
                  <div className="flex mt-2 items-center">
                    <RadioButton
                      name="gender"
                      defaultChecked={true}
                      value={language.contact_us_gender[localeKey][0]}
                    >
                      {language.contact_us_gender[localeKey][0]}
                    </RadioButton>
                    <RadioButton
                      name="gender"
                      value={language.contact_us_gender[localeKey][1]}
                    >
                      {language.contact_us_gender[localeKey][1]}
                    </RadioButton>
                    {/* <RadioButton
                      name="gender"
                      value={language.contact_us_gender[localeKey][2]}
                    >
                      {language.contact_us_gender[localeKey][2]}
                    </RadioButton> */}
                  </div>
                  <p className="text-black text-opacity-70 mt-8">
                    {language.contact_us_methodofcontact[localeKey]}:
                  </p>
                  <div className="flex mt-2 items-center">
                    <RadioButton
                      name="method"
                      defaultChecked={true}
                      value={language.contact_us_method[localeKey][0]}
                    >
                      {language.contact_us_method[localeKey][0]}
                    </RadioButton>
                    <RadioButton
                      name="method"
                      value={language.contact_us_method[localeKey][1]}
                    >
                      {language.contact_us_method[localeKey][1]}
                    </RadioButton>
                  </div>
                  <p className="text-black text-opacity-70 mt-8">
                    {language.contact_us_timetocontact[localeKey]}:
                  </p>
                  <div className="flex mt-2 items-center">
                    <RadioButton
                      name="time"
                      defaultChecked={true}
                      value={language.contact_us_time[localeKey][0]}
                    >
                      {language.contact_us_time[localeKey][0]}
                    </RadioButton>
                    <RadioButton
                      name="time"
                      value={language.contact_us_time[localeKey][1]}
                    >
                      {language.contact_us_time[localeKey][1]}
                    </RadioButton>
                    <RadioButton
                      name="time"
                      value={language.contact_us_time[localeKey][2]}
                    >
                      {language.contact_us_time[localeKey][2]}
                    </RadioButton>
                  </div>
                </section>
                <section className="col-span-7 sm:col-span-5 md:col-span-3 lg:col-span-2 xl:col-span-1 mt-8 md:mt-0">
                  <h3 className="text-theme-primary text-lg font-bold">
                    {language.contact_us_companydetails[localeKey]}
                  </h3>
                  <input
                    type="text"
                    name="company"
                    placeholder={language.contact_us_company[localeKey]}
                    required
                    className="border-b-2 py-3 placeholder:text-black placeholder:text-opacity-70 w-full mt-4"
                  />
                  <input
                    type="text"
                    name="industry"
                    placeholder={language.contact_us_industry[localeKey]}
                    required
                    className="border-b-2 py-3 placeholder:text-black placeholder:text-opacity-70 w-full mt-4"
                  />
                  <input
                    type="text"
                    name="country"
                    placeholder={language.contact_us_country[localeKey]}
                    required
                    className="border-b-2 py-3 placeholder:text-black placeholder:text-opacity-70 w-full mt-4"
                  />
                  <input
                    type="text"
                    name="position"
                    placeholder={language.contact_us_position[localeKey]}
                    required
                    className="border-b-2 py-3 placeholder:text-black placeholder:text-opacity-70 w-full mt-4"
                  />
                </section>
                <section className="col-span-7 sm:col-span-5 md:col-span-3 lg:col-span-2 xl:col-span-1 mt-8 md:mt-0">
                  <h3 className="text-theme-primary text-lg font-bold">
                    {language.contact_us_reasoncontact[localeKey]}
                  </h3>
                  <select
                    name="reason"
                    className="border-b-2 py-3 placeholder:text-black placeholder:text-opacity-70 w-full mt-4"
                  >
                    {language.area_of_interest[localeKey].map(
                      (interest, idx) => (
                        <option
                          defaultValue={language.area_of_interest[localeKey][0]}
                          key={idx}
                          value={interest}
                        >
                          {interest}
                        </option>
                      )
                    )}
                  </select>
                  {/* <Menu
                    as="div"
                    className="relative inline-block text-left w-full mt-7"
                  >
                    <div>
                      <Menu.Button className="inline-flex justify-between w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-indigo-500">
                        {selectedValue}
                        <ChevronDownIcon
                          className="-mr-1 ml-5 h-5 w-5"
                          aria-hidden="true"
                        />
                      </Menu.Button>
                    </div>

                    <Transition
                      as={Fragment}
                      enter="transition ease-out duration-100"
                      enterFrom="transform opacity-0 scale-95"
                      enterTo="transform opacity-100 scale-100"
                      leave="transition ease-in duration-75"
                      leaveFrom="transform opacity-100 scale-100"
                      leaveTo="transform opacity-0 scale-95"
                    >
                      <Menu.Items className="origin-top-right absolute right-0 mt-2 w-full rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
                        <div className="py-1">
                          {language.area_of_interest[localeKey].map(
                            (interest, idx) => (
                              <Menu.Item key={idx}>
                                {({ active }) => (
                                  <div
                                    className={classNames(
                                      active
                                        ? "bg-gray-100 text-gray-900"
                                        : "text-gray-700",
                                      "block px-4 py-2 text-sm"
                                    )}
                                    onClick={() => setSelectedValue(interest)}
                                  >
                                    {interest}
                                  </div>
                                )}
                              </Menu.Item>
                            )
                          )}
                        </div>
                      </Menu.Items>
                    </Transition>
                  </Menu> */}
                  <textarea
                    type="text"
                    name="message"
                    placeholder={language.contact_us_message[localeKey]}
                    required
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
              </section>
            </form>
          </div>
        </Container>
        <Container className="grid grid-cols-8">
          <section className="col-span-full sm:mt-0 xl:col-start-2 sm:col-span-5 xl:col-span-3">
            <div className="flex items-center">
              <div>
                <Image alt="" src={ContactIcon1} />
              </div>
              <div className="mx-4">
                <h3 className="mt-1 text-theme-primary text-2xl md:text-4xl xl:text-4xl 2xl:md:text-4xl lg:md:text-4xl   font-bold">
                  {language.contact_us_phone_number[localeKey]}
                </h3>
              </div>
            </div>
          </section>
          {/* <section className="col-span-full mt-8 sm:mt-0 sm:col-span-3 xl:col-span-3 flex flex-col lg:flex-row lg:items-center social-items">
          <p className="m-0 font-bold text-black text-opacity-70">
            {language.contact_us_social[localeKey]}:
          </p>
          <nav className={cx("t-4 lg:mt-0", localeKey === "english" ? "lg:ml-12 " : "lg:mr-12 ")}>
            <ul className="flex gap-4">
              <li>
                <Link
                  href="https://www.instagram.com/shurooqsharjah/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <a className="w-8 h-8 text-white inline-flex items-center justify-center rounded bg-theme-primary">
                    <i className="fab fa-instagram"></i>
                  </a>
                </Link>
              </li>
              <li>
                <Link href="https://twitter.com/_Shurooq" target="_blank" rel="noopener noreferrer">
                  <a className="w-8 h-8 text-white inline-flex items-center justify-center rounded bg-theme-primary">
                    <i className="fab fa-twitter"></i>
                  </a>
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.youtube.com/user/ShurooqShj"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <a className="w-8 h-8 text-white inline-flex items-center justify-center rounded bg-theme-primary">
                    <i className="fab fa-youtube"></i>
                  </a>
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.linkedin.com/company/sharjah-investment-&-development-authority-shurooq-/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <a className="w-8 h-8 text-white inline-flex items-center justify-center rounded bg-theme-primary">
                    <i className="fab fa-linkedin"></i>
                  </a>
                </Link>
              </li>
            </ul>
          </nav>
        </section> */}
        </Container>
        {/* <div
        className={`fixed insert-0 modal-fade bg-gray-600 bg-opacity-50 overflow-y-auto h-screen w-full z-50 top-0 left-0 ${
          isMapOpen ? "modal-fade--open" : ""
        }`}
        onClick={toggleModal}
      >
        <div
          className={`relative overflow-hidden  mx-auto border w-full max-w-2xl shadow-lg rounded-md bg-white`}
        >
        </div>
      </div> */}
        <div id="myModal" className="modal">
          <div className="modal-content w-10/12	h-3/4	">
            <iframe
              className="h-full	w-full"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3606.458794015318!2d55.37349511481724!3d25.322381283838087!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5b941cb4cb89%3A0x1c8837818e903895!2sSHUROOQ%20-%20Sharjah%20Investment%20and%20Development%20Authority!5e0!3m2!1sen!2sin!4v1649932576736!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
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
        'Authorization': 'Bearer prRbV1TcmvOaxPtC8UTKS78v52vIT5thnmJQU6KBYZ48hvGBKLnMNw-or1nwveBsaVSKfJQr_-dSEg4LYgFBs1Xw'
      },
     // body: `submission[1]=${req.body.firstname}&submission[2]=${req.body.lastname}&submission[3]=${req.body.email}&submission[4]=${req.body.phonenumber}&submission[13]=${req.body.company}&submission[14]=${req.body.industry}&submission[15]=${req.body.country}&submission[16]=${req.body.position}&submission[18]=${req.body.reason}&submission[20]=${req.body.message}&submission[21]=${req.body.reason}&submission[22]=${req.body.gender}&submission[23]=${req.body.method}&submission[24]=${req.body.time}`,
    body: JSON.stringify({
   "survey_id":641855,
   "answers":[
      {
         "question_id":11066741,
         "answer": req.body.firstname
      },
      {
         "question_id":11066742,
         "answer": req.body.lastname
      },
      {
         "question_id":11066746,
         "answer": req.body.email
      },
      {
         "question_id":11066775,
         "answer": req.body.phonenumber
      },
      {
         "question_id":11066745,
         "answer": req.body.gender
      },
      {
         "question_id":11066778,
         "answer": req.body.method
      },
      {
         "question_id":11066769,
         "answer": req.body.time
      },
      {
         "question_id":11066779,
         "answer": req.body.company
      },
      {
         "question_id":11066780,
         "answer": req.body.industry
      },
      {
         "question_id":11066781,
         "answer": req.body.country
      },
      {
         "question_id":11066767,
         "answer": req.body.position
      },
      {
         "question_id":11066768,
         "answer": req.body.reason
      },
      {
         "question_id":11066766,
         "answer": req.body.message
      }
   ]
}),
    };
    response = await fetch(
      "https://api.surveysparrow.com/v3/responses",
      //`https://api.jotform.com/form/${process.env.jot_FORM_ID}/submissions?apiKey=${process.env.jot_API_KEY}`,
      options
    ).then((r) => r.json());
   // console.log("Survey sparrow response :: ", response);
  }
  return {
    props: { values: req.body, message: response || "" },
  };
}

export default Contact;

Contact.PageLayout = Main;
