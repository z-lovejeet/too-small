import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/too-small/',
  plugins: [react(), VitePWA({
    registerType:'autoUpdate',
    manifest:{name:'Too Small?',short_name:'Too Small?',theme_color:'#13235B',background_color:'#FFFFFF',display:'standalone',icons:[{src:'ring.svg',sizes:'any',type:'image/svg+xml'}]},
    workbox:{globPatterns:['**/*.{js,css,html,woff2,svg,txt}'],navigateFallback:'index.html',clientsClaim:true},
  })],
})
