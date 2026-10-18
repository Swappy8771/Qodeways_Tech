/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    // ── Container ──────────────────────────────────────────────────────────
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1.5rem',
        lg: '2rem',
        xl: '2.5rem',
        '2xl': '3rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1400px',
      },
    },

    extend: {
      // ── Brand Colors ─────────────────────────────────────────────────────
      colors: {
        brand: {
          purple: '#1a7fe8',
          pink:   '#e30ce4',
          blue:   '#1fb2f3',
          sky:    '#38d1ff',
          violet: '#7243f4',
        },

        primary: {
          DEFAULT: '#1a7fe8',
          50:  '#f2ecfd',
          100: '#e2d3fb',
          200: '#c4a7f7',
          300: '#7cc0ff',
          400: '#8752f0',
          500: '#1a7fe8',
          600: '#4e12c8',
          700: '#3d0ea0',
          800: '#2d0a78',
          900: '#1c0650',
        },

        secondary: {
          DEFAULT: '#7243f4',
          50:  '#f3ecfe',
          100: '#e3d1fd',
          200: '#c6a3fb',
          300: '#aa75f9',
          400: '#9757f7',
          500: '#7243f4',
          600: '#6d2fd2',
          700: '#5523ae',
          800: '#3e198a',
          900: '#270f66',
        },

        accent: {
          pink:   '#e30ce4',
          'pink-light': '#f05ef1',
          'pink-dark':  '#b80dbb',
          sky:    '#38d1ff',
          'sky-light':  '#6fd8fd',
          'sky-dark':   '#0ab8f0',
          blue:   '#1fb2f3',
          'blue-light': '#85c3e0',
          'blue-dark':  '#3990bc',
        },

        surface: {
          DEFAULT:  '#ffffff',
          50:       '#f8f7ff',
          100:      '#f0eeff',
          dark:     '#0d0a1a',
          'dark-2': '#13102a',
          'dark-3': '#1a1635',
        },

        muted: {
          DEFAULT: '#6b7280',
          dark:    '#9ca3af',
        },
      },

      // ── Typography ───────────────────────────────────────────────────────
      fontFamily: {
        sans:    ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Fira Code', 'monospace'],
      },

      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '1rem' }],
        '8xl': ['6rem',     { lineHeight: '6.5rem' }],
        '9xl': ['8rem',     { lineHeight: '8.5rem' }],
      },

      // ── Spacing ──────────────────────────────────────────────────────────
      spacing: {
        '4.5': '1.125rem',
        '13':  '3.25rem',
        '15':  '3.75rem',
        '18':  '4.5rem',
        '22':  '5.5rem',
        '26':  '6.5rem',
        '30':  '7.5rem',
        '100': '25rem',
        '112': '28rem',
        '128': '32rem',
      },

      // ── Border Radius ─────────────────────────────────────────────────────
      borderRadius: {
        xs:    '0.25rem',
        md:    '0.625rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
      },

      // ── Shadows ───────────────────────────────────────────────────────────
      boxShadow: {
        xs:           '0 1px 2px 0 rgb(0 0 0 / 0.04)',
        glow:         '0 0 20px 4px rgb(26 127 232 / 0.30)',
        'glow-pink':  '0 0 20px 4px rgb(227 12 228 / 0.30)',
        'glow-sky':   '0 0 20px 4px rgb(56 209 255 / 0.30)',
        card:         '0 2px 8px 0 rgb(0 0 0 / 0.06), 0 0 1px 0 rgb(0 0 0 / 0.06)',
        'card-hover': '0 8px 24px 0 rgb(26 127 232 / 0.12), 0 0 1px 0 rgb(0 0 0 / 0.06)',
      },

      // ── Gradients ─────────────────────────────────────────────────────────
      backgroundImage: {
        'gradient-primary':     'linear-gradient(135deg, #1a7fe8 0%, #7243f4 100%)',
        'gradient-hero':        'linear-gradient(135deg, #1a7fe8 0%, #e30ce4 100%)',
        'gradient-sky':         'linear-gradient(135deg, #1fb2f3 0%, #38d1ff 100%)',
        'gradient-spectrum':    'linear-gradient(135deg, #1a7fe8 0%, #7243f4 30%, #e30ce4 60%, #38d1ff 100%)',
        'gradient-surface':     'linear-gradient(180deg, #f8f7ff 0%, #ffffff 100%)',
        'gradient-surface-dark':'linear-gradient(180deg, #0d0a1a 0%, #13102a 100%)',
        'gradient-mesh':        'radial-gradient(at 20% 25%, rgb(26 127 232 / 0.20) 0px, transparent 50%), radial-gradient(at 80% 0%, rgb(227 12 228 / 0.20) 0px, transparent 50%), radial-gradient(at 60% 80%, rgb(56 209 255 / 0.15) 0px, transparent 50%)',
        'gradient-animate':     'linear-gradient(270deg, #1a7fe8, #7243f4, #e30ce4, #38d1ff, #1fb2f3)',
        'gradient-card':        'linear-gradient(135deg, rgb(26 127 232 / 0.06) 0%, rgb(114 67 244 / 0.06) 100%)',
        'gradient-card-dark':   'linear-gradient(135deg, rgb(26 127 232 / 0.15) 0%, rgb(114 67 244 / 0.10) 100%)',
        'shimmer-gradient':     'linear-gradient(90deg, transparent 0%, rgb(255 255 255 / 0.40) 50%, transparent 100%)',
      },

      backgroundSize: {
        '200': '200% 200%',
        '400': '400% 400%',
      },

      // ── Keyframes & Animations ───────────────────────────────────────────
      keyframes: {
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-in-up': {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-down': {
          '0%':   { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-up': {
          '0%':   { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',    opacity: '1' },
        },
        'slide-in-right': {
          '0%':   { transform: 'translateX(40px)', opacity: '0' },
          '100%': { transform: 'translateX(0)',    opacity: '1' },
        },
        'scale-in': {
          '0%':   { transform: 'scale(0.93)', opacity: '0' },
          '100%': { transform: 'scale(1)',    opacity: '1' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%':      { backgroundPosition: '100% 50%' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 10px 2px rgb(26 127 232 / 0.20)' },
          '50%':      { boxShadow: '0 0 28px 6px rgb(26 127 232 / 0.45)' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition:  '1000px 0' },
        },
        'spin-slow': {
          '0%':   { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'border-spin': {
          '0%':   { backgroundPosition: '0% 0%' },
          '100%': { backgroundPosition: '400% 0%' },
        },
      },

      animation: {
        'fade-in':        'fade-in 0.5s ease-out both',
        'fade-in-up':     'fade-in-up 0.6s ease-out both',
        'fade-in-down':   'fade-in-down 0.6s ease-out both',
        'slide-up':       'slide-up 0.6s cubic-bezier(0.16,1,0.3,1) both',
        'slide-in-right': 'slide-in-right 0.6s cubic-bezier(0.16,1,0.3,1) both',
        'scale-in':       'scale-in 0.4s cubic-bezier(0.16,1,0.3,1) both',
        'gradient':       'gradient-shift 6s ease infinite',
        'float':          'float 3s ease-in-out infinite',
        'pulse-glow':     'pulse-glow 2s ease-in-out infinite',
        'shimmer':        'shimmer 2s linear infinite',
        'spin-slow':      'spin-slow 8s linear infinite',
        'border-spin':    'border-spin 4s linear infinite',
      },

      transitionTimingFunction: {
        'bounce-in': 'cubic-bezier(0.16, 1, 0.3, 1)',
        smooth:      'cubic-bezier(0.4, 0, 0.2, 1)',
      },

      transitionDuration: {
        '250': '250ms',
        '350': '350ms',
        '400': '400ms',
      },

      zIndex: {
        dropdown: '1000',
        sticky:   '1020',
        fixed:    '1030',
        overlay:  '1040',
        modal:    '1050',
        popover:  '1060',
        toast:    '1070',
        tooltip:  '1080',
      },
    },
  },

  plugins: [],
};
