import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SOURCE_TYPES } from './lib/sources';

const blog = defineCollection({
	// 글 한 편 = src/content/blog/<영문-슬러그>.md 파일 하나. 파일 이름이 글 주소가 된다.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
			tags: z.array(z.string()).default([]),
			// 글 맨 위 '3줄 요약' 상자. 한 줄에 한 문장, 2~4줄을 권한다. 비우면 상자를 그리지 않는다.
			summary: z.array(z.string()).default([]),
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
