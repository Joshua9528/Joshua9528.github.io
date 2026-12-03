// 출처 유형. 글 머리말 sources의 type 칸에 이 중 하나를 쓴다.
// 순서는 근거로서의 무게 순이며, 글 페이지의 '이 글의 근거' 표시도 이 순서를 따른다.
export const SOURCE_TYPES = ['논문', '정부·연구소', '시험기관', '운행 데이터', '제조사', '언론'] as const;

export type SourceType = (typeof SOURCE_TYPES)[number];

/** 출처 목록을 유형별로 세어, 하나 이상 있는 유형만 SOURCE_TYPES 순서로 돌려준다. */
export function countSourceTypes(sources: { type?: SourceType }[]): { type: SourceType; count: number }[] {
	return SOURCE_TYPES.map((type) => ({ type, count: sources.filter((s) => s.type === type).length })).filter(
		(row) => row.count > 0,
	);
}

/**
 * 본문 글자 수(공백 제외)로 읽는 시간을 어림한다. 한국어 성인 묵독 속도를 분당 약 500자로 잡았다.
 * 머리말과 마크다운 기호는 빼고 센다.
 */
export function readingMinutes(markdown: string): number {
	const text = markdown
		.replace(/^---[\s\S]*?---/, '')
		.replace(/[#>*_`\\[\]()|-]/g, '')
		.replace(/\s+/g, '');
	return Math.max(1, Math.round(text.length / 500));
}
