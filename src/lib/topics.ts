// 주제 분류: 전기차에 쓰이는 기술을 분야별로 나눈 이 블로그의 뼈대.
// 글 머리말의 topics 칸에 아래 slug를 1개 이상 쓴다. 첫 번째가 글의 대표 주제다.
// 새 분야를 추가하려면 TOPICS에 항목을 더하면 된다(주제 목록, 홈, 주제별 페이지에 자동으로 반영).
import type { Post } from './posts';

export const TOPIC_SLUGS = [
	'battery',
	'drive',
	'power-electronics',
	'control',
	'energy',
	'thermal',
	'charging',
	'platform',
	'ownership',
	'policy-safety',
] as const;

export type TopicSlug = (typeof TOPIC_SLUGS)[number];

export type TopicGroup = '핵심 기술' | '타고 고르기';

export interface Topic {
	slug: TopicSlug;
	group: TopicGroup;
	name: string;
	/** 카드에 쓰는 한 줄 설명 */
	description: string;
	/** 주제 페이지 첫머리에 쓰는 소개 */
	intro: string;
	/** 이 주제에서 다루는 세부 기술 */
	keywords: string[];
}

export const TOPICS: Topic[] = [
	{
		slug: 'battery',
		group: '핵심 기술',
		name: '배터리',
		description: '셀 화학, 팩 구조, BMS, 수명과 열화',
		intro: '전기차의 에너지 저장 장치인 리튬이온 배터리를 다룹니다. 셀 화학에 따른 성질 차이, 셀이 모듈과 팩으로 묶이는 구조, 배터리 관리 시스템(BMS)이 하는 일, 그리고 배터리가 늙는 원리까지 정리합니다.',
		keywords: ['NCM·LFP 셀 화학', '셀·모듈·팩 구조', 'BMS', '충전 상태(SOC) 추정', '열화와 수명', '배터리 안전'],
	},
	{
		slug: 'drive',
		group: '핵심 기술',
		name: '구동',
		description: '모터, 감속기, 구동 방식',
		intro: '배터리의 전기를 바퀴를 돌리는 힘으로 바꾸는 구동계를 다룹니다. 모터의 종류와 동작 원리, 감속기, 전륜·후륜·사륜 구동 방식이 주행 성능과 효율에 주는 영향을 설명합니다.',
		keywords: ['영구자석 동기 모터', '유도 모터', '감속기', '전륜·후륜·사륜 구동', '토크와 출력 곡선'],
	},
	{
		slug: 'power-electronics',
		group: '핵심 기술',
		name: '전력전자',
		description: '인버터, 충전기(OBC), DC-DC, 800V',
		intro: '배터리의 직류를 모터용 교류로 바꾸고, 전압을 오르내리는 전력 변환 장치를 다룹니다. 인버터, 차량 탑재 충전기(OBC), DC-DC 컨버터, 그리고 400V와 800V 시스템의 차이와 SiC 같은 전력 반도체를 설명합니다.',
		keywords: ['인버터', '탑재형 충전기(OBC)', 'DC-DC 컨버터', '400V·800V 시스템', 'SiC 전력 반도체'],
	},
	{
		slug: 'control',
		group: '핵심 기술',
		name: '제어',
		description: '모터 제어, 회생제동, 토크 배분, VCU',
		intro: '하드웨어를 원하는 대로 움직이게 하는 제어 기술을 다룹니다. 모터 토크를 정밀하게 만드는 제어 방식, 감속 에너지를 되살리는 회생제동, 바퀴별 토크 배분, 차량 전체를 지휘하는 차량 제어기(VCU)의 역할을 설명합니다.',
		keywords: ['모터 벡터 제어', '회생제동', '원페달 드라이빙', '토크 배분·트랙션 제어', '차량 제어기(VCU)'],
	},
	{
		slug: 'energy',
		group: '핵심 기술',
		name: '에너지와 효율',
		description: '전비, 주행거리, 에너지 손실',
		intro: '배터리에 담긴 에너지가 어디로 쓰이고 어디서 새는지를 다룹니다. 전비와 주행거리가 정해지는 원리, 공기저항과 구름저항, 계절과 운전 습관에 따른 차이, 인증 주행거리를 읽는 법을 정리합니다.',
		keywords: ['전비', '주행거리 인증', '공기저항·구름저항', '계절별 주행거리', '에너지 흐름과 손실'],
	},
	{
		slug: 'thermal',
		group: '핵심 기술',
		name: '열관리와 공조',
		description: '배터리 냉각·가열, 히트펌프, 예열',
		intro: '배터리와 모터, 실내의 온도를 관리하는 기술을 다룹니다. 배터리를 식히고 데우는 방식, 히트펌프와 전열 히터의 차이, 예열과 충전 전 컨디셔닝이 성능과 수명에 주는 영향을 설명합니다. 글쓴이의 전공 분야입니다.',
		keywords: ['배터리 냉각·가열', '히트펌프', '전열(PTC) 히터', '예열·컨디셔닝', '폐열 회수'],
	},
	{
		slug: 'charging',
		group: '핵심 기술',
		name: '충전',
		description: '충전 규격, 급속충전, 충전 곡선, V2G',
		intro: '전기를 차에 넣는 과정 전체를 다룹니다. 완속과 급속충전의 차이, 충전 규격과 커넥터, 충전 속도가 배터리 상태에 따라 바뀌는 충전 곡선, 차의 전기를 다시 내보내는 V2L·V2G 기술을 설명합니다.',
		keywords: ['완속·급속충전', '충전 규격(CCS·NACS)', '충전 곡선', '충전 습관', 'V2L·V2G'],
	},
	{
		slug: 'platform',
		group: '핵심 기술',
		name: '플랫폼과 소프트웨어',
		description: '전용 플랫폼, 차체, 전장, OTA',
		intro: '전기차를 이루는 뼈대와 두뇌를 다룹니다. 전기차 전용 플랫폼과 차체 구조, 배터리를 차체에 넣는 방식, 전기·전자 아키텍처, 무선 업데이트(OTA)와 운전자 보조 시스템을 설명합니다.',
		keywords: ['전용 플랫폼', '셀투팩·셀투바디', '전기·전자 아키텍처', 'OTA 업데이트', '운전자 보조 시스템'],
	},
	{
		slug: 'ownership',
		group: '타고 고르기',
		name: '차량 선택과 유지비',
		description: '사양표 읽는 법, 충전 요금, 유지비',
		intro: '앞의 기술 지식을 차를 고르고 타는 데 쓰는 법을 다룹니다. 사양표에서 봐야 할 숫자, 충전 요금과 유지비 계산, 중고 전기차의 배터리 상태 확인법을 정리합니다.',
		keywords: ['사양표 읽기', '충전 요금', '유지비 비교', '중고차 배터리 상태'],
	},
	{
		slug: 'policy-safety',
		group: '타고 고르기',
		name: '제도와 안전',
		description: '보조금, 배터리 보증, 화재와 안전',
		intro: '전기차를 둘러싼 제도와 안전을 다룹니다. 보조금과 배터리 보증 조건, 화재 위험을 수치로 보는 법, 충전 설비와 주차장 안전 수칙을 공식 자료를 근거로 정리합니다.',
		keywords: ['보조금', '배터리 보증', '화재 통계', '충전·주차 안전'],
	},
];

export const TOPIC_GROUPS: TopicGroup[] = ['핵심 기술', '타고 고르기'];

export function getTopic(slug: TopicSlug): Topic {
	const topic = TOPICS.find((t) => t.slug === slug);
	if (!topic) throw new Error(`알 수 없는 주제: ${slug}`);
	return topic;
}

export function topicUrl(slug: TopicSlug): string {
	return `/topics/${slug}/`;
}

export function postsInTopic(slug: TopicSlug, posts: Post[]): Post[] {
	return posts.filter((p) => p.data.topics.includes(slug));
}
