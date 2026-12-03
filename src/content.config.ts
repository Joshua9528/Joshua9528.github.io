import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SOURCE_TYPES } from './lib/sources';
import { TOPIC_SLUGS } from './lib/topics';

const blog = defineCollection({
	// 글 한 편 = src/content/blog/<영문-슬러그>.md 파일 하나. 파일 이름이 글 주소가 된다.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			// 검색 결과 제목(<title>)을 본문 제목과 다르게 쓰고 싶을 때. 검색어를 앞에 두고 30자 안팎을 권한다.
			seoTitle: z.string().optional(),
			// 검색 결과 설명. 80~120자를 권한다.
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			// 주제(src/lib/topics.ts의 TOPIC_SLUGS). 1개 이상, 첫 번째가 대표 주제.
			topics: z.array(z.enum(TOPIC_SLUGS)).min(1),
			tags: z.array(z.string()).default([]),
			// 글 맨 위 '3줄 요약' 상자. 한 줄에 한 문장, 2~4줄을 권한다. 비우면 상자를 그리지 않는다.
			summary: z.array(z.string()).default([]),
			// 글 끝 '자주 묻는 질문'. 검색창에 실제로 칠 법한 질문과 2~3문장 답. 답에도 본문처럼 근거가 있어야 한다.
			faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
			sources: z
				.array(
					z.object({
						title: z.string(),
						url: z.string().url(),
						publisher: z.string(),
						// 출처 유형(src/lib/sources.ts의 SOURCE_TYPES). '이 글의 근거' 표시에 쓴다.
						type: z.enum(SOURCE_TYPES).optional(),
					}),
				)
				.default([]),
		}),
});

export const collections = { blog };
