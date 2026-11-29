const { colors } = require('@/app/Component/theme/tokens');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: colors.navy,
        maritime: colors.maritime,
        gold: colors.gold,
        warm: colors.warm,
        text: colors.text,
      },
      fontFamily: {
        poppins: ['var(--font-poppins)', 'sans-serif'],
        montserrat: ['var(--font-montserrat)', 'sans-serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
        lato: ['var(--font-lato)', 'sans-serif'],
        oswald: ['var(--font-oswald)', 'sans-serif'],
        roboto: ['var(--font-roboto)', 'sans-serif'],
        orbitron: ['var(--font-orbitron)', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Cabinet Grotesk', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'SF Mono', 'Consolas', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(6, 18, 30, 0.05), 0 1px 2px -1px rgba(6, 18, 30, 0.04)',
        'card': '0 4px 20px -2px rgba(6, 18, 30, 0.06), 0 2px 6px -1px rgba(6, 18, 30, 0.03)',
        'elevated': '0 12px 32px -4px rgba(6, 18, 30, 0.12), 0 4px 12px -2px rgba(6, 18, 30, 0.06)',
        'brass-glow': '0 0 20px -2px rgba(197, 155, 39, 0.25)',
      },
    },
  },
  plugins: [],
}
