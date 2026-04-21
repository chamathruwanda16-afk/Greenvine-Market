// tailwind.config.js
module.exports = {
  content: ["./*.html"],
  darkMode: 'class', // Enable dark mode using class strategy
  theme: {
    extend: {
      colors: {
        primary: '#34D399',
        secondary: '#059669',
        accent: '#F97316',
        darkBg: '#1F2937',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      },
    },
  },
  plugins: [],
}


