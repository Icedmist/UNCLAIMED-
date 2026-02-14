/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        velox: { 50:'#f0fdfa', 600:'#0d9488', 700:'#0f766e', 900:'#134e4a' }
      }
    }
  },
  plugins: []
}
