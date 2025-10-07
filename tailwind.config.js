/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Base
        dark: "#0a0a0f", // fundo principal bem escuro
        midnight: "#111122", // variação para seções
        // Neons
        neonBlue: "#3b82f6", // azul neon vibrante
        neonPurple: "#a855f7", // roxo neon
        neonPink: "#ec4899", // rosa neon para detalhes
        neonCyan: "#06b6d4", // ciano neon
        // Complementos
        light: "#f5f5f5", // textos claros
        muted: "#9ca3af", // textos secundários
      },
    },
  },
  plugins: [],
};
