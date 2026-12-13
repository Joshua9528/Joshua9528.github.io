---
title: "V2L로 전기장판·히터는 몇 시간 쓸까? 인버터 출력과 사용 시간 계산법"
seoTitle: "V2L 사용 시간 계산, 전기장판·히터 몇 시간 쓸까"
description: 아이오닉 5의 V2L 최대 출력은 3.6kW입니다. 84.0kWh 배터리를 80%에서 20%까지 쓰면 170.8W 전기장판은 약 189~260시간, 1,029.4W 전기히터는 약 31~43시간 돌아갑니다. 인버터 출력과 변환 손실, 방전 제한을 제조사 설명서와 연구 자료로 계산했습니다.
pubDate: 2026-12-17
topics: [power-electronics, energy, ownership]
tags: [V2L, V2L 사용 시간, 전기차 전기장판, 차박, 인버터]
summary:
  - V2L은 구동 배터리의 직류를 차 안의 인버터가 220V 교류로 바꿔 내보내는 기능입니다. 아이오닉 5의 최대 공급 전력은 3.6kW입니다.
  - 사용 시간은 '쓸 수 있는 배터리 에너지 × 변환 효율 ÷ 기기 소비전력'으로 어림합니다. 84.0kWh 차를 80%에서 20%까지 쓰면 전기장판(170.8W)은 약 189~260시간입니다.
  - 변환 효율은 출력이 낮을수록 떨어지고, 차 자체도 냉각팬 등으로 전기를 씁니다. 계산값보다 여유 있게 잡는 편이 안전합니다.
faq:
  - q: 전기차 V2L로 전기장판을 몇 시간 쓸 수 있나요?
    a: 쓸 수 있는 배터리 에너지에 변환 효율을 곱하고 전기장판 소비전력으로 나누면 됩니다. 84.0kWh 아이오닉 5를 80%에서 20%까지 쓰면 약 50.4kWh이고, 변환 손실을 12~36%로 잡으면 170.8W 전기장판은 약 189~260시간 쓸 수 있습니다. 차 자체가 쓰는 전기는 빠져 있어 실제로는 이보다 짧을 수 있습니다.
  - q: V2L 최대 출력은 얼마인가요?
    a: 현대차그룹은 아이오닉 5의 V2L 최대 공급 전력을 3.6kW로 밝혔습니다. 기아의 한 차종 취급설명서는 V2L 콘센트 정격을 단상 지역 기준 220V·16A, 3.52kVA로 적었습니다. 현대차 설명서에 따르면 정격을 넘는 제품을 연결하면 차가 전원 공급을 바로 끊습니다.
  - q: V2L을 쓰다가 배터리가 바닥나지는 않나요?
    a: 방전 제한량을 정해 두면 그 충전량에서 차가 스스로 공급을 멈춥니다. 현대차 영국판 취급설명서는 방전 제한량을 20%에서 80% 사이로 정할 수 있다고 적었습니다. 돌아갈 거리만큼 남도록 제한량을 정해 두면 됩니다.
  - q: 차 안에서 V2L로 전열 기구를 써도 되나요?
    a: 현대차와 기아 설명서는 차 안에서 다리미, 전기 주전자, 토스트기 같은 전열 제품을 쓰지 말라고 안내합니다. 의료기기처럼 전원이 끊기면 안 되는 기기와, 처음 켤 때 큰 전력이 드는 기기도 정격 안에서 작동하지 않을 수 있다고 적었습니다.
sources:
  - { title: "Measurement of power loss during electric vehicle charging and discharging", url: "https://doi.org/10.1016/j.energy.2017.03.015", publisher: "Apostolaki-Iosifidou 외, Energy 127 (2017)", type: "논문" }
  - { title: "Empirical evaluation of V2G round-trip efficiency", url: "https://research.utwente.nl/en/publications/empirical-evaluation-of-v2g-round-trip-efficiency/", publisher: "Schram 외, IEEE SEST 2020", type: "논문" }
  - { title: "Vehicle-to-grid at home: round-trip efficiency", url: "https://publications.jrc.ec.europa.eu/repository/bitstream/JRC123942/jrc123942_vehicle-to-grid_home_round-trip_efficiency.pdf", publisher: "유럽연합 공동연구센터 JRC (2021)", type: "정부·연구소" }
  - { title: "겨울철 전기장판 '주의'…전력량 꼼꼼히 따져보세요 (한국소비자원 시험 결과)", url: "https://mediahub.seoul.go.kr/archives/2000132", publisher: "서울시 내 손안에 서울 (2021)", type: "정부·연구소" }
  - { title: "V2L 인포그래픽: 아이오닉 5 V2L 최대 공급 전력과 가전 소비전력", url: "https://www.hyundaimotorgroup.com/ko/infographics/CONT0000000000167019", publisher: "현대자동차그룹 (2024)", type: "제조사" }
  - { title: "더 뉴 아이오닉 5 2027년형 제원표", url: "https://www.hyundai.com/contents/repn-car/catalog/spec/ioniq5-27my-spec.pdf", publisher: "현대자동차", type: "제조사" }
  - { title: "Vehicle to Load (V2L) (아이오닉 5 취급설명서, 미국판)", url: "https://ownersmanual.hyundai.com/full_webhelp/NE1/2024/en_US/id676b513d651.html", publisher: "현대자동차", type: "제조사" }
  - { title: "Setting a battery discharging limit when using Vehicle to Load (V2L)", url: "https://ownersmanual.hyundai.com/full_webhelp/NE1N/2026/en_UK/topic_kyh_cvj_t5b.html", publisher: "현대자동차 취급설명서 (영국판)", type: "제조사" }
  - { title: "차량 외부에서 전기 사용하기 (아이오닉 5 취급설명서)", url: "https://ownersmanual.hyundai.com/full_webhelp/NE1/2027/ko_KR/id225KA300N5Z.html", publisher: "현대자동차", type: "제조사" }
  - { title: "차량 내부에서 전기 사용하기 (아이오닉 5 N 취급설명서)", url: "https://ownersmanual.hyundai.com/full_webhelp/ne1n/2025/ko_kr/id225KA700PY4.html", publisher: "현대자동차", type: "제조사" }
  - { title: "V2L power outlet (취급설명서)", url: "https://ownersmanual.kia.com/full_webhelp/CT1/2026/en_RG/topics/t00377.html", publisher: "기아", type: "제조사" }
  - { title: "V2L 연결 방법 (EV3 취급설명서)", url: "https://ownersmanual.kia.com/full_webhelp/SV1/2025/ko_KR/topics/t00017.html", publisher: "기아", type: "제조사" }
---

현대차그룹은 아이오닉 5의 V2L 최대 공급 전력을 3.6kW로 밝혔습니다. 같은 자료에 실린 전기장판은 170.8W, 전기히터는 1,029.4W입니다. 숫자만 보면 전기장판 스무 개를 동시에 켤 수 있을 것 같지만, 실제로 몇 시간을 쓸 수 있는지는 출력이 아니라 **배터리에 남은 에너지**, **인버터의 변환 손실**, **방전 제한량**이 정합니다. 84.0kWh 배터리를 80%에서 20%까지 쓴다고 하면 전기장판은 약 189\~260시간, 전기히터는 약 31\~43시간이 나옵니다. 이 계산이 어떻게 나오는지, 왜 범위로밖에 말할 수 없는지 차례로 짚어 보겠습니다.

## V2L은 차 안의 인버터가 만드는 220V입니다

V2L(Vehicle to Load)은 전기차의 구동 배터리로 외부 전기 제품을 돌리는 기능입니다. 현대차 아이오닉 5 취급설명서는 V2L을 주행용 고전압 배터리로 교류 전원을 공급하는 시스템이라고 설명합니다. 배터리는 수백 볼트의 직류를 내므로, 가전제품이 쓰는 220V 교류로 바꾸는 장치가 따로 있어야 합니다. 이 변환을 맡는 것이 인버터, 곧 직류를 교류로 바꾸는 전력전자 장치입니다.

꺼내 쓰는 방법은 두 가지입니다. 충전구에 V2L 커넥터를 꽂으면 차 밖에서 콘센트를 쓸 수 있고, 일부 차종은 뒷좌석 아래나 화물칸에 실내 콘센트가 있습니다. 현대차 설명서에 따르면 실외 커넥터를 쓰는 동안에는 실내 콘센트에도 전원이 들어가고, 실내 콘센트만 쓸 때는 차를 켜 두거나 유틸리티 모드를 켜야 합니다.

## 최대 출력 3.6kW는 '동시에 꽂을 수 있는 양'입니다

기아의 한 차종 취급설명서는 V2L 콘센트의 정격을 단상 지역 기준 220V·16A, 3.52kVA로 적었습니다. kVA는 전압과 전류를 곱한 값이라 220V에 16A를 곱하면 3.52kVA가 나옵니다. 현대차그룹이 밝힌 아이오닉 5의 3.6kW도 같은 수준입니다. 차종마다 정격이 다를 수 있으니 내 차 설명서의 값을 확인해야 합니다. 같은 자료는 이를 한국전력 기준 주택용 계약전력 3kW와 나란히 놓았습니다.

이 숫자는 한 번에 끌어 쓰는 전력의 상한일 뿐, 사용 시간과는 관계가 없습니다. 상한을 넘기면 차가 공급을 바로 끊습니다. 현대차 설명서는 정격 용량을 넘는 제품을 연결하면 계기판에 경고가 뜨고 전원 공급이 즉시 중단된다고 적었습니다. 그리고 처음 켤 때 큰 전력이 드는 기기, 정밀 측정 장비, 인버터 방식의 교류 전원에 민감한 기기는 정격 안에서도 제대로 작동하지 않을 수 있다고 안내합니다. 에어컨, 세탁기, 건조기처럼 전력이 큰 가전도 쓰지 말라고 했습니다.

## 쓸 수 있는 에너지는 방전 제한량이 정합니다

사용 시간의 출발점은 배터리에서 실제로 꺼낼 에너지입니다. 현대차 제원표에 따르면 2027년형 아이오닉 5의 배터리 용량은 스탠다드 63.0kWh, 롱레인지 84.0kWh입니다. 이 에너지를 바닥까지 다 쓰지는 않습니다. V2L에는 방전 제한량이라는 설정이 있어서, 배터리가 그 충전량까지 내려오면 차가 공급을 멈춥니다. 현대차 영국판 취급설명서는 이 값을 20%에서 80% 사이로 정할 수 있다고 적었고, 기아 EV3 설명서는 방전 제한량이 현재 충전량보다 높으면 V2L이 작동하지 않는다고 안내합니다.

롱레인지 84.0kWh 차가 80%에서 출발해 방전 제한량 20%까지 쓴다고 해 보겠습니다. 꺼내 쓰는 몫은 60%포인트, 곧 84.0 × 0.6 = 50.4kWh입니다. 계산을 단순하게 하려고 제원표 용량을 그대로 썼는데, 계기판의 충전량 표시가 어떤 용량을 기준으로 삼는지는 공개되지 않아 실제 값은 이와 조금 다를 수 있습니다. 다음 날 충전소까지 갈 거리를 남겨야 한다면 방전 제한량을 그만큼 높여 잡아야 합니다.

<figure class="post-figure"><svg viewBox="0 0 400 330" role="img" aria-labelledby="fig-flow-t fig-flow-d" style="width:100%;height:auto;font-family:var(--font-sans)"><title id="fig-flow-t">V2L 사용 시간 계산의 흐름</title><desc id="fig-flow-d">84.0kWh 배터리를 충전량 80%에서 방전 제한량 20%까지 쓰면 50.4kWh. 인버터 등 변환 과정에서 12~36%를 잃으면 콘센트로 나오는 에너지는 약 32~44kWh. 이것을 기기 소비전력으로 나누면 사용 시간이 된다.</desc><style>.lbl{fill:var(--text);font-size:15px}.val{fill:var(--text-strong);font-size:17px;font-weight:700}.sub{fill:var(--text-muted);font-size:13px}.box{fill:none;stroke:var(--border);stroke-width:1.5}</style><rect x="8" y="8" width="384" height="74" rx="8" class="box"/><text x="22" y="34" class="lbl">구동 배터리 84.0kWh</text><text x="22" y="62" class="val">80% → 20%: 50.4kWh</text><text x="270" y="62" class="sub">방전 제한량</text><path d="M200,88 V112" stroke="var(--accent)" stroke-width="3"/><path d="M192,106 L200,118 L208,106" fill="var(--accent)"/><rect x="8" y="124" width="384" height="74" rx="8" class="box"/><text x="22" y="150" class="lbl">인버터(직류 → 220V 교류)</text><text x="22" y="178" class="val">손실 12~36%</text><text x="150" y="178" class="sub">출력이 낮을수록 손실 비율이 큼</text><path d="M200,204 V228" stroke="var(--accent)" stroke-width="3"/><path d="M192,222 L200,234 L208,222" fill="var(--accent)"/><rect x="8" y="240" width="384" height="74" rx="8" fill="var(--accent)" fill-opacity="0.12" stroke="var(--accent)" stroke-width="1.5"/><text x="22" y="266" class="lbl">콘센트로 나오는 에너지</text><text x="22" y="294" class="val">약 32~44kWh</text><text x="150" y="294" class="sub">÷ 기기 소비전력 = 사용 시간</text></svg><figcaption>V2L 사용 시간 계산의 흐름. 손실 범위는 2017년 Energy 논문의 측정값이고, 차 자체가 쓰는 전기는 빠져 있습니다.</figcaption></figure>

## 변환 손실은 출력이 낮을수록 커집니다

배터리에서 꺼낸 50.4kWh가 모두 콘센트로 나오지는 않습니다. 직류를 교류로 바꾸는 과정에서 일부가 열로 사라집니다. 2017년 학술지 Energy에 실린 Apostolaki-Iosifidou 등의 논문은 전기차를 충전하고 방전할 때 한 방향 손실을 12\~36%로 측정했습니다. 손실은 주로 교류와 직류를 바꾸는 전력전자 장치에서 생겼고, 효율은 주고받는 전력이 낮을 때와 충전량이 낮을 때 가장 나빴으며 방전할 때가 충전할 때보다 낮았습니다.

더 최근 측정도 같은 방향입니다. 유럽연합 공동연구센터(JRC)는 2021년 닛산 리프와 양방향 충전기로 충전 2.3\~6.6kW, 방전 최대 10kW로 주고받는 시험을 했는데, 충전과 방전 효율이 각각 약 90%였고 설정 전력이 높을수록 효율이 조금씩 올랐습니다. 네덜란드 연구진의 2020년 학회 논문도 충전 전류가 낮을수록 왕복 효율이 통계적으로 의미 있게 떨어진다고 보고했습니다. 2017년 논문이 오래된 편이지만, 낮은 출력에서 효율이 떨어지는 경향은 이후 시험에서도 이어지고 있습니다.

이 경향이 V2L에서 문제가 되는 까닭은 사람들이 주로 꽂는 기기가 작아서입니다. 위 시험들은 대부분 kW 단위로 이뤄졌고, 200W도 안 되는 전기장판 하나만 꽂았을 때의 효율은 공개된 측정이 없습니다. 위 손실 범위도 kW급 충방전 경로 전체에서 잰 값이라 V2L 인버터에 그대로 옮긴 것은 어림입니다. 출력이 낮을수록 효율이 떨어진다는 경향을 감안하면, 전기장판 같은 작은 부하에서는 손실 범위의 나쁜 쪽에 가깝다고 봐야 합니다.

## 전기장판·히터 사용 시간을 계산해 보면

계산식은 '쓸 수 있는 배터리 에너지 × (1 − 손실) ÷ 기기 소비전력'입니다. 앞의 50.4kWh에 손실 12%를 적용하면 콘센트로 약 44.4kWh, 36%를 적용하면 약 32.3kWh가 나옵니다. 여기에 현대차그룹 자료의 소비전력을 넣으면 다음과 같습니다.

| 기기(소비전력) | 손실 12%일 때 | 손실 36%일 때 |
|---|---|---|
| 전기장판(170.8W) | 약 260시간(약 11일) | 약 189시간(약 8일) |
| 전기히터(1,029.4W) | 약 43시간 | 약 31시간 |
| 최대 출력으로 계속(3.6kW) | 약 12시간 | 약 9시간 |

<figure class="post-figure"><svg viewBox="0 0 400 290" role="img" aria-labelledby="fig-hours-t fig-hours-d" style="width:100%;height:auto;font-family:var(--font-sans)"><title id="fig-hours-t">V2L로 기기를 쓸 수 있는 시간</title><desc id="fig-hours-d">84.0kWh 배터리를 80%에서 20%까지 쓸 때. 전기장판 170.8W는 손실 12%면 약 260시간, 36%면 약 189시간. 전기히터 1,029.4W는 약 43시간과 31시간. 3.6kW를 계속 쓰면 약 12시간과 9시간.</desc><style>.lbl{fill:var(--text);font-size:15px}.val{fill:var(--text-strong);font-size:15px;font-weight:700}.sub{fill:var(--text-muted);font-size:13px}.ax{stroke:var(--border);stroke-width:1}</style><line x1="8" x2="8" y1="28" y2="250" class="ax"/><text x="8" y="20" class="lbl">전기장판 170.8W</text><path d="M8,28 H224 Q228,28 228,32 V44 Q228,48 224,48 H8 Z" fill="var(--accent)"/><text x="236" y="43" class="val">약 260시간</text><path d="M8,54 H164 Q168,54 168,58 V70 Q168,74 164,74 H8 Z" fill="var(--accent)" fill-opacity="0.4"/><text x="176" y="69" class="val">약 189시간</text><text x="8" y="106" class="lbl">전기히터 1,029.4W</text><path d="M8,114 H40 Q44,114 44,118 V130 Q44,134 40,134 H8 Z" fill="var(--accent)"/><text x="52" y="129" class="val">약 43시간</text><path d="M8,140 H30 Q34,140 34,144 V156 Q34,160 30,160 H8 Z" fill="var(--accent)" fill-opacity="0.4"/><text x="42" y="155" class="val">약 31시간</text><text x="8" y="192" class="lbl">최대 출력 3.6kW로 계속</text><path d="M8,200 H14 Q18,200 18,204 V216 Q18,220 14,220 H8 Z" fill="var(--accent)"/><text x="26" y="215" class="val">약 12시간</text><path d="M8,226 H12 Q16,226 16,230 V242 Q16,246 12,246 H8 Z" fill="var(--accent)" fill-opacity="0.4"/><text x="24" y="241" class="val">약 9시간</text><rect x="8" y="264" width="14" height="10" fill="var(--accent)"/><text x="28" y="274" class="sub">손실 12%</text><rect x="110" y="264" width="14" height="10" fill="var(--accent)" fill-opacity="0.4"/><text x="130" y="274" class="sub">손실 36%</text></svg><figcaption>84.0kWh 배터리를 80%에서 20%까지 쓸 때의 사용 시간(소비전력은 현대차그룹 자료, 손실 범위는 2017년 Energy 논문). 차 자체가 쓰는 전기는 빠져 있습니다.</figcaption></figure>

전기장판의 수백 시간은 이론상의 상한에 가깝습니다. 먼저 기기마다 소비전력이 꽤 다릅니다. 한국소비자원이 전기장판 8개 제품을 최고 온도로 8시간 돌려 본 시험에서 소비전력량은 제품에 따라 최대 1.6배, 573Wh까지 차이가 났습니다. 내 전기장판의 소비전력 표시를 확인하고 그 값으로 계산해야 합니다.

차 자체가 쓰는 전기도 있습니다. 현대차와 기아 설명서는 V2L을 쓰는 동안 시동이 꺼져 있어도 모터룸의 냉각팬이 자동으로 돌 수 있다고 적었습니다. 실내 콘센트를 쓰려면 차를 켜 두거나 유틸리티 모드를 켜야 하니 차의 전장품도 함께 깨어 있습니다. 이 소비량은 제조사가 공개하지 않아 위 표에 넣지 못했습니다. 작은 부하일수록 이런 고정 소비의 비중이 커지므로, 전기장판 계산값은 넉넉히 줄여 잡으세요. 히터처럼 kW급 부하는 시험 조건과 가까워 계산값이 비교적 잘 맞을 것으로 보입니다.

## 쓰기 전에 확인할 것

현대차 설명서는 차 안에서 다리미, 커피포트, 토스터 같은 전열 기구를 쓰지 말라고 하고, 기아 설명서도 전기 주전자, 토스트기, 다리미를 예로 들어 같은 내용을 적었습니다. 전기장판이나 히터를 차 안에서 쓸 생각이라면 내 차 설명서에서 실내 사용 가능 여부부터 확인해야 합니다. 의료기기처럼 전원이 끊기면 안 되는 기기도 V2L에 맡기지 말라고 안내합니다.

실외 커넥터는 날씨를 탑니다. 현대차 설명서는 플러그 모양에 따라 커넥터 덮개가 완전히 닫히지 않을 수 있으니 비나 눈이 올 때는 쓰지 말고, 낙뢰 위험이 있을 때도 차 밖에서 V2L을 쓰지 말라고 적었습니다. 예약 공조가 켜져 있으면 V2L이 막힐 수 있으니 미리 꺼 두라는 안내도 있습니다. 멀티탭을 여러 개 이어 쓰지 말고, 연장선은 감긴 채로 쓰지 말아야 합니다.

겨울에 V2L로 난방을 할 때는 차 안 공조와 비교해 볼 만합니다. 실내 난방이 배터리를 얼마나 쓰는지는 [전기차 겨울철 배터리 관리법](/blog/winter-ev-range/)에서 정리했습니다. 캠핑 전날 충전량을 어디까지 올릴지, 배터리를 오래 높은 충전량에 두면 무엇이 문제인지는 [전기차는 80%까지만 충전해야 할까?](/blog/ev-charge-80-percent/)를 참고하면 됩니다.

## 정리

V2L의 3.6kW는 한 번에 끌어 쓰는 전력의 상한이고, 사용 시간은 배터리에서 꺼낼 에너지와 변환 손실, 기기 소비전력이 정합니다. 84.0kWh 차를 80%에서 20%까지 쓰면 콘센트로 약 32\~44kWh가 나오고, 전기장판은 수백 시간, 전기히터는 하루 반 안팎을 버팁니다. 작은 기기일수록 변환 효율이 떨어지고 차 자체의 소비 비중이 커지므로, 계산값보다 짧게 잡고 돌아갈 거리만큼 방전 제한량을 높여 두는 것이 안전합니다.
