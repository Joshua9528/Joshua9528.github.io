// 대표 이미지 주소: /og/<글 슬러그>.png, 그리고 글이 아닌 페이지용 /og/default.png
import type { APIRoute, GetStaticPaths } from 'astro';
import { SITE_TITLE } from '../../consts';
import { renderOgPng } from '../../lib/og';
import { getSortedPosts } from '../../lib/posts';
import { getTopic } from '../../lib/topics';

export const getStaticPaths = (async () => {
	const posts = await getSortedPosts();
	return [
		{
			params: { slug: 'default' },
			props: { title: SITE_TITLE, eyebrow: '배터리 · 구동 · 전력전자 · 제어 · 에너지 · 충전', footnote: undefined },
		},
		...posts.map((post) => ({
			params: { slug: post.id },
			props: {
				// 이미지에는 짧은 검색용 제목이 있으면 그것을 쓴다.
				title: post.data.seoTitle ?? post.data.title,
				eyebrow: post.data.topics.map((t) => getTopic(t).name).join(' · '),
				footnote: `출처 ${post.data.sources.length}개`,
			},
		})),
	];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
	const png = await renderOgPng(props as { title: string; eyebrow?: string; footnote?: string });
	return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
