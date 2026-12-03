// 홈 '다루는 주제' 칸. 글은 태그로 주제에 묶인다(한 글이 여러 주제에 속할 수 있다).
// 새 주제를 다루기 시작하면 tags에 그 글의 태그를 더한다.
import type { Post } from './posts';

export interface Topic {
	name: string;
	description: string;
	tags: string[];
}

export const TOPICS: Topic[] = [
	{
		name: '배터리와 충전',
		description: '충전 습관, 급속충전, 배터리 수명과 열화',
		tags: ['충전', '급속충전', '배터리 수명', '배터리 열화'],
	},
	{
		name: '주행거리와 전비',
		description: '계절과 운전 습관에 따라 달라지는 주행거리',
		tags: ['겨울철 주행거리', '주행거리', '전비'],
	},
	{
		name: '열관리와 공조',
		description: '배터리 온도 관리, 히트펌프, 예열',
		tags: ['배터리 열관리', '히트펌프', '공조'],
	},
	{
		name: '구동계의 원리',
		description: '모터, 인버터, 회생제동이 움직이는 방식',
		tags: ['모터', '인버터', '회생제동', '구동계'],
	},
	{
		name: '차량 선택과 유지비',
		description: '차를 고를 때 볼 숫자, 충전 요금과 유지비',
		tags: ['차량 선택', '유지비', '충전 요금'],
	},
	{
		name: '제도와 안전',
		description: '보조금, 배터리 보증, 화재와 안전 수칙',
		tags: ['보조금', '보증', '안전', '화재'],
	},
];

/** 주제별 글 수와, 눌렀을 때 갈 태그(글이 가장 많은 태그)를 돌려준다. */
export function topicStats(topic: Topic, posts: Post[]): { count: number; tag?: string } {
	const matching = posts.filter((p) => p.data.tags.some((t) => topic.tags.includes(t)));
	let best: { tag?: string; n: number } = { n: 0 };
	for (const tag of topic.tags) {
		const n = posts.filter((p) => p.data.tags.includes(tag)).length;
		if (n > best.n) best = { tag, n };
	}
	return { count: matching.length, tag: best.tag };
}
