import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import flowbiteReact from "flowbite-react/plugin/vite";

export default defineConfig({
  server:{
    proxy:{
      '/api':{
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
        secure: false,}
    },
  },
  plugins: [
    tailwindcss(),
    flowbiteReact()
  ],
})