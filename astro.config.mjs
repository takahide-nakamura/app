import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // 本番サイトのドメインURL
  site: 'https://takahide-nakamura.github.io',
  // GitHub Pagesのリポジトリ名に合わせたサブディレクトリパス設定
  base: '/app',
  
  integrations: [sitemap()],
  build: {
    // 暮らしの声ページの外部CSV取得待ちを他ページ生成と重ねる
    concurrency: 4,
  },
  server: {
  allowedHosts: [
    'mixer-premises-literacy-cooking.trycloudflare.com',
  ],
},
});

