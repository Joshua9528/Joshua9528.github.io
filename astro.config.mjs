// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { readdirSync, readFileSync } from 'node:fs';

// 사이트맵에 글별 최종 수정일(lastmod)을 넣기 위해 글 머리말의 날짜를 읽는다.
// 검색 엔진이 고친 글을 다시 가져가는 데 참고한다.
const BLOG_DIR = new URL('./src/content/blog/', import.meta.url);
const postLastmod = new Map(
	readdirSync(BLOG_DIR)
		.filter((f) => /\.mdx?$/.test(f))
		.map((f) => {
			const head = readFileSync(new URL(f, BLOG_DIR), 'utf8').split(/^---$/m)[1] ?? '';
			/** @param {string} key */
			const date = (key) => head.match(new RegExp(`^${key}:\\s*["']?([0-9-]+)`, 'm'))?.[1];
			return [f.replace(/\.mdx?$/, ''), date('updatedDate') ?? date('pubDate')];
		}),
);

// https://astro.build/config
export default defineConfig({
	// GitHub Pages 사용자 사이트 주소. 사용자 사이트라 base 설정은 필요 없다.
	// 도메인을 사게 되면 이 값만 새 주소로 바꾼다.
	site: 'https://joshua9528.github.io',
	trailingSlash: 'always',
	integrations: [
		mdx(),
		sitemap({
			// 태그 페이지는 글 목록과 내용이 겹쳐 검색에서 빼므로(noindex) 사이트맵에도 넣지 않는다.
			filter: (page) => !page.includes('/tags/'),
			serialize(item) {
				const slug = item.url.match(/\/blog\/([^/]+)\/$/)?.[1];
				const lastmod = slug && postLastmod.get(slug);
				return lastmod ? { ...item, lastmod: new Date(lastmod).toISOString() } : item;
			},
		}),
	],
});
