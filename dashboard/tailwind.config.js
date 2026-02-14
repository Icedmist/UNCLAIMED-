/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { mona:['Mona Sans','Mona Sans Placeholder','sans-serif']},
      colors: {
        cream:'#f5f3ea', lime:'#e0fd72', ink:'#252525',
        pink:'#fedcdd', blue:'#bbdafe', yellow:'#f3ea9a', mint:'#c7f8d9', lavender:'#e2dcfd',
        velox: { 50:'#f0fdfa', 600:'#0d9488', 700:'#0f766e', 900:'#134e4a' }
      }
    }
  },
  plugins: []
}
