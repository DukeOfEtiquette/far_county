import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'Far County Docs',
  description: 'Documentation for Far County Character Manager',
  outDir: '../docs',
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Guide', link: '/guide/setup' },
      { text: 'Reference', link: '/reference/pages' },
    ],
  },
});
