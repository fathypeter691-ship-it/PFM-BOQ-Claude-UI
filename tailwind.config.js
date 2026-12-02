export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { navy: { DEFAULT: '#12284c', 700: '#1b3866', 800: '#0e1f3c' }, sel: '#dbe8fb', ws: '#f3f1ee', ok: '#1f8a4c', warn: '#d9822b', calc: '#eef2f7' },
    fontFamily: { sans: ['Cairo', 'IBM Plex Sans Arabic', 'Segoe UI', 'sans-serif'] }
  } },
  plugins: []
}
