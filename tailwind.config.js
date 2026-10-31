/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#4f46e5', // from primary-container, used for buttons
          dark: '#3525cd',
        },
        surface: {
          DEFAULT: '#f9fafb', // The design system mentions #F9FAFB for main background
          white: '#ffffff',
          dim: '#d9dadb',
          container: '#edeeef',
          'container-low': '#f3f4f5',
          'container-high': '#e7e8e9',
          'container-highest': '#e1e3e4',
        },
        onSurface: {
          DEFAULT: '#111827', // The design system text says "Near-black (#111827)"
          variant: '#464555',
          muted: '#6B7280',
        },
        border: {
          DEFAULT: '#E5E7EB',
          subtle: '#E5E7EB',
          strong: '#777587', // outline
        },
        status: {
          success: '#10B981',
          warning: '#F59E0B',
          error: '#F43F5E',
        }
      },
      spacing: {
        'base': '8px',
        'page': '32px',
      },
      borderRadius: {
        'soft': '6px',
        'card': '8px',
      },
      boxShadow: {
        'stripe': '0 10px 40px -10px rgba(0,0,0,0.06), 0 4px 6px -4px rgba(0,0,0,0.02)',
      }
    },
  },
  plugins: [],
}
