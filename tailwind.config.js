module.exports = {
  mode: "jit",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    fontSize: {
      xs: ".75rem",
      sm: ".875rem",
      tiny: ".9375rem",
      base: "1rem",
      lg: "1.125rem",
      xl: "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem",
      "5xl": "3rem",
      "6xl": "4rem",
      "7xl": "5rem",
      "theme-h1": "5.25rem",
      "theme-h2": "4rem",
      "theme-h3": "3rem",
      "theme-h4": "2.5rem",
      "theme-h5": "2.25rem",
      "theme-h6": "1.5rem",
      "theme-h7": "1.125rem",
      "theme-p": "1rem",
      "theme-small": "0.875rem",
      "theme-xsmall": "0.720rem",
      "theme-xxsmall": "0.625rem",
    },
    borderRadius: {
      DEFAULT: "0.438rem",
      full: "50%",
    },
    extend: {
      colors: {
        "theme-primary": "#ffb71b",
        "nav-link": "#5F6062",
      },
      screens: {
        "2xl": "1660px",
        "3xl": "1990px",
      },
    },
  },
  plugins: [],
};
