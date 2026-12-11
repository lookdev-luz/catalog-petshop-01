// @ts-check
import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import tailwindcss from '@tailwindcss/vite';

// Geração estática padrão (output: 'static'), sem SSR, sem adaptador.
// Tailwind CSS v4 é integrado pelo plugin oficial do Vite, que o Astro usa nativamente.
export default defineConfig({
  // Defina SITE_URL no ambiente de publicação para gerar URLs absolutas (Open Graph e canonical).
  site: process.env.SITE_URL ?? 'http://localhost:4321',
  output: 'static',
  integrations: [vue()],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
