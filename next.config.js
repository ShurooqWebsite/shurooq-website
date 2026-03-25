
module.exports = {
  reactStrictMode: true,
  images: {
    domains: ["cms.shurooq.gov.ae"],
    minimumCacheTTL: 600,
  },
  async redirects() {
    return [
      {
        source: "/invest-in-sharjah/:slug*",
        destination: "/initiatives/invest-in-sharjah",
        permanent: true,
      },
      {
        source: "/about-shurooq/:slug*",
        destination: "/about-us",
        permanent: true,
      },
      {
        source: "/leaderships/:slug*",
        destination: "/leadership",
        permanent: true,
      },
      {
        source: "/project/:slug*",
        destination: "/portfolio",
        permanent: true,
      },
      {
        source: "/business-opportunities/:slug*",
        destination: "/portfolio",
        permanent: true,
      },
      {
        source: "/contactus/:slug*",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/media/:slug*",
        destination: "/news",
        permanent: true,
      },
    ];
  },
  env: {
    baseURL: "https://cms.shurooq.gov.ae",
    jot_API_KEY: "9422ba824a734d1771861a6cf0f704f7",
    jot_FORM_ID: "221363225287454",
    subscribe_API_KEY:
      "16076A75DDB4F6B235A43AFB9E4EB90DE216C9E8E5520233F393917C6605B3E5488051D98AFE616345F7A46771B59A64",
    twitter_BEARER_TOKEN:
      "AAAAAAAAAAAAAAAAAAAAANSBGwEAAAAAu4VceEERWzjrT5QVqVHjUm%2BR1lE%3DP2UwZ3ikUAJkpMHv4BUnk0mLokvJIJJ0Q6FRL9mz6H1xjUh3vq",
  },
  i18n: {
    locales: ["en", "ar"],
    defaultLocale: "en",
  },
};
