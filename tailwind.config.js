// ═══════════════════════════════════════════════════════════
// tailwind.config.js — this is ryad (هذا رياض)
// "The Riad Courtyard" Brand Design Tokens
// ═══════════════════════════════════════════════════════════

tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Tenor Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        'arabic-display': ['"Reem Kufi"', 'sans-serif'],
        arabic: ['"IBM Plex Sans Arabic"', 'sans-serif'],
        'arabic-serif': ['"Amiri"', 'Georgia', 'serif'],
      },
      colors: {
        obsidian: {
          DEFAULT: '#141413',
          surface: '#191917',
          elevated: '#1E1D1B',
          hover: '#252421',
          border: '#2F2C27',
        },
        ivory: {
          DEFAULT: '#F4EFE6',
          surface: '#FAF7F1',
          secondary: '#EBE4D8',
          border: '#D8CFC0',
        },
        gold: {
          champagne: '#C8A566',
          'champagne-hover': '#D5B67C',
          burnished: '#9A783C',
          'burnished-hover': '#836530',
        },
        accent: {
          DEFAULT: '#C8A566',
          hover: '#D5B67C',
          light: '#9A783C',
          glow: 'rgba(200, 165, 102, 0.14)',
        },
      },
      borderRadius: {
        card: '0.75rem',
        pill: '9999px',
        btn: '0.5rem',
      },
      spacing: {
        section: '5.5rem',
        'section-mobile': '3.5rem',
      },
      letterSpacing: {
        label: '0.16em',
        wordmark: '0.2em',
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        'pulse-soft': 'pulse 2.2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
};
