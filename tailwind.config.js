// moviemania-frontend/tailwind.config.js

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Elegant & Colorful Palette
      colors: {
        'gradient-start': '#E0E8F9',   // Pale Lavender
        'gradient-end': '#D1E6E4',     // Soft Mint
        'card-glass': 'rgba(240, 255, 255, 0.85)', // Mint Cream Translucent
        'primary-deep': '#3A405A',     // Deep Indigo (Primary text/elements)
        'accent-coral': '#FF6B6B',     // Vibrant Coral (Action/Accent color)
        'dark-text': '#2C3E50',        // Deep Charcoal for readability
        'light-gray': '#95A5A6',       // Soft grey for secondary text
        'star-gold': '#FFD700',
      },
      // Elegant Serif for Headings, Clean Sans-serif for Body
      fontFamily: {
        'heading': ['"Playfair Display"', 'serif'], // Classic, elegant heading font
        'body': ['"Inter"', 'sans-serif'],          // Clean, modern body text
      },
      // Soft, refined shadow
      boxShadow: {
        'aesthetic': '0 10px 30px rgba(58, 64, 90, 0.15)',
        'float': '0 15px 40px rgba(255, 107, 107, 0.3)', // Coral focus shadow
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'), 
  ],
}