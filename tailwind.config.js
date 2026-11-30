/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gpay: {
          primary: '#0b57d0',
          'primary-hover': '#0842a0',
          'primary-container': '#d3e3fd',
          'on-primary-container': '#041e49',
          surface: '#ffffff',
          'surface-container': '#f0f4f9',
          'surface-container-low': '#f8fafd',
          'surface-container-high': '#e9eef6',
          outline: '#747775',
          'outline-variant': '#c4c7c5',
          'text-primary': '#1f1f1f',
          'text-secondary': '#444746',
          'text-tertiary': '#727775',
          green: '#137333',
          'green-container': '#c4eed0',
          red: '#b3261e',
          'red-container': '#f9dedc',
          yellow: '#e37400',
        }
      },
      fontFamily: {
        sans: ['"Google Sans"', '"Google Sans Text"', '"Product Sans"', 'Roboto', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      borderRadius: {
        'm3-sm': '8px',
        'm3-md': '12px',
        'm3-lg': '16px',
        'm3-xl': '24px',
        'm3-full': '9999px',
      }
    },
  },
  plugins: [],
}
