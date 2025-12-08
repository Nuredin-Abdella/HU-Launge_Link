/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'coffee-brown': '#6F4E37',
                'cream-white': '#F5F5DC',
                'deep-charcoal': '#333333',
            },
        },
    },
    plugins: [],
}