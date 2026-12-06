---
title: "전기차 급속충전 시간은 왜 차마다, 날마다 다를까? 충전 곡선·배터리 온도·800V"
seoTitle: "전기차 급속충전 시간, 차마다 다른 이유 3가지"
description: 같은 350kW 충전기에서도 아이오닉 5는 10~80%를 18분에, 코나 일렉트릭은 39분에 채웁니다. 급속충전 시간을 가르는 충전 곡선, 배터리 온도, 400V·800V 전압 구조를 제조사 설명서와 연구 자료로 정리했습니다.
pubDate: 2026-12-10
topics: [charging, battery, power-electronics]
tags: [급속충전 시간, 충전 곡선, 800V, 배터리 온도, 충전 속도]
summary:
  - 급속충전 시간은 충전기 출력보다 차가 받아들일 수 있는 출력에 더 크게 좌우됩니다. 같은 350kW 충전기에서도 10~80% 시간이 18분과 39분으로 갈립니다.
  - 충전 출력은 처음에만 최대이고 충전량이 오를수록 줄어듭니다. 그래서 충전 시간은 보통 10~80% 기준으로 적습니다.
  - 배터리가 차가우면 차가 충전 전류를 제한해 같은 시간에 덜 채웁니다. 800V 차는 같은 전류로 두 배의 전력을 받아 고출력 충전에 유리합니다.
faq:
  - q: 전기차 급속충전은 보통 몇 분 걸리나요?
    a: 차와 충전기에 따라 크게 다릅니다. 현대차 취급설명서 기준 10~80% 충전 시간은 아이오닉 5가 350kW 충전기로 약 18분, 50kW 충전기로 약 61분입니다. 같은 350kW 충전기에서 코나 일렉트릭은 약 39분, 150kW급 충전기에서 캐스퍼 일렉트릭은 약 30분입니다.
  - q: 350kW 충전기를 쓰면 무조건 빨리 충전되나요?
    a: 아닙니다. 충전 출력은 충전기와 차 가운데 낮은 쪽에 맞춰집니다. 같은 350kW 충전기에서도 아이오닉 5는 10~80%에 약 18분, 코나 일렉트릭은 약 39분이 걸립니다. 차가 받아들일 수 있는 최대 출력이 다르기 때문입니다.
  - q: 겨울에 급속충전이 느린 이유는 무엇인가요?
    a: 배터리가 차가우면 리튬 석출 위험이 커져 차의 배터리 관리 시스템이 충전 전류를 제한하기 때문입니다. 미국 아이다호 국립연구소가 뉴욕 택시로 쓰인 닛산 리프의 급속충전 기록을 분석한 결과, 0°C에서는 25°C보다 같은 시간 동안 충전량이 36% 적었습니다. 내비게이션 목적지를 충전소로 정해 배터리를 미리 데우면 줄일 수 있습니다.
  - q: 800V 전기차가 충전이 빠른 이유는 무엇인가요?
    a: 전력은 전압과 전류를 곱한 값이라, 전압이 두 배면 같은 전류로 두 배의 전력을 보낼 수 있기 때문입니다. 충전 커넥터와 케이블은 흘릴 수 있는 전류에 한계가 있고 열은 전류의 제곱에 비례해 늘어납니다. 그래서 전류를 늘리기보다 전압을 높이는 편이 고출력 충전에 유리합니다.
  - q: 급속충전 시간을 왜 80%까지로 표시하나요?
    a: 80% 근처부터 충전 출력이 크게 떨어지기 때문입니다. 충전량이 높아지면 셀 전압이 최대 한계에 가까워져, 그 한계를 넘지 않도록 전류를 점점 줄여야 합니다. 독일 자동차클럽 ADAC도 최대 충전 출력은 거의 항상 충전 초반에만 나온다고 설명합니다.
sources:
  - { title: "Lithium-ion battery fast charging: A review", url: "https://spiral.imperial.ac.uk/bitstream/10044/1/72827/9/1-s2.0-S2590116819300116-main.pdf", publisher: "Tomaszewska 외, eTransportation 1 (2019)", type: "논문" }
  - { title: "An Overview of 800 V Passenger Electric Vehicle Onboard Chargers: Challenges, Topologies, and Control", url: "https://doi.org/10.1109/ACCESS.2024.3435463", publisher: "Dutta·Bauman, IEEE Access 12 (2024)", type: "논문" }
  - { title: "Empirical analysis of electric vehicle fast charging under cold temperatures", url: "https://www.osti.gov/pages/biblio/1477732-empirical-analysis-electric-vehicle-fast-charging-under-cold-temperatures", publisher: "Motoaki 외, Energy Policy 122 (아이다호 국립연구소, 2018)", type: "논문" }
  - { title: "EV charging in cold temperatures could pose challenges for drivers", url: "https://inl.gov/article/ev-charging-in-cold-temperatures-could-pose-challenges-for-drivers/", publisher: "미국 아이다호 국립연구소 (2020)", type: "정부·연구소" }
  - { title: "Test: 30 Elektroautos auf der Langstrecke", url: "https://www.adac.de/rund-ums-fahrzeug/elektromobilitaet/laden/schnellladen-langstrecke-ladekurven-2026/", publisher: "독일 자동차클럽 ADAC (2026)", type: "시험기관" }
  - { title: "전기차 충전 정보 확인하기 (아이오닉 5 취급설명서)", url: "https://ownersmanual.hyundai.com/full_webhelp/NE1/2027/ko_KR/id23C1E0M40UI.html", publisher: "현대자동차", type: "제조사" }
  - { title: "전기차 충전 관련 기본 정보 확인하기 (코나 일렉트릭 취급설명서)", url: "https://ownersmanual.hyundai.com/full_webhelp/SX2EV/2025/ko_KR/id225IMJ004UI.html", publisher: "현대자동차", type: "제조사" }
  - { title: "전기차 충전 정보 확인하기 (캐스퍼 일렉트릭 취급설명서)", url: "https://ownersmanual.hyundai.com/full_webhelp/AXEV/2025/ko_KR/id23C1E0M40UI.html", publisher: "현대자동차", type: "제조사" }
  - { title: "전기차 전용 플랫폼 E-GMP의 5가지 핵심 장점 (HMG 저널)", url: "https://www.hyundaimotorgroup.com/ko/story/CONT0000000000089036", publisher: "현대자동차그룹 (2020)", type: "제조사" }
  - { title: "What to Watch When Designing Vehicle Architectures for 800V", url: "https://www.aptiv.com/en/insights/article/what-to-watch-when-designing-vehicle-architectures-for-800v", publisher: "앱티브 (2023)", type: "제조사" }
  - { title: "How do EVs Perform at -32°C?", url: "https://www.fia.com/news/how-do-evs-perform-32degc-24-models-face-ultimate-winter-test", publisher: "국제자동차연맹 FIA (2026)", type: "시험기관" }
  - { title: "ADAC untersucht Ladeverluste beim Schnellladen", url: "https://ecomento.de/2025/05/27/adac-untersucht-ladeverluste-beim-schnellladen/", publisher: "ecomento (2025)", type: "언론" }
---

현대차 취급설명서에 적힌 급속충전 시간을 나란히 놓으면 차이가 꽤 큽니다. 350kW 충전기로 10%에서 80%까지 채우는 데 아이오닉 5는 약 18분, 코나 일렉트릭은 약 39분이 걸립니다. 같은 아이오닉 5(기본형)도 50kW 충전기에 꽂으면 약 61분입니다. 같은 차, 같은 충전기라도 겨울에는 또 달라집니다. 급속충전 시간을 가르는 요인은 크게 세 가지, 즉 **차가 받아들이는 최대 출력**, **충전 곡선**, **배터리 온도**입니다.

<figure class="post-figure"><svg viewBox="0 0 400 300" role="img" aria-labelledby="fig-time-t fig-time-d" style="width:100%;height:auto;font-family:var(--font-sans)"><title id="fig-time-t">차종과 충전기 출력별 10~80% 급속충전 시간</title><desc id="fig-time-d">현대차 취급설명서 기준 10~80% 충전 시간. 아이오닉 5는 350kW 충전기로 약 18분, 50kW로 약 61분. 코나 일렉트릭은 350kW로 약 39분, 50kW로 약 65분. 캐스퍼 일렉트릭은 150kW급으로 약 30분, 50kW급으로 약 55분.</desc><style>.lbl{fill:var(--text);font-size:15px}.val{fill:var(--text-strong);font-size:15px;font-weight:700}.sub{fill:var(--text-muted);font-size:13px}.ax{stroke:var(--border);stroke-width:1}</style><line x1="8" x2="8" y1="28" y2="270" class="ax"/><text x="8" y="20" class="lbl">아이오닉 5</text><path d="M8,28 H66 Q70,28 70,32 V44 Q70,48 66,48 H8 Z" fill="var(--accent)"/><text x="78" y="43" class="val">약 18분</text><text x="150" y="43" class="sub">350kW</text><path d="M8,54 H215 Q219,54 219,58 V70 Q219,74 215,74 H8 Z" fill="var(--accent)" fill-opacity="0.4"/><text x="227" y="69" class="val">약 61분</text><text x="299" y="69" class="sub">50kW</text><text x="8" y="106" class="lbl">코나 일렉트릭</text><path d="M8,114 H137 Q141,114 141,118 V130 Q141,134 137,134 H8 Z" fill="var(--accent)"/><text x="149" y="129" class="val">약 39분</text><text x="221" y="129" class="sub">350kW</text><path d="M8,140 H229 Q233,140 233,144 V156 Q233,160 229,160 H8 Z" fill="var(--accent)" fill-opacity="0.4"/><text x="241" y="155" class="val">약 65분</text><text x="313" y="155" class="sub">50kW</text><text x="8" y="192" class="lbl">캐스퍼 일렉트릭</text><path d="M8,200 H104 Q108,200 108,204 V216 Q108,220 104,220 H8 Z" fill="var(--accent)" fill-opacity="0.75"/><text x="116" y="215" class="val">약 30분</text><text x="188" y="215" class="sub">150kW급</text><path d="M8,226 H195 Q199,226 199,230 V242 Q199,246 195,246 H8 Z" fill="var(--accent)" fill-opacity="0.4"/><text x="207" y="241" class="val">약 55분</text><text x="279" y="241" class="sub">50kW급</text><text x="8" y="288" class="sub">막대 길이는 충전 시간에 비례합니다.</text></svg><figcaption>차종과 충전기 출력별 10~80% 급속충전 시간(현대차 취급설명서, 기본형 기준).</figcaption></figure>

## 충전 출력은 차와 충전기 가운데 낮은 쪽을 따릅니다

충전기에 붙은 '350kW'는 그 충전기의 최대 출력입니다. 실제로 흐르는 전력은 차의 배터리 관리 시스템이 그때그때 요청하는 만큼이고, 차가 받아들이는 한계를 넘지 않습니다. 그래서 같은 350kW 충전기에서도 아이오닉 5는 약 18분, 코나 일렉트릭은 약 39분으로 두 배 넘게 차이 납니다.

반대로 차가 아무리 빨리 받아도 충전기가 느리면 충전기 출력에 묶입니다. 아이오닉 5가 50kW 충전기에서 약 61분 걸리는 것도 그래서입니다. 현대차그룹은 E-GMP를 소개하면서, 50\~150kW급 충전기를 주로 쓰는 기존 400V 충전 시스템은 80%까지 채우는 데 약 1시간이 걸린다고 설명했습니다. 캐스퍼 일렉트릭 설명서는 350kW가 아니라 150kW급 충전기를 기준으로 약 30분을 적었습니다. 내 차 취급설명서의 충전 시간 표가 어떤 충전기 출력을 기준으로 적혔는지 보면 어느 충전기를 고를지 감이 옵니다.

## 충전 출력은 처음에만 최대입니다

충전 시간이 출력만으로 정해지지 않는 두 번째 이유는 충전 곡선입니다. 급속충전 출력은 충전 내내 일정하지 않고, 충전량이 오를수록 떨어집니다. 독일 자동차클럽 ADAC는 2026년 30개 차종을 시험하면서 최대 충전 출력은 거의 항상 충전 초반에만 나온다고 정리했습니다.

이유는 셀 전압 한계에 있습니다. 급속충전 연구를 정리한 2019년 리뷰 논문은 충전량이 높은 구간에서는 셀 전압이 최대 한계에 가까워지므로 그 한계를 넘지 않도록 전류를 점점 줄여야 하고, 빠른 충전은 보통 80% 안팎까지만 가능하다고 설명합니다. 이 원리는 리튬이온 배터리의 전기화학에서 나오는 것이라 논문이 나온 뒤에도 바뀌지 않았습니다. 제조사들이 급속충전 시간을 10~80% 기준으로 적는 것도 이 때문입니다. 80%를 넘긴 뒤의 20%는 앞의 70%보다 오래 걸리기 쉽습니다.

<figure class="post-figure"><svg viewBox="0 0 400 260" role="img" aria-labelledby="fig-curve-t fig-curve-d" style="width:100%;height:auto;font-family:var(--font-sans)"><title id="fig-curve-t">급속충전 곡선 개념도</title><desc id="fig-curve-d">충전량이 낮을 때 충전 출력이 가장 높고, 충전량이 오를수록 출력이 줄며 80% 근처부터 크게 떨어진다. 배터리가 차가우면 처음부터 출력이 낮게 묶인다.</desc><style>.lbl{fill:var(--text);font-size:14px}.sub{fill:var(--text-muted);font-size:13px}.ax{stroke:var(--border);stroke-width:1.5}</style><line x1="44" y1="20" x2="44" y2="210" class="ax"/><line x1="44" y1="210" x2="384" y2="210" class="ax"/><text x="8" y="30" class="sub">출력</text><text x="384" y="232" class="sub" text-anchor="end">충전량</text><text x="44" y="232" class="sub" text-anchor="middle">0%</text><text x="316" y="232" class="sub" text-anchor="middle">80%</text><text x="384" y="248" class="sub" text-anchor="end">100%</text><line x1="316" y1="20" x2="316" y2="210" stroke="var(--border)" stroke-dasharray="4 4"/><path d="M44,150 C60,40 80,40 110,42 S220,60 270,90 S310,150 330,175 S370,200 384,203" fill="none" stroke="var(--accent)" stroke-width="4"/><path d="M44,190 C70,170 110,150 160,140 S250,140 290,150 S340,190 384,205" fill="none" stroke="var(--text-muted)" stroke-width="3" stroke-dasharray="7 5"/><text x="120" y="34" class="lbl">배터리가 따뜻할 때</text><text x="150" y="128" class="sub">배터리가 차가울 때</text></svg><figcaption>급속충전 곡선 개념도. 실제 곡선의 모양과 값은 차종과 조건에 따라 다릅니다.</figcaption></figure>

같은 이유로 충전을 시작할 때의 충전량도 시간을 바꿉니다. 20%에서 꽂은 차와 60%에서 꽂은 차는 출력이 높은 구간을 쓰는 시간이 다릅니다. 장거리 주행에서 낮은 충전량으로 도착해 80% 언저리까지만 채우고 다시 출발하면 빠른 것도 이 때문입니다. 80%까지만 충전하라는 말이 배터리 수명과는 어떻게 이어지는지는 [전기차는 80%까지만 충전해야 할까?](/blog/ev-charge-80-percent/)에서 따로 정리했습니다.

## 배터리가 차가우면 처음부터 느립니다

세 번째 요인은 배터리 온도입니다. 차가운 배터리를 빠르게 충전하면 흑연 음극 표면에 리튬 금속이 쌓이는 리튬 석출 위험이 커집니다. 앞의 리뷰 논문은 온도가 내려갈수록 충전 중 리튬 석출 위험이 크게 높아진다고 정리합니다. 그래서 배터리 관리 시스템은 배터리가 차가우면 충전 전류를 스스로 낮춥니다.

실제 운행 기록도 같은 결과를 보여 줍니다. 미국 아이다호 국립연구소는 뉴욕에서 택시로 쓰인 닛산 리프의 급속충전 약 500건을 분석했습니다. 25°C에서는 30분 만에 80%에 닿을 수 있었지만, 0°C에서는 같은 시간 동안 충전량이 36% 적었습니다. 가장 추운 조건에서는 따뜻할 때보다 약 3배 느렸습니다. 2018년 논문과 2020년 발표로 오래된 자료지만, 차가운 배터리에서 전류를 제한하는 원리는 지금 차에도 그대로 적용됩니다.

요즘 차는 이 문제를 배터리를 미리 데워서 풉니다. 2026년 1월 영하 32°C까지 내려간 노르웨이 겨울 시험에서 배터리를 미리 데운 차 대부분이 제조사가 밝힌 10\~80% 충전 시간에 가깝게 충전했습니다. ADAC 분석에서는 배터리가 따뜻할 때 급속충전 손실이 1\~4%였지만, 차가운 배터리를 데우면서 충전하면 6\~10%로 늘었습니다. 겨울에 배터리를 미리 데우는 방법은 [전기차 겨울철 배터리 관리법](/blog/winter-ev-range/)에 자세히 적었습니다.

## 800V 차가 고출력 충전에 유리한 이유

차가 받아들일 수 있는 최대 출력을 정하는 큰 요인 하나가 배터리 전압입니다. 전력은 전압과 전류를 곱한 값입니다. 부품 업체 앱티브는 150kW 충전기가 약 350A를 흘리는 예를 들면서, 같은 전류에서 전압을 800V로 두 배 높이면 300kW가 된다고 설명합니다.

<figure class="post-figure"><svg viewBox="0 0 400 200" role="img" aria-labelledby="fig-volt-t fig-volt-d" style="width:100%;height:auto;font-family:var(--font-sans)"><title id="fig-volt-t">같은 전류에서 400V와 800V의 충전 전력</title><desc id="fig-volt-d">약 350A의 같은 전류에서 400V급은 약 150kW, 800V급은 약 300kW를 받는다.</desc><style>.lbl{fill:var(--text);font-size:15px}.val{fill:var(--text-strong);font-size:16px;font-weight:700}.sub{fill:var(--text-muted);font-size:13px}.ax{stroke:var(--border);stroke-width:1}</style><text x="8" y="20" class="sub">전류 약 350A로 같을 때</text><line x1="8" x2="8" y1="36" y2="160" class="ax"/><text x="8" y="52" class="lbl">400V급 배터리</text><path d="M8,60 H140 Q144,60 144,64 V84 Q144,88 140,88 H8 Z" fill="var(--accent)" fill-opacity="0.5"/><text x="152" y="80" class="val">약 150kW</text><text x="8" y="122" class="lbl">800V급 배터리</text><path d="M8,130 H276 Q280,130 280,134 V154 Q280,158 276,158 H8 Z" fill="var(--accent)"/><text x="288" y="150" class="val">약 300kW</text><text x="8" y="190" class="sub">전력 = 전압 × 전류</text></svg><figcaption>같은 전류에서 배터리 전압에 따른 충전 전력(앱티브의 예시 값).</figcaption></figure>

그럼 전류를 더 늘리면 되지 않을까요? 앱티브는 열이 전류의 제곱에 비례해 늘어나고, 충전구 단자 크기는 정해져 있어 더 큰 전류에 맞춰 키울 수 없다고 설명합니다. 2024년 IEEE 학술지에 실린 800V 충전기 리뷰도 400V 시스템에서는 높은 충전 전류가 케이블 한계와 발열 때문에 현실적이지 않을 수 있고, 800V 시스템은 낮은 전류로 더 높은 충전 전력을 낼 수 있다고 정리합니다. 현대차그룹이 E-GMP에 800V 충전 시스템을 넣고 초고속 충전기(350kW급)에서 18분 만에 80%까지 충전할 수 있다고 내세운 것도 이 원리입니다.

다만 800V라는 숫자만으로 충전 시간이 정해지지는 않습니다. 충전 곡선을 얼마나 오래 높게 유지하는지, 배터리 온도를 얼마나 잘 맞추는지에 따라 같은 전압의 차끼리도 결과가 다릅니다. 차를 고를 때는 전압보다 제조사가 밝힌 10\~80% 충전 시간과 그 기준 충전기 출력을 함께 보는 편이 정확합니다.

## 정리

급속충전 시간은 충전기 이름표의 kW만으로 정해지지 않습니다. 차가 받아들일 수 있는 최대 출력, 충전량에 따라 떨어지는 충전 곡선, 그리고 배터리 온도가 함께 시간을 정합니다. 그래서 같은 350kW 충전기에서도 차에 따라 18분과 39분으로 갈리고, 같은 차도 한겨울에는 더 오래 걸립니다. 빨리 충전하려면 내 차가 실제로 받아들이는 출력에 맞는 충전기를 고르고, 낮은 충전량에서 꽂아 80% 근처까지만 채우고, 추운 날에는 충전소를 목적지로 정해 배터리를 미리 데우는 것이 핵심입니다.
