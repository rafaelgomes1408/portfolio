/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,tsx,md,mdx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter','ui-sans-serif','system-ui','Segoe UI','Roboto','Helvetica Neue','Arial','Noto Sans'] },
      colors: {
        brand: { 50:'#e6f7ff',100:'#b3ecff',200:'#80e1ff',300:'#4dd6ff',400:'#1acbff',500:'#00b2e6',600:'#008bb4',700:'#006382',800:'#003b50',900:'#00131f' }
      },
      boxShadow: {
        'glow': '0 0 0 3px rgba(14,165,233,0.15), 0 10px 30px rgba(2,6,23,0.2)',
      }
    }
  },
  darkMode: 'class',
  plugins: []
};
