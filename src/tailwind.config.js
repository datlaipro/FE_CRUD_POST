/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
 safelist: [
  'text-white',
  'text-sm',
  'font-medium',
  'space-x-6',
  'rounded-md',
  {
    pattern: /bg-\[\#1E293B\]/, // ✅ xử lý màu bg dạng custom
  }
],

}
