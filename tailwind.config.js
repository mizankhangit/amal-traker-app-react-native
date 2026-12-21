/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border) / <alpha-value>)',
        input: 'hsl(var(--input) / <alpha-value>)',
        ring: 'hsl(var(--ring) / <alpha-value>)',
        background: 'hsl(var(--background) / <alpha-value>)',
        foreground: 'hsl(var(--foreground) / <alpha-value>)',
        primary: {
          DEFAULT: 'hsl(var(--primary) / <alpha-value>)',
          foreground: 'hsl(var(--primary-foreground) / <alpha-value>)',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary) / <alpha-value>)',
          foreground: 'hsl(var(--secondary-foreground) / <alpha-value>)',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted) / <alpha-value>)',
          foreground: 'hsl(var(--muted-foreground) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent) / <alpha-value>)',
          foreground: 'hsl(var(--accent-foreground) / <alpha-value>)',
        },
        gold: {
          DEFAULT: 'hsl(var(--gold) / <alpha-value>)',
          foreground: 'hsl(var(--gold-foreground) / <alpha-value>)',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive) / <alpha-value>)',
          foreground: 'hsl(var(--destructive-foreground) / <alpha-value>)',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover) / <alpha-value>)',
          foreground: 'hsl(var(--popover-foreground) / <alpha-value>)',
        },
        card: {
          DEFAULT: 'hsl(var(--card) / <alpha-value>)',
          foreground: 'hsl(var(--card-foreground) / <alpha-value>)',
        },
        status: {
          jamat: 'hsl(var(--status-jamat) / <alpha-value>)',
          performed: 'hsl(var(--status-performed) / <alpha-value>)',
          qaza: 'hsl(var(--status-qaza) / <alpha-value>)',
          missed: 'hsl(var(--status-missed) / <alpha-value>)',
        },
      },
      borderRadius: {
        card: 'var(--radius-card)',
        control: 'var(--radius-control)',
        pill: 'var(--radius-pill)',
      },
      spacing: {
        screen: 'var(--space-screen)',
        section: 'var(--space-section)',
        card: 'var(--space-card)',
        'row-gap': 'var(--space-row-gap)',
      },
      fontFamily: {
        'ui-regular': ['HindSiliguri_400Regular'],
        'ui-medium': ['HindSiliguri_500Medium'],
        'ui-semibold': ['HindSiliguri_600SemiBold'],
        'ui-bold': ['HindSiliguri_700Bold'],
      },
      fontSize: {
        display: ['56px', { lineHeight: '68px' }],
        title: ['26px', { lineHeight: '36px' }],
        section: ['18px', { lineHeight: '28px' }],
        'card-title': ['16px', { lineHeight: '25px' }],
        body: ['15px', { lineHeight: '24px' }],
        caption: ['12px', { lineHeight: '19px' }],
      },
      minHeight: {
        touch: '44px',
        control: '48px',
      },
      minWidth: {
        touch: '44px',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
