/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    screens: {
      lg: '1920px',
      md: '1440px',
      sm: '1024px',
      tb: '768px'
    },
    extend: {
      colors: {
        back: "#02081f",
        back_lite: "#020a2a",
        text_accent:"#304ffe",
        text_primary: "#FFFFFF",
        logo_gradient_from: "#F8BD07",
        logo_gradient_to: "#FFEA00",
        hover_button: "#304ffe",
        header_gradient: "linear-gradient(180deg, rgba(2,8,31,1) 0%, rgba(170,188,255,1))"
      }
    },
  },
  plugins: [
    // eslint-disable-next-line no-undef
    require('tailwindcss-animated'),
  ],
}

