/** @type {import('tailwindcss').Config} */
const colors = require('tailwindcss/colors');

// Tema biru-putih: semua warna aksen dekoratif (ungu, fuchsia, pink, oranye,
// indigo) dipetakan ke biru supaya tampilan seragam. Warna status tetap:
// emerald = berhasil, amber = peringatan, rose = bahaya/hapus.
const brand = colors.blue;

export default {
  content: ['./index.html', './src/client/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        indigo: brand,
        violet: brand,
        purple: brand,
        fuchsia: brand,
        pink: brand,
        orange: brand,
        gray: colors.slate,
        // Khusus tombol jawaban Live Quiz: tetap butuh 5 warna yang berbeda.
        quiz: colors.purple,
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      fontWeight: {
        // Bobot "black"/"extrabold" terlalu tebal untuk kesan profesional.
        extrabold: '700',
        black: '700',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
