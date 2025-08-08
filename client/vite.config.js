// vite.config.js
// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // No need for @tailwindcss/vite
// export default defineConfig({
//   plugins: [react()]
// })



// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [
//     "./src/**/*.{js,jsx,ts,tsx}",
//   ],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }


/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html", // if using Vite
    "./src/**/*.{js,ts,jsx,tsx}", // scans all React components
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
