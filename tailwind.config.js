/** @type {import('tailwindcss').Config} */
export default {
  // CLAVE: El contenido es donde Tailwind busca las clases
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  // CLAVE: Aseguramos que el tema por defecto esté disponible (colores, fuentes, etc.)
  theme: {
    extend: {},
  },
  plugins: [],
}