/**
 * Varunam Design System Tokens
 * Grounded in disciplined academic excellence with subtle Navy-inspired heritage.
 */

export const colors = {
  // Deep Ocean Navy - Represents calm authority, focus, and structural discipline
  navy: {
    950: '#06121E', // Deepest ocean backdrop & dark card containers
    900: '#0B1B2D', // Primary navbar & primary button background
    850: '#0E2137', // Elevated dark surface
    800: '#122841', // Card borders & secondary dark surfaces
    700: '#1B385B', // Dark interactive hover states
    600: '#264D7A', // Muted dark borders
    500: '#346399', // Secondary accent
  },

  // Maritime / Lighter Blue - Represents clarity, learning, and student progress
  maritime: {
    600: '#1D5A8E',
    500: '#2A72B2', // Secondary focal accents
    400: '#4A8ECE',
    300: '#7EAFDE',
    100: '#E5F0FA', // Light tint for educational emphasis
    50: '#F2F7FD',
  },

  // Muted Brass Gold - Inspired by navigation compasses & precision instruments
  gold: {
    700: '#876313', // High-contrast brass text on light backgrounds
    600: '#A67D1E',
    500: '#C59B27', // Primary brass gold emblem & highlight tone
    400: '#D9B244', // Interactive hover state
    300: '#E7C873',
    200: '#F1DC9F',
    100: '#F9F2DD', // Subtle brass tag background
    50: '#FCF9F0',
  },

  // Warm White & Sail Canvas - Approachable, warm, and inviting for students & parents
  warm: {
    900: '#24201A', // Dark warm text
    800: '#3C362F',
    700: '#5A5248',
    600: '#7B7164', // Secondary muted text on light surfaces
    500: '#A39889',
    400: '#C8BEB1',
    300: '#DFD7CB', // Subtle borders
    200: '#EDE7DC', // Card borders & hairline dividers
    100: '#FAF7F2', // Primary site canvas background
    50: '#FCFAF7',  // Card surface
    white: '#FFFFFF',
  },

  // Semantic Text Tokens (Ensuring AAA / AA accessibility contrast)
  text: {
    primaryLight: '#081422', // > 13:1 on warm.100
    secondaryLight: '#475569', // > 5.5:1 on warm.100
    primaryDark: '#FCFAF7',   // > 14:1 on navy.950
    secondaryDark: '#94A3B8', // > 6:1 on navy.950
    brassAccent: '#C59B27',
  },
} as const;

export const typography = {
  fonts: {
    display: "'Outfit', 'Cabinet Grotesk', -apple-system, BlinkMacSystemFont, sans-serif",
    sans: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    mono: "'JetBrains Mono', 'SF Mono', Consolas, monospace",
  },
  weights: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    black: 800,
  },
} as const;

export const shadows = {
  subtle: '0 1px 3px 0 rgba(6, 18, 30, 0.05), 0 1px 2px -1px rgba(6, 18, 30, 0.04)',
  card: '0 4px 20px -2px rgba(6, 18, 30, 0.06), 0 2px 6px -1px rgba(6, 18, 30, 0.03)',
  elevated: '0 12px 32px -4px rgba(6, 18, 30, 0.12), 0 4px 12px -2px rgba(6, 18, 30, 0.06)',
  brassGlow: '0 0 20px -2px rgba(197, 155, 39, 0.25)',
} as const;

export const motionTokens = {
  easing: {
    standard: [0.16, 1, 0.3, 1] as const, // Spring-like easeOut
    sharp: [0.4, 0, 0.2, 1] as const,
  },
  duration: {
    instant: 0.1,
    fast: 0.2,
    base: 0.3,
    slow: 0.5,
  },
} as const;
