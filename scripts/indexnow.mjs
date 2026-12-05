// 배포가 끝난 뒤 바뀐 주소를 IndexNow로 알린다.
// IndexNow를 받는 검색 엔진(빙, 네이버, 얀덱스 등)은 사이트맵을 다시 읽으러 올 때까지 기다리지 않고
// 알린 주소를 먼저 수집한다. 구글은 IndexNow를 쓰지 않으므로 사이트맵·서치 콘솔로 따로 수집된다.
// 참고: https://www.indexnow.org/documentation , https://searchadvisor.naver.com/guide/indexnow-request
//
// 사용법
//   node scripts/indexnow.mjs changed <바뀐 파일 경로...>  바뀐 글과 홈·글 목록만 알린다.
//   node scripts/indexnow.mjs all                         사이트맵의 모든 주소를 알린다(수동 실행용).
//   DRY_RUN=1 을 주면 보내지 않고 목록만 출력한다.

const SITE = 'https://joshua9528.github.io';
const HOST = new URL(SITE).host;
// 이 값과 같은 이름의 파일(public/<KEY>.txt)이 사이트 루트에 있어야 소유가 확인된다.
const KEY = '453e11f0f6ddb00a6993cfedeadab670';
const KEY_LOCATION = `${SITE}/${KEY}.txt`;
// IndexNow는 한 곳에 보내면 참여 엔진끼리 공유하지만, 네이버에는 직접도 보낸다.
const ENDPOINTS = ['https://api.indexnow.org/indexnow', 'https://searchadvisor.naver.com/indexnow'];
const DRY_RUN = process.env.DRY_RUN === '1';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function urlsFromChangedFiles(files) {
	const urls = new Set();
	for (const file of files) {
		const m = file.match(/^src\/content\/blog\/([^/]+)\.(md|mdx)$/);
		if (m) urls.add(`${SITE}/blog/${m[1]}/`);
	}
	// 글이 바뀌면 그 글이 걸린 홈과 글 목록도 함께 알린다.
	if (urls.size > 0) {
		urls.add(`${SITE}/`);
		urls.add(`${SITE}/blog/`);
	}
	return [...urls];
}

async function urlsFromSitemap() {
	const locs = async (url) => {
		const res = await fetch(url);
		if (!res.ok) throw new Error(`${url} 응답 ${res.status}`);
		const xml = await res.text();
		return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
	};
	const index = await locs(`${SITE}/sitemap-index.xml`);
	const all = [];
	for (const sitemap of index) all.push(...(await locs(sitemap)));
	return [...new Set(all)];
}

// GitHub Pages는 배포 직후 몇십 초 동안 이전 판을 줄 수 있어 키 파일과 첫 주소가 열릴 때까지 기다린다.
async function waitUntilLive(urls) {
	const targets = [KEY_LOCATION, urls[0]];
	for (let i = 0; i < 20; i++) {
		const ok = await Promise.all(
			targets.map((u) => fetch(u, { cache: 'no-store' }).then((r) => r.ok).catch(() => false)),
		);
		if (ok.every(Boolean)) return true;
		await sleep(15_000);
	}
	return false;
}

async function submit(urlList) {
	const body = JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList });
	let failures = 0;
	for (const endpoint of ENDPOINTS) {
		try {
			const res = await fetch(endpoint, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json; charset=utf-8' },
				body,
			});
			// 200·202는 접수됨. 그 밖의 코드는 IndexNow 문서의 응답 코드 표를 본다.
			const text = (await res.text()).slice(0, 300);
			console.log(`${endpoint} → ${res.status} ${text}`);
			if (res.status !== 200 && res.status !== 202) failures++;
		} catch (err) {
			console.log(`${endpoint} → 실패: ${err.message}`);
			failures++;
		}
	}
	return failures;
}

const [mode, ...files] = process.argv.slice(2);
let urls;
if (mode === 'all') urls = await urlsFromSitemap();
else if (mode === 'changed') urls = urlsFromChangedFiles(files);
else {
	console.error('사용법: node scripts/indexnow.mjs changed <파일...> | all');
	process.exit(2);
}

if (urls.length === 0) {
	console.log('알릴 주소가 없습니다(글이 바뀌지 않음).');
	process.exit(0);
}
console.log(`알릴 주소 ${urls.length}개:\n${urls.join('\n')}`);
if (DRY_RUN) process.exit(0);

if (!(await waitUntilLive(urls))) {
	console.error('5분을 기다려도 키 파일이나 주소가 열리지 않아 보내지 않았습니다.');
	process.exit(1);
}
process.exit((await submit(urls)) > 0 ? 1 : 0);
