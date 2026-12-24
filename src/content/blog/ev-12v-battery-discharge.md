---
title: "전기차 12V 배터리는 왜 방전될까? 큰 배터리가 가득해도 차가 안 켜지는 이유"
seoTitle: "전기차 12V 배터리 방전, 원인과 겨울철 관리"
description: 전기차도 12V 배터리가 방전되면 구동 배터리가 가득해도 차가 켜지지 않습니다. 12V가 맡는 역할, LDC가 충전하는 구조, -18°C에서 납축전지 가용 에너지가 51~61%로 줄어드는 시험 결과, 미국 리콜 사례를 제조사 자료와 논문으로 짚었습니다.
pubDate: 2026-12-24
topics: [power-electronics, platform, battery]
tags: [전기차 12V 배터리, 전기차 방전, 보조배터리, LDC, 12V 배터리 세이버]
summary:
  - 전기차의 12V 배터리는 제어기와 전장품에 전기를 대는 작은 배터리입니다. 이 배터리가 없으면 제어 장치가 깨어나지 못해 구동 배터리가 가득해도 차를 켤 수 없습니다.
  - 12V 배터리는 고전압을 12V로 낮추는 직류 변환기(LDC)가 충전합니다. 세워 둔 동안 블랙박스 같은 상시 전원 기기가 전기를 쓰면 충전 없이 줄어듭니다.
  - 독일 베를린공대 시험에서 납축전지의 가용 에너지는 -18°C에서 25°C 대비 51~61%로 줄었습니다. 겨울에 방전이 잦은 이유입니다.
faq:
  - q: 전기차도 12V 배터리가 방전되나요?
    a: 방전됩니다. 현대차 아이오닉 5 긴급 대응 안내서는 12V 보조 배터리가 라디오, 조명, 도어 잠금, 창문 같은 전장품에 전기를 댄다고 적었고, 12V를 끊으면 동력 제어가 작동하지 않는다고 설명합니다. 구동 배터리가 충분해도 12V가 바닥나면 차를 켤 수 없습니다.
  - q: 전기차 12V 배터리는 무엇으로 충전되나요?
    a: 고전압 배터리의 전기를 12V로 낮추는 LDC(저전압 직류 변환기)가 충전합니다. 아이오닉 5에서는 LDC가 완속 충전기(OBC)와 함께 ICCU라는 한 장치에 들어 있습니다. 현대차 설명서에 따르면 12V 배터리 세이버+ 기능이 주행이나 충전 중 12V 충전 상태를 확인하고 필요하면 고전압 배터리로 충전합니다.
  - q: 겨울에 12V 배터리가 더 자주 방전되는 이유는 무엇인가요?
    a: 납축전지는 추우면 꺼낼 수 있는 에너지가 줄어듭니다. 2023년 독일 베를린공대 시험에서 납축전지의 가용 에너지는 -18°C에서 25°C 대비 51~61%, 0°C에서 82~91%였습니다. 같은 대기 전력이라도 겨울에는 더 빨리 바닥에 닿습니다.
  - q: 12V 배터리 세이버+가 있는데도 방전되는 경우가 있나요?
    a: 있습니다. 현대차 설명서는 12V 배터리가 노화되거나 고장 난 경우, 임의의 전기 장치를 상시 전원에 연결해 쓰는 경우에는 이 기능이 방전을 막지 못한다고 적었습니다. 차량과 고전압 배터리 상태에 따라 기능이 작동하지 않거나 중간에 멈출 수도 있습니다.
sources:
  - { title: "IONIQ 5 Emergency Response Guide", url: "https://www.hyundai.com/sg/static/fo-brand/assets/etc/IONIQ5_Emergency_Response_Guide_HMGICS.pdf", publisher: "현대자동차그룹 (2023)", type: "제조사" }
  - { title: "Emergency Response Guide: IONIQ 5 Electric (2022MY)", url: "https://www.mass.gov/doc/emergency-response-guide-ioniq-5-electric-2022-my/download", publisher: "현대자동차 (미국 매사추세츠주 게시)", type: "제조사" }
  - { title: "12 V 보조 배터리 세이버+ 이해하기 (아이오닉 5 취급설명서)", url: "https://ownersmanual.hyundai.com/full_webhelp/NE1/2025/ko_KR/id23C3H70805Z.html", publisher: "현대자동차", type: "제조사" }
  - { title: "Aux. Battery Saver+ (취급설명서, 미국판)", url: "https://ownersmanual.hyundai.com/full_webhelp/NE1a/2025/en_US/topic_tgr_bzb_nvb.html", publisher: "현대자동차", type: "제조사" }
  - { title: "Comparing the Cold-Cranking Performance of Lead-Acid and Lithium Iron Phosphate Batteries at Temperatures below 0 °C", url: "https://doi.org/10.3390/batteries9030176", publisher: "Bauknecht 외, Batteries 9(3) 176 (2023)", type: "논문" }
  - { title: "Part 573 Safety Recall Report 24V-204 (ICCU)", url: "https://static.nhtsa.gov/odi/rcl/2024/RCLRPT-24V204-1453.PDF", publisher: "미국 도로교통안전국 NHTSA (2024-03)", type: "정부·연구소" }
  - { title: "Part 573 Safety Recall Report 24V-868 (ICCU)", url: "https://static.nhtsa.gov/odi/rcl/2024/RCLRPT-24V868-6505.PDF", publisher: "미국 도로교통안전국 NHTSA (2024-11)", type: "정부·연구소" }
  - { title: "Technical Service Bulletin 26-01-046H: VCU Software Logic Improvement", url: "https://static.nhtsa.gov/odi/tsbs/2026/MC-11033696-0001.pdf", publisher: "현대자동차 미국법인 (NHTSA 게시, 2026)", type: "제조사" }
  - { title: "하이브리드 자동차도 방전이 될까?", url: "https://www.hyundaimotorgroup.com/ko/story/CONT0000000000002069", publisher: "현대자동차그룹 (2021)", type: "제조사" }
---

2024년 3월과 11월, 현대차 미국법인은 아이오닉 5·6와 제네시스 전기차를 두 번 리콜했습니다. 두 번째 리콜 대상만 14만 5,235대였습니다. 미국 도로교통안전국(NHTSA)에 낸 리콜 보고서의 결함 설명은 이렇습니다. 12V 배터리를 충전하는 장치가 고장 나면 12V가 충전되지 않고, 그 상태로 계속 달리면 결국 **모든 구동력을 잃을 수 있다.** 수백 볼트짜리 구동 배터리가 넉넉해도 작은 12V 배터리 하나가 바닥나면 차는 멈춥니다. 전기차에 왜 12V 배터리가 따로 있는지, 그 배터리는 무엇이 충전하고 무엇이 비우는지, 겨울에 방전 소식이 늘어나는 이유는 무엇인지 차례로 보겠습니다.

## 12V가 없으면 큰 배터리도 깨어나지 못합니다

현대차가 소방·구조대용으로 낸 아이오닉 5 긴급 대응 안내서는 12V 보조 배터리가 라디오, 조명, 도어 잠금, 파워 윈도우 같은 차의 기본 전장품에 전기를 댄다고 설명합니다. 같은 안내서는 고전압 계통을 끄는 절차의 첫 단계로 12V 배터리의 음극 단자를 떼라고 하고, 그 이유를 배터리 관리 시스템(BMS)의 전원을 끊기 위해서라고 적었습니다. 12V를 떼면 동력 제어가 작동하지 않는다는 문장도 있습니다.

이 절차가 전기차 전원 구조를 잘 보여 줍니다. 일반적으로 구동 배터리는 차가 꺼져 있을 때 릴레이로 나머지 계통과 끊겨 있고, 차를 켜면 BMS와 제어기들이 먼저 깨어나 상태를 확인한 뒤 고전압을 연결합니다. 이 '먼저 깨어나는' 단계의 전기를 12V 배터리가 댑니다. 그래서 12V가 바닥나면 구동 배터리 충전량이 90%여도 차는 READY(주행 가능) 상태가 되지 않습니다.

<figure class="post-figure"><svg viewBox="0 0 400 300" role="img" aria-labelledby="fig-flow-t fig-flow-d" style="width:100%;height:auto;font-family:var(--font-sans)"><title id="fig-flow-t">전기차 12V 배터리의 충전과 소비 흐름</title><desc id="fig-flow-d">고전압 구동 배터리의 전기를 LDC(저전압 직류 변환기)가 12V로 낮춰 12V 배터리를 충전한다. 12V 배터리는 BMS·제어기와 조명·도어 같은 전장품에 전기를 댄다. 차를 세워 두면 LDC 충전은 대체로 멈추고 블랙박스 같은 상시 전원 기기가 12V를 계속 쓴다.</desc><style>.lbl{fill:var(--text);font-size:15px}.val{fill:var(--text-strong);font-size:16px;font-weight:700}.sub{fill:var(--text-muted);font-size:13px}.box{fill:none;stroke:var(--border);stroke-width:1.5}</style><rect x="8" y="8" width="180" height="70" rx="8" class="box"/><text x="22" y="36" class="val">구동 배터리</text><text x="22" y="60" class="sub">수백 V 직류</text><path d="M188,43 H222" stroke="var(--accent)" stroke-width="3"/><path d="M216,35 L228,43 L216,51" fill="var(--accent)"/><rect x="230" y="8" width="162" height="70" rx="8" class="box"/><text x="244" y="36" class="val">LDC</text><text x="244" y="60" class="sub">고전압 → 12V</text><path d="M311,78 V112" stroke="var(--accent)" stroke-width="3"/><path d="M303,106 L311,118 L319,106" fill="var(--accent)"/><rect x="8" y="120" width="384" height="70" rx="8" fill="var(--accent)" fill-opacity="0.12" stroke="var(--accent)" stroke-width="1.5"/><text x="22" y="148" class="val">12V 배터리</text><text x="22" y="172" class="sub">달릴 때·충전할 때 LDC가 채움</text><path d="M100,190 V224" stroke="var(--text-muted)" stroke-width="3"/><path d="M92,218 L100,230 L108,218" fill="var(--text-muted)"/><path d="M300,190 V224" stroke="var(--text-muted)" stroke-width="3"/><path d="M292,218 L300,230 L308,218" fill="var(--text-muted)"/><rect x="8" y="232" width="184" height="60" rx="8" class="box"/><text x="20" y="257" class="lbl">BMS·제어기</text><text x="20" y="280" class="sub">차를 켜는 첫 단계</text><rect x="208" y="232" width="184" height="60" rx="8" class="box"/><text x="220" y="257" class="lbl">전장품·상시 전원</text><text x="220" y="280" class="sub">세워 둬도 계속 소비</text></svg><figcaption>전기차 12V 배터리의 충전과 소비 흐름. 현대차 아이오닉 5 긴급 대응 안내서의 구성(ICCU 안의 LDC가 12V 충전)을 바탕으로 그렸습니다.</figcaption></figure>

## 충전은 발전기가 아니라 LDC가 맡습니다

내연기관차에서는 엔진이 돌리는 발전기가 12V 배터리를 충전합니다. 전기차에는 엔진도 발전기도 없어서, 구동 배터리의 고전압 직류를 12V 직류로 낮추는 전력전자 장치가 그 일을 합니다. 이 장치를 LDC(Low voltage DC-DC Converter, 저전압 직류 변환기)라고 부릅니다. 아이오닉 5 긴급 대응 안내서는 ICCU(통합 충전 제어 장치)가 완속 충전기(OBC)와 LDC를 묶은 장치이고, LDC의 역할은 12V 보조 배터리 충전이라고 적었습니다.

LDC는 고전압이 연결돼 있어야 일하므로, 기본적으로 차가 켜져 있거나 충전 중일 때 12V를 채웁니다. 현대차는 여기에 '12V 배터리 세이버+'라는 보호 기능을 더했습니다. 아이오닉 5 취급설명서는 이 기능이 12V 배터리의 완전 방전으로 인한 고장을 막는 전기차 전용 기능이고, 주행이나 충전 중 자동으로 12V 충전 상태를 확인해 필요하면 고전압 배터리로 충전한다고 설명합니다. 기능이 작동하면 고전압 부품에 360V가 공급되고 고전압 경고등이 켜지며, 그만큼 구동 배터리 충전량이 줄 수 있다고 적었습니다.

설명서는 이 기능의 한계도 밝힙니다. 12V 배터리가 노화되거나 고장 난 경우, 그리고 임의의 전기 장치나 전자 기기를 차량의 상시 전원에 연결해 쓰는 경우에는 방전을 막지 못합니다. 차량과 고전압 배터리 상태에 따라 기능이 작동하지 않거나 작동 중에 멈출 수도 있다고 했습니다. 세이버+가 있다고 12V 방전이 사라지는 것은 아니라는 뜻입니다.

## 세워 둔 동안 12V를 비우는 것들

차가 꺼져 있어도 12V는 완전히 쉬지 않습니다. 앞에서 본 설명서가 세이버+로도 막지 못한다고 따로 짚은 것은 운전자가 상시 전원에 연결한 기기입니다. 블랙박스 주차 녹화가 대표적입니다.

현대차그룹은 하이브리드차 방전을 다룬 자료에서 시동을 끈 뒤 켜 둔 블랙박스 주차 모드를 대표적인 원인으로 꼽았습니다. 블랙박스의 저전압 차단 기능이 납축전지의 작동 전압(11.6\~13.8V)에 맞춰져 있어, 다른 종류의 배터리에서는 제때 꺼지지 않는다는 설명입니다. 전기차도 상시 전원 기기를 달면 설명서가 말한 '세이버+가 막지 못하는 경우'에 해당합니다.

차량 자체 기능이 원인이 되기도 합니다. 현대차 미국법인이 2026년 낸 기술 서비스 공지(TSB 26-01-046H)는 2025\~2026년형 아이오닉 5 일부가 예약 공조 기능 때문에 12V 배터리가 방전될 수 있다며 차량 제어기(VCU) 소프트웨어를 고쳤습니다. 운전자가 단 기기가 아니라 차량 자체 기능의 소프트웨어가 12V 방전의 원인이 된 사례입니다.

## 추우면 납축전지에서 꺼낼 에너지가 줄어듭니다

겨울에 12V 방전이 잦아지는 데에는 배터리 화학의 이유가 있습니다. 2023년 학술지 Batteries에 실린 독일 베를린공대 Bauknecht 등의 시험은 납축전지 2개와 리튬인산철(LFP) 배터리 4개를 25°C, 0°C, -18°C에서 방전했습니다. 납축전지에서 꺼낼 수 있는 에너지는 25°C 기준으로 0°C에서 82\~91%, -18°C에서 51\~61%까지 줄었습니다. LFP 배터리는 같은 조건에서 0°C 91\~99%, -18°C 76\~86%로 감소 폭이 작았습니다.

<figure class="post-figure"><svg viewBox="0 0 400 250" role="img" aria-labelledby="fig-cold-t fig-cold-d" style="width:100%;height:auto;font-family:var(--font-sans)"><title id="fig-cold-t">온도에 따른 12V 배터리 가용 에너지</title><desc id="fig-cold-d">25°C를 100으로 놓았을 때 꺼낼 수 있는 에너지. 납축전지는 0°C 82~91, -18°C 51~61. LFP는 0°C 91~99, -18°C 76~86. 독일 베를린공대 2023년 시험.</desc><style>.lbl{fill:var(--text);font-size:14px}.val{fill:var(--text-strong);font-size:14px;font-weight:700}.sub{fill:var(--text-muted);font-size:12px}.ax{stroke:var(--border);stroke-width:1}</style><text x="8" y="20" class="sub">25°C를 100으로 놓은 가용 에너지</text><line x1="110" y1="34" x2="110" y2="214" class="ax"/><line x1="370" y1="34" x2="370" y2="214" class="ax" stroke-dasharray="3 3"/><text x="110" y="232" class="sub" text-anchor="middle">0</text><text x="240" y="232" class="sub" text-anchor="middle">50</text><text x="370" y="232" class="sub" text-anchor="middle">100</text><line x1="240" y1="34" x2="240" y2="214" class="ax" stroke-dasharray="3 3"/><text x="8" y="62" class="lbl">납축 0°C</text><rect x="110" y="48" width="213" height="20" fill="var(--text-muted)" fill-opacity="0.35"/><rect x="323" y="48" width="24" height="20" fill="var(--text-muted)" fill-opacity="0.7"/><text x="8" y="104" class="lbl">납축 -18°C</text><rect x="110" y="90" width="133" height="20" fill="var(--accent)" fill-opacity="0.35"/><rect x="243" y="90" width="26" height="20" fill="var(--accent)"/><text x="276" y="105" class="val">51~61</text><text x="8" y="146" class="lbl">LFP 0°C</text><rect x="110" y="132" width="237" height="20" fill="var(--text-muted)" fill-opacity="0.35"/><rect x="347" y="132" width="21" height="20" fill="var(--text-muted)" fill-opacity="0.7"/><text x="8" y="188" class="lbl">LFP -18°C</text><rect x="110" y="174" width="198" height="20" fill="var(--text-muted)" fill-opacity="0.35"/><rect x="308" y="174" width="26" height="20" fill="var(--text-muted)" fill-opacity="0.7"/><text x="340" y="189" class="val">76~86</text><text x="296" y="63" class="val" text-anchor="end">82~91</text><text x="320" y="147" class="val" text-anchor="end">91~99</text></svg><figcaption>온도에 따른 12V 배터리 가용 에너지(진한 부분이 시험 범위). Bauknecht 외, Batteries 2023의 시험값입니다.</figcaption></figure>

추위에 납축전지의 화학 반응과 전해액 속 이온 이동이 느려져 전압이 빨리 떨어지고, 같은 차단 전압에 더 일찍 닿기 때문입니다. 전기차 관점에서 보면 뜻이 분명합니다. 대기 전력이 여름과 같아도 영하 18°C 같은 한파에는 시험 조건 기준으로 꺼낼 수 있는 에너지가 절반 수준까지 줄어, 바닥에 닿기까지의 여유가 그만큼 짧아집니다. 짧은 거리만 다니고 오래 세워 두는 차라면 LDC가 채우는 시간보다 비우는 시간이 길어 더 불리합니다.

2021년 현대차그룹 자료에 따르면 당시 최신 현대차 하이브리드에는 납축전지 대신 LFP 12V 배터리가 들어갑니다. 위 시험 결과대로라면 추위에 더 강한 화학입니다. 다만 이런 차는 과방전을 막으려고 배터리 스스로 전원을 끊는 보호 장치가 있어, 방전처럼 보이는 상황이 실제로는 보호 차단일 수 있다고 같은 자료는 설명합니다. 내 차의 12V가 어떤 종류인지는 설명서의 배터리 항목에서 확인할 수 있습니다.

## 충전 장치가 고장 나면 달리다가도 멈춥니다

처음에 든 리콜이 바로 LDC 쪽 고장입니다. NHTSA에 제출된 2024년 3월 리콜 보고서(24V-204)는 아이오닉 5·6, 제네시스 GV60·GV70 전동화 모델·G80 전동화 모델의 ICCU가 특정 전기 부하 조건에서 내부 부품이 손상돼 퓨즈가 끊어질 수 있다고 적었습니다. 원인으로는 과전류, 고전압 배터리 충전이 끝날 때의 과전압, 열 부하를 들었습니다. 퓨즈가 끊기면 12V가 충전되지 않습니다.

차는 바로 서지 않습니다. 보고서에 따르면 고장 뒤 차는 안전 모드로 들어가 구동력을 줄이며, 첫 고장부터 약 22\~45분 동안 움직일 수 있습니다. 경고등이 켜진 채 계속 달리면 결국 모든 구동력을 잃을 수 있습니다. 2024년 11월의 추가 리콜(24V-868, 14만 5,235대)은 고장 부품을 금속 산화막 반도체 트랜지스터(MOSFET)로 특정했고, 충전 시작과 끝의 과전압을 막도록 LDC 출력 전압을 천천히 올리는 '소프트 스타트' 소프트웨어를 넣었습니다. 두 리콜 모두 소프트웨어 수정과 함께 필요하면 ICCU와 퓨즈를 바꿉니다.

이 사례는 12V 방전이 '오래 세워 둬서'만 생기지 않는다는 점을 보여 줍니다. 주행 중 12V 관련 경고가 뜨면 충전 장치 쪽 고장일 수 있으니, 계속 달리기보다 안전한 곳에 세우고 점검을 받는 편이 맞습니다. 해당 차종이라면 리콜 조치를 받았는지부터 확인하면 됩니다.

## 방전을 줄이는 운용

원리에서 나오는 대책은 단순합니다. 먼저 상시 전원 기기를 줄입니다. 블랙박스 주차 녹화는 겨울철이나 장기 주차 때 끄거나 녹화 시간을 짧게 잡으면, 제조사 보호 기능이 막지 못하는 소모를 직접 줄일 수 있습니다. 다음으로 오래 세워 둘 계획이 있으면 그 전에 충분히 주행하거나 충전해 LDC가 12V를 채울 시간을 줍니다. 마지막으로 납축전지는 오래 쓰면 용량이 줄어 추위에 버틸 여유도 작아지므로, 겨울 전에 상태를 점검받아 두면 좋습니다. 설명서도 12V 배터리가 노화되면 세이버+가 방전을 막지 못한다고 적었습니다.

이미 방전됐다면 12V만 살리면 됩니다. 아이오닉 5 긴급 대응 안내서는 점프 스타트 때 도와주는 배터리가 12V인지 확인하라고 안내합니다. 12V로 제어기가 깨어나 READY 상태가 되면 그다음부터는 LDC가 구동 배터리로 12V를 다시 채웁니다. 차종마다 점프 단자 위치와 절차가 다르니 설명서의 '배터리 방전 시' 항목을 따르면 됩니다.

추위가 구동 배터리에 주는 영향은 [겨울철 전기차 주행거리가 줄어드는 이유](/blog/winter-ev-range/)에서, 차 밖으로 전기를 꺼내 쓰는 인버터 이야기는 [V2L 사용 시간 계산](/blog/ev-v2l-power-time/)에서 더 자세히 다뤘습니다. LFP라는 배터리 화학이 추위와 수명에서 어떤 성격인지는 [LFP와 NCM의 차이](/blog/lfp-vs-ncm-battery/)에 정리했습니다.
