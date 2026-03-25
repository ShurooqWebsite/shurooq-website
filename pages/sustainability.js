import Image from "next/image";
import Main from "../layout/Main";
import OurStrategy from "../public/imgs/sustainability-page.jpg";
import DefaultFeatured from "../public/imgs/default-featured.jpg";
import Business3 from "../public/imgs/pillars/economy.png";
import Business2 from "../public/imgs/pillars/social.png";
import Business4 from "../public/imgs/pillars/preserved.png";
import Business1 from "../public/imgs/pillars/governance.png";
import language from "../components/JSON/locale.json";
import { useRouter } from "next/router";
import cx from "classnames";
import NextSEO from "../components/Next-SEO";

const Sustainability = ({ awardsLogo }) => {
  const router = useRouter();
  const localeKey = router.locale === "en" ? "english" : "arabic";
  const pillarImages = [Business4, Business2, Business1, Business3];
  const pdfPath = localeKey === "arabic" ? "/pdfs/Shurooq Sustainability Report AR.pdf" : "/pdfs/Shurooq Sustainability Report EN.pdf";
  
    return (
    <>
      <NextSEO
        title="Sustainability -Shurooq"
        desc="Shurooq is the driving force behind the transformation of Sharjah. Guided by our traditions and inspired by innovation, we are committed to enhancing Sharjah’s appeal as an investment, tourism, and business destination"
        image={DefaultFeatured}
      />
      <div className="bg-gray-100"> 
        <section id="strategy" className="p-6 lg:p-8">
         <h2 className="text-4xl font-black mt-4 home-title">
          {language.sustainability_title[localeKey]}
         </h2>
          <h2 className="text-4xl font-black mt-4 home-title">
            {language.sustainability_commitment[localeKey]}
          </h2>
          <div className="flex items-end flex-wrap">
            <p
              className={cx(
                "text-xl w-2/3 text-black text-opacity-50 values-width",
                localeKey === "english" ? "mr-auto" : "ml-auto"
              )}
            >
              {language.sustainability_desc[localeKey]}
            </p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-12 justify-center">
            <div className="lg:col-span-7 order-2 lg:order-1 bg-white sharjah-boxs strategic_pillars">
              <div className="font-bold text-4xl mt-6 ml-6">
                {language.sustainability_pillar_title[localeKey]}
              </div>
              <div className="mt-6">
                <div className="grid gap-4 p-4 grid-cols-2 ">
                  {language.sustainability_pillar_points[localeKey].map(
                    (pillarPoint, idx) => (
                      <div key={idx} className="col-span-1">
                        <div className="business-item">
                          <Image alt="" src={pillarImages[idx]} />
                          <div className="business1-img"></div>
                          <h3 className="text-xl font-bold">
                            {pillarPoint.title}
                          </h3>
                          {pillarPoint.desc.map((des, id) => (
                            <p key={id} className="text-sm mt-3 leading-6 my-6">
                              <li className="list-none">{des}</li>
                            </p>
                          ))}
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
            <div className="flex justify-center lg:col-span-5 order-1 lg:order-2">
              <Image alt="" src={OurStrategy} />
            </div>
          </div>
          <section className="p-6 xl:p-6 lg:pr-0 mt-5 bg-white">
            <div className="col-span-full lg:col-span-8 xl:col-span-8">
              <div className="components-div-wrap">
                <div className="components-subdiv-wrap">
                  <h2 className="text-4xl font-black mt-4 home-title">
                    {language.sustainability_report_text[localeKey]}
                  </h2>
                  <a href={pdfPath} download>
                  <p className="text-sm mt-3 text-[#ffb71b] leading-6 my-6">
                    {language.sustainability_report_download[localeKey]}
                  </p></a>
                </div>
              </div>
            </div>
          </section>
        </section>
      </div>
    </>
  );
};

export default Sustainability;

Sustainability.PageLayout = Main;
