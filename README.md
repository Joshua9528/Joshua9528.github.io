# 공학도의 전기차 노트

배터리 열관리를 연구하는 공학도가 쓰는 전기차 배터리 관리 블로그입니다. [Astro](https://astro.build)로 만들고 GitHub Pages(https://joshua9528.github.io)에 게시합니다.

## 명령

| 명령 | 하는 일 |
|---|---|
| `npm install` | 필요한 패키지 설치 (처음 한 번) |
| `npm run dev` | 내 컴퓨터에서 미리보기 (`http://localhost:4321`) |
| `npm run build` | 게시용 파일을 `dist/`에 만들기 |

`main` 브랜치에 올라오면 GitHub Actions(`.github/workflows/deploy.yml`)가 빌드해 몇 분 안에 사이트에 반영합니다. PR에서는 빌드만 확인합니다.

## 글 쓰기

글 한 편은 `src/content/blog/<영문-슬러그>.md` 파일 하나입니다. 파일 이름이 주소(`/blog/<슬러그>/`)가 되므로 영문 소문자와 하이픈만 씁니다. 초안은 이 저장소가 아니라 작업 폴더의 `work/`에 두고, 게시할 때만 이 폴더로 옮깁니다(저장소가 공개라서).

```yaml
---
title: 전기차 배터리, 80%까지만 충전해야 할까?
description: 검색 결과에 보일 한 문장 요약
pubDate: 2026-12-10
updatedDate: 2026-12-12   # 고친 적이 있을 때만
tags: [충전, 배터리 수명]
sources:
  - { title: 자료 제목, url: https://..., publisher: 발행 기관 }
---
```

## 구성

- **페이지:** 홈(최신 글 5편), 글 목록(`/blog/`), 글 상세, 태그(`/tags/`, `/tags/<태그>/`), 소개, 광고·제휴 정책, 개인정보처리방침, 404
- **신뢰 장치:** 글마다 작성일·수정일, 본문 끝 출처 목록, 글쓴이 소개 상자
- **검색 노출:** 페이지별 제목·설명·canonical, Open Graph, 글의 `BlogPosting` 구조화 데이터, `sitemap-index.xml`, `rss.xml`, `robots.txt`
- **광고 자리:** 글 본문 위·아래의 `AdSlot`. 지금은 아무것도 그리지 않습니다.

## 애드센스 승인 후 할 일

1. `src/consts.ts`의 `ADSENSE_CLIENT`에 게시자 ID(`ca-pub-...`)를, `AD_SLOTS`에 광고 단위 ID를 넣습니다. 그러면 `<head>`의 애드센스 스크립트와 본문 위·아래 광고가 함께 켜집니다.
2. `public/ads.txt`를 애드센스가 알려 주는 내용으로 만듭니다.
3. 광고·제휴 정책과 개인정보처리방침(쿠키 안내)을 먼저 고칩니다.

서치 콘솔이나 서치어드바이저 소유 확인 메타 태그는 `src/components/BaseHead.astro`의 표시된 자리에 넣습니다.
