/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,html}'],
  theme: {
    extend: {
      colors: {
        accent: '#EAB308',
        sand: '#262118',
        'light-primary': '#B91C1C',
        'light-on-primary': '#FFFFFF',
        'light-primary-container': '#7F1D1D',
        'light-on-primary-container': '#FEE2E2',
        'light-secondary': '#92400E',
        'light-on-secondary': '#FFFFFF',
        'light-secondary-container': '#FEF3C7',
        'light-on-secondary-container': '#451A03',
        'light-tertiary': '#1B4332',
        'light-on-tertiary': '#FFFFFF',
        'light-tertiary-container': '#D8F3DC',
        'light-on-tertiary-container': '#081C15',
        'light-background': '#F7F5F0',
        'light-on-background': '#181D19',
        'light-surface': '#F7F5F0',
        'light-surface-container-lowest': '#FFFFFF',
        'light-surface-container-low': '#F1EFE9',
        'light-surface-container': '#EAE7DF',
        'light-surface-container-high': '#E2DFD6',
        'light-surface-container-highest': '#DAD6CC',
        'light-on-surface': '#181D19',
        'light-on-surface-variant': '#414844',
        'light-outline': '#717973',
        'light-outline-variant': '#C1C8C2',
        'dark-primary': '#C92A2A',
        'dark-on-primary': '#FFFFFF',
        'dark-primary-container': '#8B1515',
        'dark-on-primary-container': '#FFE4E4',
        'dark-secondary': '#EAB308',
        'dark-on-secondary': '#1A1200',
        'dark-secondary-container': '#3B2F0B',
        'dark-on-secondary-container': '#FDE68A',
        'dark-tertiary': '#52B788',
        'dark-on-tertiary': '#071E13',
        'dark-tertiary-container': '#1B4332',
        'dark-on-tertiary-container': '#D8F3DC',
        'dark-background': '#0E1410',
        'dark-on-background': '#F4F1EA',
        'dark-surface': '#0E1410',
        'dark-surface-container-lowest': '#141C17',
        'dark-surface-container-low': '#1A241E',
        'dark-surface-container': '#1B2A22',
        'dark-surface-container-high': '#22302A',
        'dark-surface-container-highest': '#2B3830',
        'dark-on-surface': '#F4F1EA',
        'dark-on-surface-variant': '#C4C9C2',
        'dark-outline': '#8B938B',
        'dark-outline-variant': '#334137'
      },
      fontFamily: {
        body: ['Chivo', 'system-ui', 'sans-serif'],
        headline: ['Oswald', 'system-ui', 'sans-serif']
      },
      fontSize: {
        'title-lg': ['1.875rem', { lineHeight: '1.1', fontWeight: '600' }]
      },
      spacing: {
        'gutter-sm': '1rem',
        'gutter-lg': '2rem',
        'gutter-xl': '3rem',
        'page-margin': '1.25rem'
      }
    }
  },
  plugins: []
};