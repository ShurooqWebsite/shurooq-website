import Main from "../layout/Main";
import Image from "next/image";
import { useRouter } from "next/router";
import HerHighness from "../public/imgs/Her-Highness.jpg";
import language from "../components/JSON/locale.json";
const LeadershipHighness = ({ data }) => {
  const router = useRouter();
  const localeKey = router.locale === "en" ? "english" : "arabic";
  return (
    <>
      <section className="px-6 md:px-16 py-10 bg-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_7fr] gap-12 items-start">
          <div>
            <Image alt="" src={HerHighness} />
          </div>
          <div>
            <h2 className="text-2xl font-bold">
              {language.leadership_name[localeKey]}
            </h2>
            <p className="text-black text-opacity-60 text-xl">
              {language.leadership_title[localeKey]} 
            </p>
            <p className="text-black text-opacity-60 text-sm mt-3">
              <div><p className="text-black text-opacity-60 text-sm mt-3">{language.leadership_desc[localeKey][0]}</p></div>
              <div><p className="text-black text-opacity-60 text-sm mt-3">{language.leadership_desc[localeKey][1]}</p></div>
              <div><p className="text-black text-opacity-60 text-sm mt-3">{language.leadership_desc[localeKey][2]}</p></div>
              <div><p className="text-black text-opacity-60 text-sm mt-3">{language.leadership_desc[localeKey][3]}</p></div>
              <div><p className="text-black text-opacity-60 text-sm mt-3">{language.leadership_desc[localeKey][4]}</p></div>
            </p>
          </div>
        </div>
      </section>
    </>
  );
};



export default LeadershipHighness;

LeadershipHighness.PageLayout = Main;
