import type { Config } from 'tailwindcss';

const config: Config = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                background: '#1A1B23',
                foreground: '#FFFFFF',
                primary: '#1A1B23',
                accent: '#161C2A',
                customGray: {
                    600: '#2f2f32',
                    700: '#27272a',
                    800: '#212025',
                    900: '#18181b',
                },
            },
            backgroundColor: {
                default: '#1A1B23',
                background: '#1A1B23',
            },
        },
    },
    plugins: [
        require('tailwind-scrollbar')({ nocompatible: true }),
        require('@tailwindcss/container-queries'),
    ],
};

export default config;
