import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";
import FooterArabic from "../public/imgs/footer-ar.png";
import FooterEnglish from "../public/imgs/footer-en.png";
import LogoBlack from "../public/imgs/new_branding/SHQ_Logo Lockup_GovtHorizontal_WHITE.png";
import FooterMenuItem from "./Footer/MenuItem";
import language from "../components/JSON/locale.json";
import { useRouter } from "next/router";

const Footer = () => {
  // const [footerLogo, setFooterLogo] = useState();
  const router = useRouter();
  const localeKey = router.locale === "en" ? "english" : "arabic";

  // useEffect(async () => {
  //   const res = await fetch(
  //     `https://cms.shurooq.gov.ae/api/logo?locale=${router.locale}&populate=*`
  //   ).then((r) => r.json());
  //   setFooterLogo(res.data.attributes.logo_big_white.data.attributes.url);
  // }, [router.locale]);

  const handleSubscribe = async () => {
    const email = document.getElementById("subscribe").value;
    const res = await fetch(
      `https://api.elasticemail.com/v2/contact/add?publicAccountID=${process.env.subscribe_API_KEY}&email=${email}&listName=SharjahUpdate&sendActivation=0`
    ).then((r) => r.json());
    if (res.success) {
      alert(language.footer_subscribe_msg[localeKey]);
      document.getElementById("subscribe").value = "";
    }
  };

  return (
    <footer className="page-footer lg:px-12 bg-cover md:bg-contain">
      <section className="grid grid-cols-10 lg:grid-cols-9 xl:grid-cols-12 gap-8 items-center">
        <section className=" md:order-1 page-footer__subscription flex flex-col justify-center col-span-10 md:col-span-5 lg:col-span-4 xl:col-span-5 2xl:col-span-4 3xl:col-span-3 p-8">
          <Link href="/">
            <a>
              <div
                // className="page-footer__image-wrapper"
                style={{ cursor: "pointer" }}
              >
                <Image
                  src={LogoBlack}
                  width={320}
                  height={110}
                  alt="footer-img"
                  objectFit="contain"
                />
              </div>
            </a>
          </Link>
          <p className="text-white text-opacity-40 text-sm mt-4">
            {language.footer_source[localeKey]}
          </p>
          <p className="text-white text-opacity-40 mt-12 text-sm">
            {language.footer_signup[localeKey]}
          </p>
          {/* <form id="subscribeForm" method="post"> */}
          <div className="email-subscribe bg-black w-full flex overflow-hidden mt-4">
            <input
              id="subscribe"
              type="email"
              placeholder={language.footer_mail_placeholder[localeKey]}
              className="bg-transparent w-full py-3 px-5 text-white text-opacity-40 placholder-white placeholder-opacity-100"
            ></input>
            <button
              className="ml-auto px-6 text-white bg-theme-primary overflow-hidden shrink-0"
              // onSubmit={handleSubscribe}
              onClick={handleSubscribe}
            >
              {language.footer_subscribe[localeKey]}
            </button>
          </div>
          {/* </form> */}
        </section>
        <section className="md:order-2 grid grid-cols-6 col-span-10 md:col-span-5 xl:col-span-7 2xl:col-span-8 3xl:col-span-9">
          <section className="page-footer__menu col-span-6 lg:col-span-5 xl:col-span-4 pb-4 lg:pb-8 p-8">
            <h5 className="text-white text-opacity-70 text-lg font-bold">
              {language.footer_menu[localeKey]}
            </h5>
            <nav>
              <ul>
                <FooterMenuItem link="/why-sharjah">
                  {language.footer_menus[localeKey][0]}
                </FooterMenuItem>
                <FooterMenuItem link="/about-us">
                  {language.footer_menus[localeKey][1]}
                </FooterMenuItem>
                {/* <FooterMenuItem link="#">Invest in sharjah</FooterMenuItem> */}
                <FooterMenuItem link="/portfolio">
                  {language.footer_menus[localeKey][2]}
                </FooterMenuItem>
                <FooterMenuItem link="/initiatives">
                  {language.footer_menus[localeKey][3]}
                </FooterMenuItem>

                <FooterMenuItem link="/news">
                  {language.footer_menus[localeKey][4]}
                </FooterMenuItem>

                <FooterMenuItem link="/contact">
                  {language.footer_menus[localeKey][5]}
                </FooterMenuItem>
              </ul>
            </nav>

            <p className="text-sm text-white text-opacity-30 mt-3">
              {language.footer_rights[localeKey]}
            </p>
          </section>
          <section className="page-footer__social-links col-span-6 lg:col-span-1 xl:col-span-2 h-full flex items-center">
            <nav className="px-8 pb-8 lg:px-0 lg:pb-0">
              <ul className="flex gap-4 lg:gap-0 lg:flex-col">
                <li className="mb-2">
                  <a
                    href="https://www.linkedin.com/company/sharjah-investment-&-development-authority-shurooq-/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white text-opacity-50"
                  >
                    <i className="fab fa-linkedin"></i>
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="https://www.instagram.com/shurooqsharjah/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white text-opacity-50"
                  >
                    <i className="fab fa-instagram"></i>
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="https://twitter.com/_Shurooq"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white text-opacity-50"
                  >
                    <i className="fab fa-x-twitter"></i>
                  </a>
                </li>
                <li className="mb-2">
                  <a
                    href="https://youtube.com/user/ShurooqShj"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white text-opacity-50"
                  >
                    <i className="fab fa-youtube"></i>
                  </a>
                </li>
                 <li className="mb-2">
                  <a
                    href="https://www.facebook.com/ShurooqShj"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white text-opacity-50"
                  >
                    <i className="fab fa-facebook"></i>
                  </a>
                </li>
              </ul>
            </nav>
          </section>
        </section>
      </section>
    </footer>
  );
};

export default Footer;
