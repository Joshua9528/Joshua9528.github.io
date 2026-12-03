// 사이트 전체에서 쓰는 기본 정보.

export const SITE_TITLE = '공학도의 전기차 노트';
export const SITE_DESCRIPTION = '공학도가 배터리, 구동, 제어, 에너지 등 전기차에 쓰이는 기술을 원리부터 출처와 함께 풀어 쓰는 노트';
export const SITE_LANG = 'ko';
export const SITE_LOCALE = 'ko_KR';

/** 블로그 문의용 이메일. 문의 페이지, 개인정보처리방침, 광고·제휴 정책에 쓴다. */
export const CONTACT_EMAIL = 'evlabnote.blog@gmail.com';

export const AUTHOR_NAME = '배터리 열관리를 연구하는 공학도';
export const AUTHOR_BIO =
	'배터리 열관리를 연구하는 공학도입니다. 전공인 배터리를 출발점 삼아 구동, 제어, 에너지까지 전기차에 쓰이는 기술 전반을 공부하고, 전기차를 타거나 고르는 분들이 이해할 수 있는 말로 옮겨 적습니다.';

/**
 * 검색 엔진 소유 확인 코드. 값이 있으면 모든 페이지 <head>에 메타 태그로 들어간다.
 * 확인이 끝난 뒤에도 지우지 않는다(지우면 소유 확인이 풀린다).
 */
export const SITE_VERIFICATION = {
	google: '2qfNPPoh5HVO3Iyznq3pIl-Ytd-fxBXg69rG6HhTfyU',
	naver: 'be9c9f387d5eed485422e5247322c43e70015d4a',
	bing: '',
} as const;

/**
 * 애드센스 게시자 ID (예: 'ca-pub-1234567890123456').
 * 비워 두면 광고 스크립트와 광고 자리가 화면에 아무것도 그리지 않는다.
 * 애드센스 승인 후 이 값과 AD_SLOTS를 채우고, public/ads.txt를 추가한다.
 */
export const ADSENSE_CLIENT = '';

/**
 * 구글 애널리틱스 4 측정 ID (예: 'G-XXXXXXXXXX').
 * 비워 두면 분석 스크립트를 넣지 않고, 개인정보처리방침도 '방문 통계 도구를 쓰지 않음'으로 표시한다.
 * 채우면 모든 페이지 <head>에 gtag.js가 들어가고, 개인정보처리방침에 애널리틱스 항목이 나타난다.
 */
export const GA_MEASUREMENT_ID = 'G-LWKTKDY1X0';

/** 광고 자리별 애드센스 광고 단위 ID. 승인 후 채운다. */
export const AD_SLOTS = {
	postTop: '',
	postBottom: '',
} as const;

export type AdSlotName = keyof typeof AD_SLOTS;
