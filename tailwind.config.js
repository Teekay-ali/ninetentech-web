import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.vue',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                'cyan': {
                    DEFAULT: '#00D9FF',
                    50: '#E5F9FF',
                    100: '#CCF4FF',
                    200: '#99E9FF',
                    300: '#66DEFF',
                    400: '#33D3FF',
                    500: '#00D9FF',
                    600: '#00AED9',
                    700: '#0083A3',
                    800: '#00586D',
                    900: '#002D37',
                },
                'gold': {
                    DEFAULT: '#D4AF37',
                    50: '#FAF8F0',
                    100: '#F5F0DB',
                    200: '#EBE0B8',
                    300: '#E0D094',
                    400: '#D6C071',
                    500: '#D4AF37',
                    600: '#B8962E',
                    700: '#9C7D25',
                    800: '#80651D',
                    900: '#644C14',
                }
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
            },
            animation: {
                'float': 'float 6s ease-in-out infinite',
                'glow': 'glow 2s ease-in-out infinite alternate',
                'gradient': 'gradient 8s linear infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                glow: {
                    'from': {
                        'box-shadow': '0 0 20px rgba(0, 217, 255, 0.2), 0 0 40px rgba(0, 217, 255, 0.1)',
                    },
                    'to': {
                        'box-shadow': '0 0 30px rgba(0, 217, 255, 0.4), 0 0 60px rgba(0, 217, 255, 0.2)',
                    },
                },
                gradient: {
                    '0%, 100%': {
                        'background-size': '200% 200%',
                        'background-position': 'left center'
                    },
                    '50%': {
                        'background-size': '200% 200%',
                        'background-position': 'right center'
                    },
                },
            },
            backdropBlur: {
                xs: '2px',
            },
        },
    },

    plugins: [forms],
};