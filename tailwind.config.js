/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'safety-safe': '#22c55e',
                'safety-caution': '#eab308',
                'safety-danger': '#ef4444',
                'neutral-surface': '#f8fafc'
            }
        },
    },
    plugins: [],
}
