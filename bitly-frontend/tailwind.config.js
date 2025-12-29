/** @type {import('tailwindcss').Config} */
export default{
  content: ["./src/**/*.{html,js,jsx}"],
  theme: {
    extend: {
       fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'landing': "url('/landing.png')",
        'landing-mb': "url('/landing-mb.png')",
      },
      
    },
  },
  plugins: [],
}