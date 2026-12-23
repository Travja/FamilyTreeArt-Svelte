import { sveltekit } from '@sveltejs/kit/vite';
import staticAdapter from '@sveltejs/adapter-static';
import { sveltePreprocess } from 'svelte-preprocess';

/** @type {import('vite').UserConfig} */
const config = {
  plugins: [
    sveltekit({
      // Consult https://github.com/sveltejs/svelte-preprocess
      // for more information about preprocessors
      preprocess: sveltePreprocess(),

      adapter: staticAdapter({
        // default options are shown
        pages: 'dist/www',
        assets: 'dist/www',
        fallback: 'index.html',
        precompress: false
      }),
      prerender: {
        entries: ['*']
      }
    })
  ],
  server: {
    port: 3000
  },
  define: {
    API_URL: JSON.stringify(process.env.API_URL)
  }
};

export default config;
