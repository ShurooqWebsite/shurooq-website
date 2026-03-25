import NewsPage from "../../../components/NewsPage";
import Main from "../../../layout/Main";

const News = ({ news }) => {
  return <NewsPage news={news} />;
};

export async function getServerSideProps(context) {
  const { locale, query } = context;
  const res = await fetch(
    `${process.env.baseURL}/api/news-updates?pagination[start]=${query.id}&pagination[limit]=10&locale=${locale}&populate=*`
  );
  const news = await res.json();
  return {
    props: { key: Math.random(), news },
  };
}

export default News;

News.PageLayout = Main;
