import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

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
			sources: z
				.array(
					z.object({
						title: z.string(),
						url: z.string().url(),
						publisher: z.string(),
					}),
				)
				.default([]),
		}),
});

export const collections = { blog };
