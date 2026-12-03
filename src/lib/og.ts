// 검색·SNS 미리보기용 대표 이미지(1200×630 PNG)를 빌드 때 만든다.
// 글마다 따로 그림을 만들지 않아도 제목과 주제로 대표 이미지가 생긴다.
// 글꼴은 사이트와 같은 Pretendard(node_modules)를 쓴다.
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { SITE_TITLE } from '../consts';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

const require = createRequire(import.meta.url);
const fontDir = join(dirname(require.resolve('pretendard/package.json')), 'dist/public/static');

let fonts: Promise<{ name: string; data: Buffer; weight: 400 | 800; style: 'normal' }[]> | undefined;
function loadFonts() {
	fonts ??= Promise.all([
		readFile(join(fontDir, 'Pretendard-Regular.otf')).then((data) => ({
			name: 'Pretendard',
			data,
			weight: 400 as const,
			style: 'normal' as const,
		})),
		readFile(join(fontDir, 'Pretendard-ExtraBold.otf')).then((data) => ({
			name: 'Pretendard',
			data,
			weight: 800 as const,
			style: 'normal' as const,
		})),
	]);
	return fonts;
}

// satori는 JSX 대신 이 형태의 객체를 받는다.
type Node = { type: string; props: { style?: Record<string, unknown>; children?: unknown } };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
	type,
	props: { style, children },
});

const ACCENT = '#0b6e4f';

interface OgOptions {
	/** 큰 글씨로 들어갈 제목 */
	title: string;
	/** 제목 위 작은 글씨(대표 주제 등) */
	eyebrow?: string;
	/** 아래쪽 한 줄 설명 */
	footnote?: string;
}

export async function renderOgPng({ title, eyebrow, footnote }: OgOptions): Promise<Buffer> {
	const titleSize = title.length > 40 ? 58 : title.length > 24 ? 66 : 80;
	const tree = h('div', { width: OG_WIDTH, height: OG_HEIGHT, display: 'flex', fontFamily: 'Pretendard' }, [
		// 왼쪽 강조 띠
		h('div', { width: 20, height: OG_HEIGHT, flexShrink: 0, backgroundColor: ACCENT }),
		h(
			'div',
			{
				// satori는 너비·높이에 안쪽 여백을 더해 계산하므로 여백만큼 뺀다.
				width: OG_WIDTH - 20 - 76 * 2,
				height: OG_HEIGHT - 64 - 56,
				flexShrink: 0,
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'space-between',
				padding: '64px 76px 56px',
				backgroundColor: '#ffffff',
				// 연구 노트 느낌의 모눈
				backgroundImage:
					'linear-gradient(#eef1f5 1px, transparent 1px), linear-gradient(90deg, #eef1f5 1px, transparent 1px)',
				backgroundSize: '40px 40px',
				color: '#11151b',
			},
			[
				h('div', { display: 'flex', flexDirection: 'column' }, [
					eyebrow
						? h('div', { fontSize: 32, fontWeight: 800, color: ACCENT, marginBottom: 24 }, eyebrow)
						: h('div', { display: 'flex' }),
					h(
						'div',
						{
							fontSize: titleSize,
							fontWeight: 800,
							lineHeight: 1.25,
							letterSpacing: '-0.02em',
							wordBreak: 'keep-all',
						},
						title,
					),
				]),
				h('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 28 }, [
					h('div', { display: 'flex', alignItems: 'center' }, [
						h(
							'div',
							{
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								width: 56,
								height: 56,
								borderRadius: 28,
								backgroundColor: '#e3f3ec',
								color: ACCENT,
								fontSize: 22,
								fontWeight: 800,
								marginRight: 18,
							},
							'EV',
						),
						h('div', { fontWeight: 800 }, SITE_TITLE),
					]),
					h('div', { color: '#66707f' }, footnote ?? 'joshua9528.github.io'),
				]),
			],
		),
	]);

	const svg = await satori(tree as Parameters<typeof satori>[0], {
		width: OG_WIDTH,
		height: OG_HEIGHT,
		fonts: await loadFonts(),
	});
	return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}
