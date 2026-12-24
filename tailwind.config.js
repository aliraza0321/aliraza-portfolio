/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: {
    colors: { bg:"var(--bg)", surface:"var(--surface)", ink:"var(--text)", muted:"var(--muted)", border:"var(--border)", accent:"var(--accent)", onaccent:"var(--on-accent)", success:"var(--success)" },
    fontFamily: { display:["Sora","sans-serif"], body:["Inter","sans-serif"] },
  } },
  plugins: [],
};
