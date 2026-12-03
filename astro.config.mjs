// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// GitHub Pages 사용자 사이트 주소. 사용자 사이트라 base 설정은 필요 없다.
	// 도메인을 사게 되면 이 값만 새 주소로 바꾼다.
	site: 'https://joshua9528.github.io',
	trailingSlash: 'always',
	integrations: [mdx(), sitemap()],
});
