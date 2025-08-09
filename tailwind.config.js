/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}', // For Next.js App Router
    // Or if using the `src` directory:
    // './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Customize or extend Tailwind's default theme here
      // Example:
      // colors: {
      //   'custom-blue': '#007bff',
      // },
      // spacing: {
      //   '128': '32rem',
      // },
      fontFamily:{
        sans:["Poppins","sans-serif"]
      },
      gridTemplateColumns:{
        '70/30':'70% 28%,'
      }
    },
  },
  plugins: [
    // Add any Tailwind CSS plugins here
    // Example: require('@tailwindcss/typography'),
  ],
};