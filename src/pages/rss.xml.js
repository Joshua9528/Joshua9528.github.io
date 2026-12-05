import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { getSortedPosts } from '../lib/posts';

// 네이버 서치어드바이저는 RSS에 '이미지 링크가 포함된 본문 전체'를 넣기를 권한다.
// 본문 그림은 사이트 색 변수(var(--…))를 쓰는 인라인 SVG라 RSS 리더에서는 제대로 그려지지 않으므로
// SVG는 빼고 그림 설명(figcaption)만 남긴 뒤, 글 대표 이미지(/og/<슬러그>.png)를 맨 앞에 붙인다.
function feedContent(post, site) {
	const html = post.rendered?.html ?? '';
	const body = html
		.replace(/<svg[\s\S]*?<\/svg>/g, '')
		// 사이트 안 링크(/blog/… 등)는 RSS에서도 열리도록 절대 주소로 바꾼다.
		.replace(/(href|src)="\/(?!\/)/g, `$1="${new URL('/', site).href}`);
	const image = new URL(`/og/${post.id}.png`, site).href;
	const alt = (post.data.seoTitle ?? post.data.title).replace(/"/g, '&quot;');
	return `<p><img src="${image}" alt="${alt}" width="1200" height="630" /></p>${body}`;
}

export async function GET(context) {
	const posts = await getSortedPosts();
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		customData: '<language>ko</language>',
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			categories: post.data.tags,
			link: `/blog/${post.id}/`,
			content: feedContent(post, context.site),
		})),
	});
}
