export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#6366f1',
        brandLight: '#818cf8',
        brandPurple: '#a855f7',
        brandDark: '#4f46e5',
      },
      boxShadow: {
        neon: '0 0 60px rgba(99, 102, 241, 0.25)',
        'neon-lg': '0 0 80px rgba(168, 85, 247, 0.2)',
        card: '0 20px 60px rgba(0, 0, 0, 0.3)',
        'card-hover': '0 30px 80px rgba(99, 102, 241, 0.15)',
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '24px',
        '2xl': '40px',
      },
      animation: {
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'slide-in': 'slide-in 0.6s ease-out',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 60px rgba(99, 102, 241, 0.2)' },
          '50%': { boxShadow: '0 0 100px rgba(168, 85, 247, 0.3)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'slide-in': {
          'from': { opacity: '0', transform: 'translateY(20px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
