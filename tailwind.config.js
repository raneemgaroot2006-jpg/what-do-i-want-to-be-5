/** Colors come from CSS variables so ONE class toggle (html.hc) or ONE attribute
 *  (data-theme) re-skins the whole app: blue / purple / high-contrast. */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: v('brand'),
        brandDark: v('brand-dark'),
        soft: v('soft'),
        bg: v('bg'),
        card: v('card'),
        fg: v('fg'),
        muted: v('muted'),
        line: v('line'),
        danger: v('danger'),
        ok: v('ok'),
        onBrand: v('on-brand'),
      },
      keyframes: {
        pop: { '0%': { opacity: 0, transform: 'translateY(6px)' }, '100%': { opacity: 1, transform: 'none' } },
      },
      animation: { pop: 'pop .25s ease-out' },
    },
  },
  plugins: [],
};
