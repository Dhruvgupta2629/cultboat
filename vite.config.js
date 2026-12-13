import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' lets the same build run on Vercel, Netlify and GitHub Pages
export default defineConfig({ base: './', plugins: [react(), tailwindcss()] })
