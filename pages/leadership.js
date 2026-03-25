import Main from "../layout/Main";
import Image from "next/image";

const Leadership = ({ data }) => {
  return (
    <>
      <section className="px-6 md:px-16 py-10 bg-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_7fr] gap-12 items-start">
          <div>
            {
              <Image
                layout="responsive"
                src={`${process.env.baseURL}${data.data[0].attributes.LeaderPhoto.data.attributes.url}`}
                alt="Her Highness Sheikha Bodour bint Sultan Al Qasimi"
                width={2832}
                height={4256}
                className="w-full h-full"
              />
            }
          </div>
          <div>
            <h2 className="text-2xl font-bold">
              {data.data[0].attributes.leaderTitle}
            </h2>
            <p className="text-black text-opacity-60 text-xl">
              {data.data[0].attributes.leaderDesc}
            </p>
            
            <p className="text-black text-opacity-60 text-sm mt-3">
              <div
                    className="description"
                    dangerouslySetInnerHTML={{ __html: data.data[0].attributes.description }}
                  ></div>              
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export async function getServerSideProps(context) {
  const { locale } = context;
  const res = await fetch(
    `${process.env.baseURL}/api/leaderships?locale=${locale}&populate=*`
  );
  const data = await res.json();
  return {
    props: { key: Math.random(), data },
  };
}

export default Leadership;

Leadership.PageLayout = Main;
