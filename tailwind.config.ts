import type { Config } from 'tailwindcss';
const config: Config = { content: ['./src/**/*.{ts,tsx}'], theme: { extend: { colors: { ink: '#192a25', muted: '#78837d', canvas: '#f6f7f3', green: '#237b5c', lime: '#d8f277' }, fontFamily: { sans: ['var(--font-inter)', 'sans-serif'] } } }, plugins: [] };
export default config;
