/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0B1F3A',
          dark: '#06101D',
          light: '#143054',
          transparent: 'rgba(11, 31, 58, 0.08)',
        },
        secondary: {
          DEFAULT: '#F4B400',
          dark: '#CF9900',
          light: '#FFC82C',
          transparent: 'rgba(244, 180, 0, 0.08)',
        },
        accent: {
          DEFAULT: '#2E7D32',
          dark: '#1E5221',
          light: '#45A049',
          transparent: 'rgba(46, 125, 50, 0.08)',
        },
        success: '#16A34A',
        muted: '#6B7280',
        premiumBg: '#FAFAF8',
        darkText: '#111827',
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        button: '14px',
        card: '16px',
        section: '24px',
      },
      spacing: {
        '18': '4.5rem',  // 72px (Mobile section spacing)
        '22.5': '5.625rem', // 90px (Tablet section spacing)
        '30': '7.5rem',  // 120px (Desktop section spacing)
      },
      maxWidth: {
        'site': '1400px',
      },
      boxShadow: {
        premium: '0 4px 20px -2px rgba(11, 31, 58, 0.04), 0 2px 8px -1px rgba(11, 31, 58, 0.02)',
        premiumHover: '0 20px 40px -15px rgba(11, 31, 58, 0.08), 0 10px 20px -10px rgba(11, 31, 58, 0.04)',
        glass: '0 8px 32px 0 rgba(11, 31, 58, 0.06)',
      }
    },
  },
  plugins: [],
}
