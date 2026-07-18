/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Fikra 2Code brand colors - bright, playful, kid-friendly
        'fikra-blue': '#4F8CFF',
        'fikra-teal': '#2ECCB5',
        'fikra-orange': '#FF9F43',
        'fikra-coral': '#FF6B6B',
        'fikra-purple': '#9B59B6',
        'fikra-yellow': '#F1C40F',
        'soft-cream': '#FFF8F0',
        'soft-blue': '#E8F4FD',
        'soft-teal': '#E8FAF5',
      },
      fontFamily: {
        'display': ['system-ui', 'sans-serif'],
        'body': ['system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1.25rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        'soft': '0 8px 30px rgba(79, 140, 255, 0.12)',
        'card': '0 4px 20px rgba(0,0,0,0.05)',
      }
    }
  },
  plugins: [],
}
