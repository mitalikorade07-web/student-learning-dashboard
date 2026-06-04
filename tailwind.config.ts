import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#050816',
        surface: '#0a0f24',
        'surface-2': '#0f1535',
        'surface-3': '#141b3d',
        border: 'rgba(99,102,241,0.15)',
        'neon-blue': '#4f8ef7',
        'neon-purple': '#8b5cf6',
        'neon-green': '#22c55e',
        'neon-cyan': '#06b6d4',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #1a1a6e 0%, #3b1fa8 40%, #6d28d9 70%, #7c3aed 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(15,21,53,0.9) 0%, rgba(20,27,61,0.95) 100%)',
        'blue-glow': 'radial-gradient(ellipse at center, rgba(79,142,247,0.15) 0%, transparent 70%)',
        'purple-glow': 'radial-gradient(ellipse at center, rgba(139,92,246,0.15) 0%, transparent 70%)',
      },
      boxShadow: {
        'neon-blue': '0 0 20px rgba(79,142,247,0.3), 0 0 40px rgba(79,142,247,0.1)',
        'neon-purple': '0 0 20px rgba(139,92,246,0.3), 0 0 40px rgba(139,92,246,0.1)',
        'neon-green': '0 0 20px rgba(34,197,94,0.3), 0 0 40px rgba(34,197,94,0.1)',
        'card': '0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.5), 0 0 20px rgba(79,142,247,0.15), inset 0 1px 0 rgba(255,255,255,0.08)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(79,142,247,0.3)' },
          '100%': { boxShadow: '0 0 20px rgba(79,142,247,0.6), 0 0 40px rgba(79,142,247,0.2)' },
        }
      },
    },
  },
  plugins: [],
}

export default config
