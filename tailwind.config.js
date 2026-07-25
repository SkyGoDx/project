/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  corePlugins: {
    aspectRatio: false,
  },
  theme: {
    extend: {
      colors: {
        brand: {
          whatsapp: '#25D366',
          whatsappDark: '#128C7E',
          telegram: '#24A1DE',
          telegramDark: '#17212B',
          neonCyan: '#00F2FE',
          neonEmerald: '#00F5A0',
          violetGlow: '#7B2CBF',
        },
      },
    },
  },
  plugins: [],
};
