# Acumelo 교육 카테고리 및 사업 방향 검증 보고서

- 작성일: 2026-12-30
- 관점: 직접 자본을 투자하고 5년간 운영할 창업자·대표이사
- 표기 원칙: **[사실]** 공식 출처나 홈페이지 원본에서 확인한 내용 · **[판단]** 확인된 사실을 바탕으로 한 전략적 판단·추정. 시장규모와 수요 수치는 만들어내지 않았으며, 수치는 모두 출처가 있는 것만 적었습니다. 벤더가 스스로 밝힌 수치는 "(벤더 발표)"로 표시했습니다.

---

## 0. 홈페이지 확인 범위 (먼저 밝혀둘 사항)

- 제공된 raw.githack.com 주소는 이 작업 환경의 네트워크 정책에 막혀 **직접 접속하지 못했습니다.**
- 대신 **같은 커밋(75b30f9)의 원본 파일**을 GitHub(raw.githubusercontent.com)에서 내려받아 HTML, 화면 문구(국문·영문), 내장 데이터(교육분야 6개, 강사 11명, 커리큘럼, 미디어 목록)를 모두 분석했습니다. 따라서 **콘텐츠와 정보구조는 실제와 같습니다.**
- 다만 이미지·영상 파일은 받지 않았고 브라우저 렌더링도 하지 않았습니다. 그래서 **시각 디자인(레이아웃, 색, 영상 품질)은 직접 확인하지 못했습니다.** 디자인 평가는 원본 코드와 문구 수준에서만 했습니다.

### 원본에서 확인한 핵심 사실 [사실]
| 항목 | 확인 내용 |
|---|---|
| 상위 메뉴 | Education / Instructors / About / Enquiries |
| 슬로건 | "AI EDUCATION & CREATIVE PRACTICE", "Learn AI. Make it.", "LEARNING WITH CREATIVE ENERGY" |
| 대상 표기 | 히어로: "Practical AI programmes for **businesses, institutions and universities**". JavaScript가 꺼졌을 때 보이는 About 문구: "for **professionals, university students and people preparing for their careers**". JavaScript가 켜졌을 때의 About: "working professionals and teams" |
| 대표 노출 | 히어로 키워드 "AUTOMATION · RAG · AGENTS", 메인 강조 섹션 "IN FOCUS / RAG & AGENTS", 별도 섹션 "Interactive AI (Unity·Unreal·디지털휴먼)" |
| 교육분야 | 6개, 분야마다 대상·학습목표·5단계 커리큘럼·예시 결과물·선수지식 있음 |
| 강사 | 11명. **이력·소개·역할이 모두 비어 있음.** 강사별 커리큘럼 26건 모두 `pending`. 한 강사(Chris)가 6개 분야를 모두 담당 |
| 미디어 | 시연·프로젝트 영상이 "illustrative(예시용)"이며 "temporary synthetic English voices(임시 합성 음성)", "not live software recordings, … not actual student results"라고 고지됨 |
| 운영 주체 | 푸터: Zionnetwork(서울 서초구) 운영 브랜드. **UAE 법인, 인허가 정보 없음** |
| 없는 정보 | 교육 기간·시간, 가격대, 레벨, 직무·산업별 탐색, 고객사례, 고객 로고, 성과지표, 보안·데이터 처리 FAQ, 브로슈어 다운로드 |

> **가장 시급한 문제 [판단]:** 사업 철학은 "현업 실무자만 대상"이고 취업준비생과 학생은 제외한다고 했는데, 홈페이지에는 "universities", "university students", "people preparing for their careers"가 그대로 남아 있습니다. B2B 구매 담당자에게 정체성이 흐릿하다는 신호를 줍니다. 카테고리를 바꾸기 전에 바로 고쳐야 합니다.

---

## 1. 최종 결론 및 추천 교육 카테고리 수

### 결론 요약
1. **현재 6개 분야는 실무자 대상 AI 교육의 "주제 범위"로는 대체로 맞습니다. 하지만 "분류체계"로서는 구조적 결함이 있습니다.** 가장 큰 결함은 세 가지 축이 한 레벨에 섞여 있다는 점입니다.
   - 역량 축: 자동화, 데이터, 개발
   - 직무 축: 마케팅·세일즈
   - 산출물 매체 축: 디자인·콘텐츠
   
   이 때문에 마케터, 부동산 중개인, 건축가, 교육자, 법무 직원 같은 실제 고객이 어디로 가야 할지 헷갈립니다.
2. **추천안: 상위 카테고리는 "업무 역량(Capability)" 기준 6개로 둡니다. 여기에 직무(Role), 산업(Industry), 수준(Level)이라는 보조 탐색 축 3개를 겹칩니다(2단 구조).**
   - 개수는 현재와 같은 6개지만 **구성은 다릅니다.** 4개를 재정의하고, 1개를 신설하고(전 직원 대상 AI 활용 역량), 1개를 상위에서 해체했습니다(마케팅·세일즈는 직무 경로로 이동).
   - "개수 6"은 기존안의 영향이 아니라 아래 근거로 정했습니다. 5개안과 7~8개안도 비교 검토했습니다(5장).
3. **사업 초기에는 6개를 모두 동시에 팔지 않습니다.** 판매 우선순위는 아래와 같습니다(13장).
   - 경영진 브리핑 → 전사 AI 활용 교육 → 업무자동화·에이전트 → 맞춤형 AX 프로젝트 스프린트
   - 6개 카테고리는 "보여주는 체계"이고, 처음 12개월의 **매출은 3~4개 상품에 집중**합니다.

### 최종 추천 상위 카테고리 (6개)
| # | 한글 | 영문 | 한 줄 정의 |
|---|---|---|---|
| 01 | AI 전략·리더십 | **AI Strategy & Leadership** | 어디에 AI를 쓰고, 어떻게 도입·관리·측정할지 결정하는 역량 (거버넌스 포함) |
| 02 | AI 활용 역량·업무생산성 | **AI Fluency & Productivity** | 모든 직원이 일상 업무(문서·리서치·회의·분석 보조)에서 AI를 안전하고 능숙하게 쓰는 역량 |
| 03 | 업무자동화·AI 에이전트 | **Workflow Automation & AI Agents** | 반복 업무와 고객응대를 노코드·로우코드 자동화와 에이전트로 바꾸는 역량 |
| 04 | AI 데이터 분석·의사결정 | **Data Analytics & Decision Intelligence** | 업무 데이터를 정리·분석·예측해 의사결정 근거로 만드는 역량 |
| 05 | AI 콘텐츠·크리에이티브 제작 | **Content & Creative Production** | 이미지, 영상, 3D, 디자인, 다국어 카피를 브랜드 기준에 맞게 만드는 역량 |
| 06 | AI 엔지니어링·서비스 개발 | **AI Engineering & Applications** | 코드로 AI 서비스·RAG·에이전트를 만들고 평가·배포·운영하는 역량 (실시간 3D·인터랙티브 AI 포함) |

**보조 탐색 축**
- **By Role(직무):** 경영진, 관리자, 마케팅, 영업·사업개발, 재무·회계, HR, 운영, 고객서비스, 법무·컴플라이언스, 교육·L&D, 디자이너, 개발자
- **By Industry(산업):** 공공기관, 금융·전문서비스, 부동산·건설·건축, 의료 행정, 교육기관, 제조·R&D, 호스피탈리티·관광, 리테일·이커머스
- **By Level(수준):** Foundation(입문) / Practitioner(실무) / Advanced(고급·빌더)

**기업 구매자용 별도 메뉴(For Organizations)**
- 전사 AI Fluency 롤아웃
- 경영진 프로그램
- AX 프로젝트 스프린트
- 사내 AI 챔피언 양성
- 맞춤형 교육

---

## 2. 국내외 교육시장 조사 결과

### 2-1. 확인된 시장 변화 [사실 + 출처]
| 변화 | 근거 (출처는 16장) |
|---|---|
| **AI 스킬이 기업 수요 1순위** | WEF *Future of Jobs Report 2025*: 가장 빠르게 성장하는 스킬 1위가 "AI and big data". 고용주의 63%가 스킬 격차를 2025~2030년 전환의 최대 장애물로 꼽음 |
| **AI 리터러시가 전 직원의 기본 조건이 됨** | LinkedIn Economic Graph(미국): AI 리터러시를 요구하는 채용공고가 전년 대비 70% 이상 증가. 직장에서 정식 AI 교육을 받는 근로자는 14%. LinkedIn *Skills on the Rise 2026*: AI engineering, operational efficiency, AI business strategy가 상위 |
| **직무별(role-based) 트랙이 업계 표준이 됨** | Coursera GenAI Academy는 일반 사용자, 경영진, 직무팀 3개 트랙. Udemy Business는 리더, 비즈니스 전문가, 기술 전문가로 구분한 경로. DataCamp는 "공통 기반 → 직무별 경로". Microsoft AI Skills Navigator는 마케팅·재무·HR·운영·IT 대상 플레이리스트. **두바이 정부 AI+ 프로그램도 리더십, CAIO, 프로덕트 오너, 관리자, 일반직원 등 역할 기반 트랙** |
| **에이전트(Agentic AI)가 가장 빠르게 늘어난 신규 주제** | Pluralsight *Tech Learning Pulse 2026*: agentic AI가 2026년 가장 인기 있는 학습 주제 중 하나(벤더 발표). Stanford Online "Agentic AI" 프로그램, CMU Tepper "Leading with Agentic AI", DeepLearning.AI의 에이전트 단기과정 다수 |
| **"배우는 AI → 실행하는 AI"로 이동** | 멀티캠퍼스: 에이전트 제작, 현업 과제 해커톤, 평가를 연결한 AX 교육(전자신문 2026.06). Pluralsight AI Ready: 강사 주도 교육, 진단, 전담 PM을 묶은 관리형 상품. DataCamp AI Academy: 챔피언 네트워크, train-the-trainer, 직무별 성과 추적 |
| **경영진 교육의 단가와 수요** | MIT Sloan AI Executive Academy 2주 과정 US$19,500. CMU Tepper Transformational AI 2일 과정 US$4,500(대면)/US$2,500(온라인). Wharton AI for Business(온라인) US$850. HBS Online AI Essentials for Business US$1,850~1,949 (출처마다 가격이 다름) |
| **빅테크의 무료·저가 교육 확산** | Google AI Essentials(약 5시간), OpenAI Academy(무료, 2025.12 인증과정 발표), Anthropic Academy(AI Fluency 무료 과정과 수료증), AWS Skill Builder(무료 리소스 1,000개 이상), NVIDIA DLI(일부 무료). **기초 지식 교육은 이미 무료 시장입니다** |
| **UAE 정부 주도 대규모 교육** | UAE National AI Strategy 2031 목표 5(인재 양성). 두바이 AI+ 프로그램(정부직원 5만 명 목표, 2026.04). Dubai AI Academy(DIFC Dubai AI Campus 내, 2025.04 출범, 리더 1만 명 목표). UAE–Microsoft 10만 명 교육 협력(GITEX 2025). MBZUAI Executive Program(16주), Global AI Leadership Program(5일) |
| **규제가 교육 수요를 만듦** | EU AI Act 제4조: AI 제공자와 배포자는 직원의 AI 리터러시를 확보해야 함(2025.02.02 적용). UAE PDPL(연방법령 2021년 제45호, 2022.01.02 시행). DIFC·ADGM은 별도 법체계 |
| **한국 시장** | 패스트캠퍼스: 직무별(사업개발, 마케팅, 기획, AI PM) 생성형 AI 과정 + 재직자 내일배움카드 과정. 휴넷: 'AX 칼리지'(마케팅, R&D, 경영진 등 직무별), AI 교육 의뢰 기업 수가 2024년 대비 4배 이상(회사 발표). 인프런: 기업교육에서 AI/AX 강의 870개 이상(회사 발표). 멀티캠퍼스: 직무별 실행형 AX 교육 |

### 2-2. 시장 변화에서 끌어낸 시사점 [판단]
1. **"툴 사용법" 교육은 가격이 0에 가까워집니다.** 빅테크 아카데미가 무료로 풀고 있습니다. 소규모 기업이 돈을 받을 수 있는 것은 두 가지입니다.
   - 고객사 업무에 맞춘 적용(맞춤화)
   - 실제로 작동하는 결과물(자동화, 에이전트, 대시보드)과 그 성과 측정
2. **글로벌 플랫폼은 모두 "직무별 경로"를 내세웁니다.** 하지만 그 직무 경로는 대부분 **역량·주제 단위 콘텐츠를 직무별로 다시 묶은 큐레이션**입니다(Coursera Skills Tracks, Udemy Skills Mapping, Microsoft 플레이리스트). 즉 업계의 실제 구조는 **"콘텐츠는 역량 단위로 만들고, 판매·탐색은 직무 단위로"** 하는 2단 구조입니다.
3. **경영진 교육은 단가가 가장 높고 B2B 영업의 문을 여는 상품입니다.** MIT, Wharton, CMU, MBZUAI 모두 별도 트랙을 운영합니다. UAE에서는 정부·준정부 기관(MBZUAI, Dubai AI Academy)이 같은 시장에 있습니다. 경쟁자이면서 잠재 파트너입니다.
4. **거버넌스·책임 있는 AI는 모든 경영진 과정에 들어 있습니다**(MBZUAI 'AI Policymaking and Ethics', Dubai AI Academy 'ethical frameworks', CMU 'Responsible human-AI'). 현재 Acumelo 체계에는 이 부분이 사실상 없습니다.

---

## 3. 벤치마킹 대상 기관별 교육 분야 비교표

총 21개 기관을 조사했습니다. 공식 페이지 기준이며 URL은 16장에 있습니다.

| 기관 | 유형 | 상위 분류 방식 | 직무별 | 수준별 | 기업 맞춤 | Acumelo 시사점 |
|---|---|---|---|---|---|---|
| MIT Sloan Exec Ed | 대학 경영진 | 주제(AI, Digital Business) + 형식(대면/온라인/아카데미) | 약함 | 경영진 중심 | 맞춤형 프로그램 있음 | 경영진 상품은 "전략·조직·리더십" 언어로 팔아야 함 |
| Stanford Online / HAI | 대학 전문교육 | 기술 깊이(전문가 인증, 대학원) + 경영진(HAI) | 약함 | 명확(전문가 인증 vs 대학원) | HAI Custom Exec Ed | 신규 "Agentic AI" 프로그램 → 에이전트가 독립 주제로 부상 |
| Harvard (HBS Online) | 대학 온라인 | AI Essentials for Business → AI for Leaders (2단계) | 없음 | 명확(입문→리더) | 그룹 등록 | 2단계 진급 구조가 단순하고 효과적 |
| Wharton Exec Ed | 대학 경영진 | 주제(AI & Analytics) + 기능(AI in Marketing) | **기능별 과정(마케팅)** | 경영진/중간관리자 | 4인 이상 그룹 혜택 | 직무 특화(마케팅) 과정은 상위 카테고리가 아니라 개별 과정으로 운영 |
| CMU Tepper Exec Ed | 대학 경영진 | 주제별 단기과정 + 인증(TEU 누적 → Executive Leadership + AI) | 커뮤니케이션 등 기능 과정 | 경영진 | **Kearney와 공동 프로그램(피츠버그·두바이)** | 단기 과정을 누적하는 인증 구조 / 두바이에서 이미 경쟁 중 |
| MBZUAI (The Academy) | UAE 대학 | MEP(16주 경영진), GAILP(5일) | 정부·기업 리더 | 고위직만 | 현장 방문, 정책 | UAE 고위직 시장은 MBZUAI가 선점. Acumelo는 중간관리자·실무자에 집중해야 함 |
| Dubai AI Academy / Dubai AI Campus | UAE 공공 | 공개과정 + 맞춤과정, 리더 중심 | 정부 직원 | — | 맞춤과정 있음 | 정부 대상은 경쟁보다 파트너·하도급 경로가 현실적 |
| Digital Dubai AI+ | UAE 정부 | **역할 기반 트랙**(리더십, CAIO, 프로덕트 오너, 관리자, 일반직원) | 강함 | 역할 = 수준 | 정부 전용 | UAE 구매자는 역할 기반 언어에 익숙함 |
| Coursera for Business | 글로벌 플랫폼 | GenAI Academy: 전 직원 / 경영진 / 직무팀 | 강함(Skills Tracks) | 역할·경험별 | 대시보드, 인증 | "전 직원·경영진·직무팀" 3분할은 B2B 구매 단위와 일치 |
| Udemy Business | 글로벌 플랫폼 | 주제 카탈로그 + AI가 생성하는 직무 경로 | 리더/비즈니스/기술 | 숙련도별 | Skills Mapping | 경로 큐레이션은 플랫폼이 강함 → Acumelo는 라이브·프로젝트로 차별화 |
| LinkedIn Learning | 글로벌 플랫폼 | 비즈니스 / 기술 / 크리에이티브 | 강함 | 있음 | 리포트 | "크리에이티브"를 독립 축으로 둔 사례 (콘텐츠 카테고리의 근거) |
| edX for Business | 글로벌 플랫폼 | AI Academy: AI Foundations → AI for Leaders | 중간 | 2단계 | Enterprise 카탈로그 | 대학 + 빅테크 콘텐츠 연합 |
| DataCamp for Business | 데이터·AI 전문 | AI 리터러시 / 데이터 / AI 엔지니어링 | 리더/비즈니스/기술 | 명확 | **AI Academy: 전사 인식교육 → 코호트 → 챔피언 → 성과 추적** | 전사 롤아웃 운영 모델은 그대로 참고할 가치가 큼 |
| Pluralsight | 기술 전문 | AI Academy(3단계), AI Ready(엔지니어링) | 기술 직군 | 3단계 | 관리형 + 전담 PM | 개발자 교육은 "관리형 프로그램 + 진단"으로 판매 |
| DeepLearning.AI | AI 전문 | 기술 주제(Agents, RAG, MLOps 등) + 비즈니스 트랙 | 엔지니어 / 비기술팀 | 있음 | 팀 구독 | 기술 주제는 매주 바뀜 → 상위 분류에 기술명을 쓰면 안 됨 |
| Microsoft (AI Skills Navigator) | 빅테크 | 비즈니스 ~ 기술 플레이리스트, AI 리터러시, 에이전트 관리 | 강함 | 있음 | M365 내 배정 | UAE 기업에서 M365 보급률이 높을 것으로 봄 [판단] → Copilot 활용교육 수요 |
| Google (Grow with Google) | 빅테크 | AI Essentials, AI Professional Certificate | 약함 | 입문 | SMB 대상(미국 한정 혜택) | 입문 교육은 무료 경쟁 |
| AWS Skill Builder | 빅테크 | 의사결정자 / 개발자 / 경영진 | 역할별 | 있음 | 팀 구독 | 경영진 1일 과정 형식 |
| NVIDIA DLI | 빅테크 | 기술 주제 + 엔터프라이즈 패키지(진단, 워크숍, 경영진 브리핑) | 기술 중심 | 있음 | **교육 수요 진단 → 경로 → 리포트** | 상품 패키징 방식 참고 |
| OpenAI Academy | AI 기업 | 무료 과정 + 인증(2025.12~) | 약함 | 입문 | — | ChatGPT 기본기는 무료 |
| Anthropic Academy | AI 기업 | AI Fluency(기본) + 대상별 버전(교육자, 소기업, 비영리, 빌더, 크리에이티브) | 대상별 | 있음 | — | "AI Fluency"라는 용어가 글로벌 표준어로 자리잡는 중 → 카테고리명에 채택 |
| 패스트캠퍼스 기업교육 | 한국 | 직무별(사업개발·마케팅·기획·PM) + 개발 | **강함** | 있음 | 맞춤 아카데미 | 한국 구매자는 직무 언어로 삼 |
| 휴넷 | 한국 | AX 칼리지(직무별: 마케팅·R&D·경영진) | 강함 | — | 지원사업 연계 | 정부 지원금과 연계하는 판매 방식 |
| 멀티캠퍼스 | 한국 | 직무별 실행형 AX(에이전트·해커톤·평가) + 휴먼스킬 | 강함 | — | AI 스튜디오 실습환경 | 실습환경 자체가 경쟁력 |
| 인프런 기업교육 | 한국 | AX 교육 입문~고급 단계(툴 → 프롬프트 → RAG → 에이전트) | 중간 | **명확** | 맞춤 | 수준 사다리 예시 |

러닝스푼즈는 공식 과정 체계를 확인하지 못해 비교에서 뺐습니다.

**비교에서 나온 결론 [판단]**
- 상위 분류를 "**기능 부서명**"(마케팅, HR, 재무…)으로 한 곳은 대부분 **콘텐츠가 수천 개인 대형 플랫폼**이거나 **그 직무만 다루는 전문 과정**입니다.
- 강사 주도형 소규모 기업에는 "**역량 단위 상품 + 직무·산업별 큐레이션**" 구조가 유지비 대비 효과가 가장 좋습니다.

---

## 4. 기존 6개 교육 분야의 장단점 분석

### 4-1. 전체 구조 평가
**장점 [판단]**
- 생성형 AI 실무교육의 핵심 주제(자동화, 전략, 콘텐츠, 데이터, 마케팅, 개발)를 빠짐없이 덮습니다.
- 분야마다 "문제 → 학습 → 결과물 → 선수지식"이 정리되어 있습니다. 특히 결과물 중심 커리큘럼(5단계, 단계마다 산출물)은 글로벌 기준으로도 좋은 수준입니다.
- 서로 겹치는 부분에 경계를 직접 적어 두었습니다. 예: Workflow의 에이전트는 "도구 설정", Development의 에이전트는 "코드 구현". 설계 의도가 성숙합니다.
- 노코드 자동화(n8n)와 RAG·에이전트 개발을 둘 다 갖고 있어 "입문부터 개발자까지"라는 목표를 실제로 소화할 수 있습니다.

**구조적 문제점 [판단]**
1. **분류 축이 섞여 있습니다.** 역량(자동화, 데이터, 개발), 직무(마케팅·세일즈), 매체(디자인·콘텐츠), 관리(전략·PM)가 같은 레벨에 있습니다. "마케터가 광고영상을 만든다"는 요구는 Marketing과 Design 양쪽에 걸립니다.
2. **"전 직원 대상 AI 활용" 상품이 독립되어 있지 않습니다.** B2B에서 가장 흔한 구매 단위는 전사 AI 리터러시·Copilot/ChatGPT 도입 교육입니다(Coursera, DataCamp, Microsoft, 두바이 AI+ 모두 이것이 기본층). 그런데 이 상품이 Workflow Automation의 일부(문서·이메일·보고서)에 묻혀 있습니다. 결과적으로 "자동화"라는 이름이 입문자에게 부담을 줍니다.
3. **거버넌스·책임 있는 AI·보안이 없습니다.** 경영진·공공·금융·의료 구매자에게 꼭 필요한 주제이고, 규제(EU AI Act 제4조, UAE PDPL)가 수요를 만드는 영역입니다.
4. **산업 관점이 없습니다.** UAE 핵심 산업(부동산, 관광·호스피탈리티, 공공, 금융, 의료)으로 들어가는 입구가 없습니다.
5. **수준(레벨) 체계가 보이지 않습니다.** 선수지식 문구는 있지만, 구매자가 "입문·실무·고급"으로 고를 수 없습니다.
6. **Design & Content가 너무 넓습니다.** 이미지, 영상, UI/UX, 3D, 캐릭터, 글쓰기, 음악 7개 매체가 한 분야에 들어 있습니다. 강사 한 명이 다 가르칠 수 없고, 구매자는 무엇을 사는지 알기 어렵습니다.
7. **Application Development에 성격이 다른 두 시장이 섞여 있습니다.** 하나는 사내 개발자용 LLM·RAG 교육이고, 다른 하나는 게임·XR·Unity·Unreal입니다. 구매자, 강사, 장비, 영업 채널이 모두 다릅니다.
8. **브랜드 메시지와 사업 철학이 어긋납니다.** "Creative practice", "Learn AI. Make it.", "RAG & Agents"를 전면에 내세워 크리에이터나 개발자 지향으로 보입니다. 사업 철학은 "생산성, 비용절감, 매출 향상"인데 히어로에는 ROI 언어가 없습니다.

### 4-2. 분야별 평가
| 기존 분야 | 장점 | 문제점 | 판정 |
|---|---|---|---|
| 01 AI Workflow Automation | 수요가 가장 크고 ROI 설명이 쉬움. n8n·에이전트가 시의적절 | 기본 AI 활용(문서·이메일)과 자동화(n8n)가 섞여 수준 차이가 큼 | **분리**: 02 AI Fluency + 03 Automation & Agents |
| 02 AI Strategy & PM | 경영진·PM 대상. 요구사항·검증·성과관리 커리큘럼이 탄탄함 | 거버넌스·리스크·변화관리·벤더 평가가 없음. "PM"이 프로젝트 관리 자격증 교육으로 오해될 수 있음 | **확장·재명명**: AI Strategy & Leadership (거버넌스 포함) |
| 03 AI Design & Content | 생성형 AI의 가장 눈에 띄는 영역. 시연 효과가 큼 | 7개 매체가 과도함. 음악·캐릭터는 B2B 구매 가능성이 낮음. 마케팅과 겹침 | **재정의**: Content & Creative Production (비즈니스 목적별로 묶고 음악·캐릭터는 하위 선택 모듈로) |
| 04 AI Data Analytics | 재무·운영·HR까지 넓게 수요가 있음. 의사결정 보고서 중심이 좋음 | "예측"이 선언만 있고 구체성이 낮음. 직무별(HR·재무) 응용이 안 보임 | **유지·강화**: Decision Intelligence로 확장 (예측, 피플 애널리틱스, FP&A) |
| 05 AI Marketing & Sales | 구매력이 큰 부서 | 유일한 "직무" 카테고리라 축이 섞임. 콘텐츠·데이터·자동화와 70% 이상 겹침 [판단] | **상위에서 해체 → 직무 경로로**: "Marketing", "Sales & BD" Role Path |
| 06 AI Application Development | 개발자 수요와 높은 단가. RAG·에이전트 커리큘럼이 우수 | 게임·XR·Unity·Unreal이 섞여 정체성이 흐려짐. 평가(Evals)·보안·LLMOps가 약함 | **유지·재구성**: AI Engineering & Applications. 실시간 3D는 "시그니처 고급 트랙"으로 |

---

## 5. 독립적으로 설계한 새로운 교육 분류체계

### 5-1. 비교한 대안 5가지
| 대안 | 구조 | 장점 | 단점 | 평가 |
|---|---|---|---|---|
| A. 현행 유지 | 6개 혼합축 | 비용 0, 이미 만든 콘텐츠 | 4장의 구조적 문제가 그대로 | 탈락 |
| B. 직무(부서) 기준 8~10개 | 경영진/마케팅/영업/재무/HR/운영/디자인/개발… | 실무자 직관성 최고. 한국 구매자에게 익숙함 | 직무마다 전문 강사와 콘텐츠가 필요함 → 소규모 기업은 유지 불가. 같은 자동화 내용을 8번 반복 제작. 직무 밖 고객(부동산·법무·의료)은 또 빠짐 | 탈락 (보조축으로 채택) |
| C. 대상 수준 3개 | Leaders / Professionals / Builders | 단순하고 구매 단위와 일치 | 너무 굵음. "광고영상 제작"을 어디서 찾을지 알 수 없음 | 탈락 (Level 축으로 채택) |
| D. 산업 기준 | 부동산/금융/공공/의료… | 높은 차별화와 단가 | 산업 전문가 확보가 어려움. 초기 레퍼런스 없음 | 탈락 (산업 패키지로 채택) |
| **E. 역량 6 + 직무·산업·수준 3축 (추천)** | 6개 역량 카테고리 + 필터·경로 | 콘텐츠 제작은 역량 단위로 효율적, 탐색은 직무·산업 단위로 직관적. 기술이 바뀌어도 상위 분류 유지 | 정보구조가 복잡해질 위험. 필터 설계를 잘해야 함 | **채택** |

### 5-2. 상위 카테고리 개수의 근거
- **[판단] 5~7개가 적정 범위입니다.**
  - 내비게이션 상위 메뉴는 한눈에 비교할 수 있는 범위여야 합니다. 3~4개는 너무 굵어 "광고영상", "매출예측" 같은 구체적 요구를 받아내지 못합니다. 8개를 넘으면 비교 부담이 커지고 중복이 늘어납니다.
  - 강사 주도 소규모 기업에서 **카테고리 1개 = 대표 강사 1명 이상 + 표준 과정 3개 이상**을 유지해야 신뢰가 생깁니다. 현재 강사 11명(프로필 미완성)으로 지킬 수 있는 상한은 6개 정도입니다.
- **5개안(Fluency와 Automation 통합)도 검토했습니다.** 하지만 다음 이유로 6개를 택했습니다.
  - 전사 리터러시(전 직원, 대규모, 반복 판매)와 자동화(프로세스 담당자, 프로젝트형)는 구매자, 가격, 강사, 레벨이 다른 별도 상품입니다(Coursera, DataCamp, 두바이 AI+ 모두 전 직원 기본층을 따로 둠 [사실]).
  - 합치면 "자동화"가 입문자를 겁주거나, "생산성"이 자동화 상품의 가치를 떨어뜨립니다.

### 5-3. 분류 기준: "그 교육을 받으면 무엇을 할 수 있게 되는가(역량·결과)"
각 카테고리는 아래 세 질문에 겹침 없이 답해야 합니다.
1. **누가 쓰는가** (전 직원 / 프로세스 담당자 / 분석가 / 제작자 / 개발자 / 리더)
2. **무엇을 만드는가** (의사결정 문서 / 개인 생산성 / 자동화 워크플로우 / 분석 결과물 / 콘텐츠 / 소프트웨어)
3. **코드가 필요한가** (불필요 / 노코드·로우코드 / 필수)

| 카테고리 | 주 사용자 | 결과물 | 코딩 |
|---|---|---|---|
| 01 Strategy & Leadership | 경영진·관리자·PM | 전략, 로드맵, 비즈니스 케이스, 정책 | 불필요 |
| 02 Fluency & Productivity | 전 직원 | 개인 업무 산출물, 개인 AI 어시스턴트 | 불필요 |
| 03 Automation & Agents | 프로세스 담당자, 운영·CS·재무 | 작동하는 워크플로우, 노코드 에이전트 | 노코드·로우코드 |
| 04 Data & Decisions | 분석가, 재무, HR, 기획 | 분석, 예측, 대시보드, 보고서 | 선택(스프레드시트 → SQL·Python) |
| 05 Content & Creative | 마케터, 디자이너, 교육자 | 이미지, 영상, 3D, 디자인, 카피 | 불필요 |
| 06 Engineering & Applications | 개발자, 테크 크리에이터 | AI 앱, RAG, 에이전트, 실시간 3D 앱 | 필수 |

**경계 규칙**
- **에이전트:** 기존 도구 안에서 *설정*하면 03, *코드로 구현*하면 06.
- **챗봇:** 노코드 FAQ·예약봇은 03, 사내 문서 RAG 시스템은 06.
- **AI 서비스 기획:** 무엇을 왜 만들지는 01, 어떻게 만들지는 06.
- **마케팅:** 콘텐츠 제작은 05, 고객 분석은 04, 캠페인·CRM 자동화는 03. 이 셋을 "Marketing" 직무 경로로 묶습니다.

### 5-4. 3~5년 동안 유지 가능한 이유 [판단]
- 상위 분류에 **도구·기술명(n8n, RAG, Unity, 바이브코딩)을 쓰지 않습니다.** 도구는 3단계(세부 과정)에서만 바뀝니다.
- "전략, 활용, 자동화, 분석, 제작, 구축"은 AI 이전부터 있던 **업무 역량의 기본 동사**입니다. 에이전트가 더 발전해도 "자동화·에이전트"는 남고, 멀티모달이 발전해도 "콘텐츠 제작"은 남습니다.
- 가장 큰 변수는 "에이전트가 업무 대부분을 수행하는 시점"입니다. 그때는 02와 03이 합쳐지고 "AI 에이전트 관리·감독(Managing AI Agents)"이 새 기본층이 될 수 있습니다(Microsoft가 이미 "managing agents" 플레이리스트를 언급함 [사실]). 이 시나리오는 15장 리스크에 반영했습니다.

---

## 6. 최종 추천 상위 교육 분야의 한글·영문 명칭

| # | 한글 정식명 | 영문 정식명 | 메뉴용 짧은 이름 | 명칭 선택 이유 |
|---|---|---|---|---|
| 01 | AI 전략·리더십 | AI Strategy & Leadership | Strategy & Leadership | "Project Management"는 PMP류 자격교육으로 오해될 수 있음. 경영대학원들이 쓰는 표준 표현 |
| 02 | AI 활용 역량·업무생산성 | AI Fluency & Productivity | AI Fluency | Anthropic, 각국 정부·기업에서 "AI Fluency/Literacy"가 표준어로 자리잡음. "Literacy"는 다소 기초적인 느낌이라 "Fluency"를 택함 |
| 03 | 업무자동화·AI 에이전트 | Workflow Automation & AI Agents | Automation & Agents | 에이전트 수요가 급증하는 신호를 명칭에 반영 |
| 04 | AI 데이터 분석·의사결정 | Data Analytics & Decision Intelligence | Data & Decisions | "AI Data Analytics"는 ML 전문가 교육처럼 보일 수 있음. 비즈니스 결과(의사결정)를 강조 |
| 05 | AI 콘텐츠·크리에이티브 제작 | Content & Creative Production | Content & Creative | "Design"은 디자이너 전용으로 읽힘. "Production"은 마케터·교육자·부동산 등 비디자이너도 포함 |
| 06 | AI 엔지니어링·서비스 개발 | AI Engineering & Applications | AI Engineering | 2026년 LinkedIn 성장 스킬 1위가 "AI engineering" [사실]. 글로벌 개발자에게 자연스러운 용어 |

- **제외한 명칭:** "AI Workflow Automation"처럼 모든 이름 앞에 "AI"를 붙이는 방식은 버렸습니다. 회사 전체가 AI 교육기업이므로 반복이 불필요하고, 영미권 B2B 사이트에서는 오히려 덜 세련되게 읽힙니다 [판단].
- **예외:** 01·06에는 AI를 붙여야 의미가 명확해서 남겼습니다.

---

## 7. 각 교육 분야별 정의 및 핵심 교육 대상

### 01 AI 전략·리더십 (AI Strategy & Leadership)
- **정의:** 조직이 AI로 무엇을, 왜, 어떤 순서로, 어떤 통제 아래 할지 결정하고, 실행을 관리하고, 성과를 측정하는 역량
- **핵심 대상:** C-레벨·임원, 사업부장, 기획·전략팀, AI/DX 추진 조직, PM·PO, 공공기관 관리자
- **구매자:** CEO/COO, CHRO·L&D, 디지털 전환 책임자
- **수준:** Foundation(경영진 브리핑) → Practitioner(유스케이스·로드맵) → Advanced(AI 리더·CAIO 프로그램)

### 02 AI 활용 역량·업무생산성 (AI Fluency & Productivity)
- **정의:** 모든 직원이 생성형 AI를 일상 업무(작성, 요약, 리서치, 회의, 번역, 기본 분석)에 안전하고 능숙하게 쓰고, 결과를 검증하는 역량
- **핵심 대상:** 전 직원, 신규 AI 도구(Copilot, ChatGPT Enterprise, Gemini, Claude 등)를 도입하는 조직, 전문직(회계·법무·교육), 개인사업자
- **구매자:** HR·L&D, IT(도구 도입 부서), 중소기업 대표
- **수준:** Foundation 중심 + 직무별 플레이북(Practitioner)

### 03 업무자동화·AI 에이전트 (Workflow Automation & AI Agents)
- **정의:** 반복 업무, 문서 처리, 고객 문의·예약을 노코드·로우코드 자동화와 AI 에이전트로 다시 설계하고, 사람의 검토·승인과 예외 처리를 포함해 운영하는 역량
- **핵심 대상:** 운영, 재무·회계, HR, CS, 영업지원, 행정(병원·학교·공공), 중소기업 대표, 프로세스 오너
- **구매자:** COO, 부서장, 중소기업 대표
- **수준:** Practitioner 중심 (Foundation은 02 수료를 권장)

### 04 AI 데이터 분석·의사결정 (Data Analytics & Decision Intelligence)
- **정의:** 업무 데이터를 AI로 정리, 분석, 시각화, 예측하고 한계와 가정을 밝힌 의사결정 근거로 만드는 역량
- **핵심 대상:** 재무·FP&A, HR(피플 애널리틱스), 기획, 영업·마케팅 분석, 운영, 연구원, BI 담당자
- **구매자:** CFO, 부서장, 데이터 조직
- **수준:** Foundation(스프레드시트 + AI) → Practitioner(BI, 예측) → Advanced(SQL·Python + AI)

### 05 AI 콘텐츠·크리에이티브 제작 (Content & Creative Production)
- **정의:** 이미지, 영상, 3D, 디자인, 다국어 카피 등 비즈니스 콘텐츠를 브랜드 기준, 저작권, 표시 의무에 맞게 AI로 기획·제작·검수하는 역량
- **핵심 대상:** 마케터, 디자이너, 영상·3D 제작자, 교육자·L&D, 부동산·건축·호스피탈리티 홍보 담당, 사내 커뮤니케이션팀
- **구매자:** CMO, 브랜드·크리에이티브 리드, 에이전시
- **수준:** Foundation → Practitioner → Advanced(3D·실시간 시각화)

### 06 AI 엔지니어링·서비스 개발 (AI Engineering & Applications)
- **정의:** 코드로 LLM 기반 서비스, RAG, 에이전트를 구현하고 평가, 보안, 배포, 운영(LLMOps)까지 책임지는 역량. 실시간 3D·인터랙티브 AI(Unity·Unreal·디지털휴먼·XR) 고급 트랙 포함
- **핵심 대상:** 사내 개발자, IT팀, 데이터 엔지니어, 스타트업 개발팀, 게임·XR 개발자, 시민개발자(비개발자 빌더)
- **구매자:** CTO, 개발 조직장, IT 부서
- **수준:** Practitioner → Advanced

---

## 8. 각 분야별 세부 교육과정 (8~12개)

> 표기: [F] Foundation / [P] Practitioner / [A] Advanced · ★ 사업 초기 우선 출시

### 01 AI 전략·리더십 — 11개
1. ★[F] **Executive AI Briefing** — 경영진 AI 브리핑: 기회, 리스크, 경쟁 환경 (반일~1일)
2. [P] AI 기회 발굴과 유스케이스 우선순위화 (가치, 실행 가능성, 리스크 매트릭스)
3. [P] AI 도입 전략과 12개월 로드맵 수립
4. [P] AI 비즈니스 케이스와 ROI 산정 (기준선 측정, 비용 모델)
5. [P] AI 신사업·신규 서비스 기획 (사업기획자용)
6. [P] AI 프로덕트·프로젝트 관리 (요구사항, PoC → 파일럿 → 확산, 중단 기준)
7. [P] AI 솔루션·벤더 평가와 조달 (Build vs Buy, RFP, 계약 시 데이터 조항)
8. ★[P] **책임 있는 AI·거버넌스·리스크** (사내 AI 사용정책, 데이터보호: UAE PDPL·DIFC/ADGM, EU AI Act 제4조 리터러시 의무)
9. [P] AI 변화관리와 사내 AI 챔피언 네트워크
10. [P] AI 성과관리: KPI, 도입률, 품질, 비용 대시보드
11. [A] AI Leader Program (다회차 코호트, 실제 사내 과제 1건 완성, 경영진 발표)

### 02 AI 활용 역량·업무생산성 — 11개
1. ★[F] **AI Fluency Foundations** — 생성형 AI의 원리, 한계, 검증 습관, 보안 (전 직원 공통)
2. [F] 프롬프트·컨텍스트 설계 실무 (자료 첨부, 역할, 예시, 평가 기준)
3. [F] 문서·보고서·이메일 작성과 다국어 커뮤니케이션 (영어·아랍어·한국어 번역과 검수)
4. [F] 회의·협업 생산성 (회의록, 요약, 액션아이템, 다국어 회의)
5. [P] AI 리서치·지식업무 (딥리서치, 시장·문헌·특허 조사, 출처 검증)
6. [P] 프레젠테이션·제안서 제작
7. [P] 스프레드시트 업무와 AI (수식, 정리, 간단한 분석)
8. ★[P] **사내 도입 도구별 활용교육** (Microsoft 365 Copilot / ChatGPT Enterprise / Gemini for Workspace / Claude 중 고객사 도구 기준)
9. [P] 나만의 AI 어시스턴트 만들기 (Custom GPT, Projects, Gems)
10. [F] 안전한 AI 사용: 기밀정보, 개인정보, 저작권, 환각 대응
11. [P] **직무별 AI 플레이북** (HR, 재무·회계, 법무, 영업, 교육자, 의료 행정, 부동산 버전. 1일 모듈)

### 03 업무자동화·AI 에이전트 — 10개
1. ★[P] **업무 프로세스 진단과 자동화 기회 매핑** (입력→처리→출력, 반복도, 오류 비용)
2. ★[P] **노코드 자동화 실무** (n8n 중심, Make/Power Automate/Zapier 비교)
3. [P] 문서 처리 자동화 (인보이스, 영수증, 계약서 항목 추출, 분류, 보관)
4. [P] 이메일·문의 분류와 응대 초안 자동화
5. ★[P] **고객응대·예약 챗봇 구축** (노코드, FAQ, 예약, 사람에게 넘기기)
6. [P] CRM·영업 프로세스 자동화 (리드 정리, 후속 메일, 회의 준비)
7. [P] 정기 보고서 자동 생성 파이프라인
8. [P] 업무용 AI 에이전트 설계 (도구 연결, 권한, 승인 단계, 사내 도구 연동)
9. [A] Human-in-the-loop, 예외 처리, 로그, 감사 추적 설계
10. [A] 자동화 운영·확산: 보안, 권한, 비용, 사내 표준화, 자동화 CoE

### 04 AI 데이터 분석·의사결정 — 11개
1. [F] 비즈니스 질문 정의와 데이터 리터러시
2. [F] AI로 데이터 정리·전처리 (Excel·Sheets·Power Query와 AI)
3. ★[P] **대화형 데이터 분석** (AI 데이터 분석 기능 활용과 계산 검증)
4. [P] 시각화·대시보드 (Power BI / Tableau / Looker Studio + AI)
5. ★[P] **매출·수요 예측 실무** (시계열 기초, 시나리오, 예측 한계 설명)
6. [P] 고객 분석과 세분화
7. [P] HR 피플 애널리틱스 (이직률, 채용, 몰입도)
8. [P] 재무·FP&A 분석 (예산 대비 실적, 원가, 현금흐름 시나리오)
9. [P] 텍스트 데이터 분석 (VOC, 설문, 리뷰, 민원)
10. [A] SQL·Python과 AI 코딩 보조로 하는 분석 자동화
11. [P] 의사결정 보고서와 데이터 스토리텔링

### 05 AI 콘텐츠·크리에이티브 제작 — 12개
1. [F] AI 콘텐츠 제작 기초와 브랜드 일관성 시스템 (브랜드 키트, 스타일 가이드, 승인 흐름)
2. [F] 마케팅 카피와 다국어 현지화 (영어·아랍어·한국어)
3. ★[P] **이미지 생성·편집** (광고, 제품, SNS, 배너)
4. ★[P] **AI 광고·숏폼 영상 제작** (스토리보드, 생성, 편집, 자막)
5. [P] AI 아바타·디지털휴먼 영상 (교육, 사내공지, 다국어 안내)
6. [P] 교육자료·프레젠테이션 디자인 (교육자, L&D)
7. [P] UI/UX 디자인과 AI 프로토타이핑
8. [P] 3D 제품 시각화와 모션 (제품 홍보 영상)
9. ★[P] **부동산·건축·인테리어 시각화** (버추얼 스테이징, 매물 영상, 건축 렌더링)
10. [P] 음성·내레이션·사운드 (더빙, 배경음악; 음악 제작은 선택 모듈)
11. [F] 저작권, 라이선스, AI 생성물 표시, 브랜드 안전
12. [A] 실시간 3D 시각화 입문 (Unreal 기반 건축·전시·이벤트 시각화, 06 고급 트랙과 연결)

### 06 AI 엔지니어링·서비스 개발 — 12개
1. ★[P] **AI 코딩 도구로 일하는 개발팀** (바이브코딩, Claude Code, Cursor, Copilot, 코드리뷰·테스트 습관)
2. [F] 비개발자를 위한 AI 앱 프로토타이핑 (시민개발자, 내부 도구)
3. [P] LLM API와 애플리케이션 기초 (프롬프트, 구조화 출력, 함수 호출)
4. ★[P] **RAG 기반 사내 지식 챗봇** (문서 준비, 검색, 재순위, 출처 인용)
5. [P] AI 에이전트 개발 (도구 사용, MCP, 상태, 권한, 멀티에이전트)
6. [A] 평가(Evals), 품질, 가드레일
7. [A] LLMOps: 배포, 모니터링, 비용, 모델 교체
8. [A] AI 보안 (프롬프트 인젝션, 데이터 유출, 권한 관리)
9. [P] 웹·앱 개발과 데이터베이스 연동
10. [A] **실시간 3D·인터랙티브 AI** (Unity·Unreal, AI NPC, 인터랙티브 체험) — 시그니처 트랙
11. [A] **디지털휴먼·XR** (안내 키오스크, 전시, 교육 시뮬레이션)
12. [A] 게임 개발 파이프라인과 AI (Unity 개발자용 에셋, 코드, 테스트 자동화)

---

## 9. 각 분야별 대표 실무 프로젝트 및 결과물

| 분야 | 대표 프로젝트 (고객사 실제 업무 기반) | 결과물 | 구매자에게 보여줄 성과지표 예시 |
|---|---|---|---|
| 01 | 사내 AI 유스케이스 포트폴리오와 12개월 로드맵 | 우선순위 매트릭스, 비즈니스 케이스 3건, AI 사용정책 초안, 로드맵 | 승인된 과제 수, 예상 절감시간, 정책 시행 여부 |
| 02 | "내 업무 TOP3"를 AI로 다시 만들기 | 개인 프롬프트 라이브러리, 맞춤 어시스턴트 1개, 전후 비교 산출물 | 과업당 소요시간 전후 비교, 4주 뒤 활용률 |
| 03 | 실제 부서 프로세스 1개 자동화 | 작동하는 n8n 워크플로우 또는 노코드 에이전트, 운영 매뉴얼, 예외 처리표 | 월 절감시간, 처리 건수, 오류율 |
| 04 | 실제 데이터로 의사결정 보고서와 예측 | 정제 데이터셋, 대시보드, 예측 모델(시나리오), 의사결정 메모 | 보고서 작성시간 단축, 예측 오차 |
| 05 | 실제 캠페인·매물·교육 콘텐츠 세트 | 이미지 세트, 15~30초 영상, 다국어 카피, 브랜드 가이드 | 제작 리드타임과 외주비 전후 비교 |
| 06 | 사내 문서 기반 RAG 챗봇 또는 업무 에이전트 | 배포된 프로토타입, 평가 리포트, 보안 점검표, 운영 문서 | 답변 정확도(평가셋), 응답시간, 비용 |
| 06-시그니처 | 부동산·전시용 인터랙티브 3D 또는 디지털휴먼 안내 | Unreal/Unity 실행 파일, 시연 영상 | 시연 활용(영업·전시), 제작기간 |

> **[판단] 핵심 원칙:** "샘플 데이터 실습"이 아니라 **고객사의 실제 업무·데이터(보안 범위 안에서)로 만든 작동하는 결과물**을 가져가게 해야 합니다. 이것이 무료 빅테크 교육과 가장 확실하게 갈리는 지점입니다. 현재 커리큘럼은 대부분 "sample materials" 기반으로 쓰여 있습니다.

---

## 10. 기존 교육과정의 유지·통합·분리·삭제·신설 비교표

| 기존 분야 / 하위 주제 | 조치 | 새 위치 | 이유 |
|---|---|---|---|
| Workflow: 문서 작성·이메일·보고서 | **분리·이동** | 02 AI Fluency | 전 직원 기본 역량. 자동화와 수준이 다름 |
| Workflow: 업무 프로세스 개선 | 유지 | 03 (진단 과정) | 자동화의 출발점 |
| Workflow: n8n 업무자동화 | 유지 | 03 | 핵심 수요 |
| Workflow: 업무용 AI Agent | 유지·강화 | 03 | 에이전트를 명칭에 반영 |
| Strategy & PM 전체 | **확장·재명명** | 01 | 거버넌스, 변화관리, 벤더 평가, ROI 추가 |
| Strategy: 요구사항 정의·실행 관리 | 유지 | 01-6 AI 프로덕트·프로젝트 관리 | — |
| Design: 이미지·영상 | 유지 | 05 | 수요가 가장 많음 |
| Design: UI/UX | 유지 | 05 | — |
| Design: 3D 콘텐츠 | 유지·특화 | 05 (제품·건축·부동산 시각화) | UAE 부동산·건설 수요와 연결 [판단] |
| Design: 캐릭터 제작 | **축소** | 05 선택 모듈 / 06 디지털휴먼 | B2B 독립 수요가 약함 [판단] |
| Design: 글쓰기 | **이동** | 02 (업무 글쓰기) + 05 (마케팅 카피) | 목적별로 나눔 |
| Design: 음악·사운드 | **축소** | 05-10 선택 모듈 | 독립 B2B 구매 가능성 낮음 [판단] |
| Data Analytics 전체 | 유지·강화 | 04 | 예측, HR, FP&A, 텍스트 분석 추가 |
| Marketing & Sales (상위) | **삭제(해체)** | Role Path: Marketing / Sales & BD | 직무 축. 콘텐츠·데이터·자동화와 중복 |
| Marketing: 시장조사 | 이동 | 02-5 리서치 / 01-5 신사업 | — |
| Marketing: 고객 분석·세분화 | 이동 | 04-6 | — |
| Marketing: 광고·캠페인 기획 | 이동 | 05 + 마케팅 경로 | — |
| Marketing: CRM·영업 지원 | 이동 | 03-6 | — |
| Marketing: 성과 분석 | 이동 | 04 | — |
| Dev: 바이브코딩 | 유지·분화 | 06-1 (개발자) / 06-2 (비개발자) | 대상이 다름 |
| Dev: 웹·앱, DB | 유지 | 06 | — |
| Dev: LLM·RAG·Agent | 유지·강화 | 06 | 평가, 보안, LLMOps 추가 |
| Dev: 테스트·배포 | 유지 | 06-7 | — |
| Dev: 게임·Unity·Unreal·XR·디지털휴먼 | **재배치** | 06 시그니처 고급 트랙 (+05-12 연결) | 메인 노출에서 빼고 차별화 트랙으로 |
| — | **신설** | 01 거버넌스·책임 있는 AI | 규제와 구매자 요구 |
| — | **신설** | 02 AI Fluency 카테고리 | 가장 큰 B2B 구매 단위 |
| — | **신설** | 02 사내 도입 도구별 교육 | Copilot 등 도입 기업 수요 |
| — | **신설** | 02-5 리서치·지식업무 | 연구원, 기획, 법무 수요 |
| — | **신설** | 06 Evals, AI 보안, LLMOps | 개발 교육의 최신 표준 (DeepLearning.AI 트랙 참고) |
| — | **신설** | 직무 경로, 산업 패키지, 레벨 체계 | 탐색성 |
| — | **신설** | For Organizations: 전사 롤아웃, 챔피언 양성, AX 스프린트 | 기업 구매 단위에 맞춤 |

---

## 11. 실제 고객 18명의 교육 분야 선택 시뮬레이션

판정 기준
- ◎ 상위 카테고리만 보고 바로 찾음
- ○ 직무·산업 필터를 쓰면 찾음
- △ 혼란이 있음 → 개선안 필요

| # | 고객 | 현행 체계에서의 선택 (혼란 여부) | 새 체계에서의 선택 | 판정 | 문제와 개선 |
|---|---|---|---|---|---|
| 1 | 매출 예측이 필요한 재무팀 직원 | Data Analytics (예측이 하위 주제로만 있음) | **04** → "매출·수요 예측", Role: Finance | ◎ | 예측 과정을 독립 과정으로 노출 |
| 2 | 고객 문의를 자동화하려는 중소기업 대표 | Workflow? Marketing(CRM)? Dev(Agent)? **3곳에서 헷갈림** | **03** → "고객응대·예약 챗봇" | ◎ | 03과 06 사이에 "코딩 없이 vs 코드로" 안내 배지와 "어떤 과정이 맞을까요?" 진단 퀴즈 |
| 3 | 광고 영상을 만들려는 마케터 | Design & Content vs Marketing & Sales **혼란** | **05** → "AI 광고·숏폼 영상", Role: Marketing 경로에도 노출 | ◎ | 하나의 과정을 여러 경로에 노출(태그) |
| 4 | 사내 챗봇을 만들려는 개발자 | App Development | **06** → "RAG 사내 지식 챗봇" | ◎ | — |
| 5 | 신규 사업을 기획하려는 사업기획자 | Strategy & PM? Marketing(시장조사)? | **01** → "AI 신사업·서비스 기획" + 02 리서치 | ◎ | 01에 신사업 기획을 명시 |
| 6 | 게임을 개발하는 Unity 개발자 | App Development (게임) | **06** → 시그니처 "실시간 3D·인터랙티브 AI", "게임 파이프라인과 AI" | ○ | 고급 트랙이 메인에서 덜 보임 → 06 안에 "Interactive & Real-time AI" 하위 섹션과 전용 랜딩 |
| 7 | 제품 홍보용 3D 영상을 만들려는 디자이너 | Design (3D) | **05** → "3D 제품 시각화와 모션" | ◎ | — |
| 8 | 직원 이직률을 분석하려는 HR 담당자 | Data Analytics (HR 대상이 명시되지 않음) | **04** → "HR 피플 애널리틱스", Role: HR | ◎ | — |
| 9 | 해외사업을 확장하려는 B2B 영업 담당자 | Marketing & Sales | **상위 카테고리만으로는 정답이 없음.** Role: Sales & BD 경로 = 02 리서치·다국어 + 03 CRM 자동화 + 01 신시장 기획 | **△** | **새 체계의 약점.** 영업 직무는 여러 역량에 흩어짐 → "Sales & BD" Role Path 랜딩을 1급 메뉴로 노출하고, 경로 대표 패키지 "AI for B2B Sales (2일)"를 판매 |
| 10 | AI 도입 전략을 세우려는 기업 임원 | Strategy & PM | **01** → Executive Briefing → 로드맵 | ◎ | — |
| 11 | 업무자동화가 필요한 회계법인 직원 | Workflow | **03** → 문서 처리 자동화, Industry: 전문서비스 / **02** 재무 플레이북 | ◎ | 회계·법무는 기밀 데이터 이슈 → 과정 페이지에 데이터 처리 정책 명시 |
| 12 | AI 기반 서비스를 기획하려는 PM | Strategy & PM vs Dev **혼란 가능** | **01** → "AI 프로덕트·프로젝트 관리" (+06-2 프로토타이핑 선택) | ○ | 01과 06에 "기획자용 / 구현자용" 경계 문구 |
| 13 | AI로 수업자료를 만들려는 교육자 | Design? Workflow(문서)? **찾기 어려움** | **05** → "교육자료·프레젠테이션 디자인" + Industry: 교육기관 패키지 | ○ | 교육자 전용 산업 패키지. 주의: 기관 소속 실무자(교사·L&D)이므로 사업 대상에 포함됨 |
| 14 | 부동산 매물을 홍보하려는 중개인 | Design vs Marketing **혼란** | **05** → "부동산·건축·인테리어 시각화" + Industry: Real Estate | ◎ | 두바이 시장 특성상 산업 패키지 최우선 후보 [판단] |
| 15 | 계약서·문서를 관리하는 법률사무소 직원 | Workflow (법무 특화 없음) **△** | **02** → 법무 플레이북·리서치 + **03** → 문서 처리 자동화 + 01 거버넌스(기밀) | ○ | 법무 특화 과정은 전문 강사(법률 배경) 없이는 신뢰가 낮음 → 초기에는 "법무 플레이북 모듈"만, 전문 파트너 확보 후 확장 |
| 16 | 건축 시각화가 필요한 건축설계사 | Design(3D) vs Dev(Unreal) **혼란** | **05** → "부동산·건축 시각화" → 고급은 05-12 실시간 3D | ◎ | 05와 06 시그니처 트랙을 상호 링크 |
| 17 | 고객 예약·응대를 관리하는 병원 행정직원 | Workflow | **03** → "고객응대·예약 챗봇", Industry: 의료 행정 | ○ | 의료정보는 UAE PDPL이 아니라 별도 보건 데이터 법률이 적용됨 [사실] → 의료 패키지에 데이터 주의 모듈 필수 |
| 18 | 신제품 개발을 준비하는 제조기업 연구원 | **맞는 분야 없음** | **02** → "AI 리서치·지식업무"(문헌·특허) + **04** 실험 데이터 분석 + 01 신제품 기획 | **△** | **R&D는 새 체계에서도 한 곳에 모이지 않음** → Role Path "R&D & Engineering(비소프트웨어)"과 패키지 "AI for R&D Teams" 구성. 도메인(소재·기계) 전문성은 고객사 연구원이 맡고, Acumelo는 방법론을 맡는 구조로 |

**시뮬레이션 결과 요약**
- 현행 체계: 바로 찾음 8명, 혼란 8명, 못 찾음 2명 [판단]
- 새 체계: 바로 찾음(◎) 11명, 필터로 찾음(○) 5명, 혼란(△) 2명 [판단]
- 남은 혼란(영업, R&D)은 **역량 기준 분류의 구조적 한계**입니다. 그래서 직무 경로를 메뉴 1급으로 올려야 한다는 결론이 나옵니다.

---

## 12. 홈페이지 교육 메뉴 및 내부 콘텐츠 구성 제안

### 12-1. 글로벌 내비게이션 (GNB)
```
Programs ▾          Solutions ▾            For Organizations ▾        Case Studies   Instructors   Insights   [Book a consultation]
 ├ By Capability(6)  ├ By Role(12)            ├ Company-wide AI Fluency
 ├ By Level          ├ By Industry(8)         ├ Executive Programs
 └ Course Finder     └ "Not sure?" quiz       ├ AX Project Sprint
                                              ├ AI Champions Program
                                              └ How we work / Delivery & Security
```
- **진입 경로 3개를 홈 히어로 바로 아래에 둡니다.**
  - "I lead an organization" → 01 + For Organizations
  - "I'm buying training for my team" → For Organizations + 사례
  - "I want AI for my role" → By Role
- **Course Finder 필터:** 역량, 직무, 산업, 수준, 형식(현장/온라인), 기간(반일/1일/2일/다회차), 언어(EN/KR/AR*)
  - *아랍어는 파트너 확보 후 표시
- 히어로 메시지는 ROI 언어로 바꿉니다. 예: "Practical AI training that changes how your teams work — measured in hours saved and work shipped."
- "Creative practice"는 보조 메시지로 내립니다 [판단].

### 12-2. 기존 4개 탭 평가
| 탭 | 역할 | 구매 전환 기여 | 문제 | 판정 |
|---|---|---|---|---|
| Curriculum | 무엇을 배우는지 | **높음** (구매 담당자의 내부 품의 자료) | 현재 강사별 커리큘럼이 26건 모두 pending. 기간·시간이 없음 | **유지·강화** |
| Lecture Video | 강의 스타일 확인 | 중간 (강사 신뢰) | 라이브·현장 교육 상품에서 긴 녹화강의는 "온라인으로 충분하다"는 인식을 줄 수 있음 [판단]. 아직 실제 영상 없음 | **축소**: 강사 프로필에 60~90초 티칭 샘플 1개 |
| Demonstration | "AI가 이렇게 된다"는 증명 | 높음 (실무자 동기) | 현재 합성 음성의 UI 재구성 영상. B2B 구매자가 "실제가 아님"을 알면 신뢰가 떨어질 수 있음 | **통합**: 강의 샘플과 합쳐 "See it in action"(2~3분) |
| Project Showcase | 결과물 증명 | **가장 높음** (단, 실제일 때) | 현재 "illustrative, not actual student results" | **재정의**: "Outcomes & Case Studies"(고객사 결과물, 수치, 후기) |

**판단:** 탭 4개를 분야 6개와 강사 11명에 곱하면 관리할 콘텐츠 칸이 수십 개가 되고, 대부분 비어 있거나 "예시"로 남습니다. 빈 칸은 신뢰를 깎습니다. **탭을 줄이고, 채울 수 있는 것만 공개**해야 합니다.

### 12-3. 권장 과정(Course) 상세 페이지 구조 — 탭 대신 한 페이지 스크롤
1. **Summary 박스:** 해결하는 문제 · 대상 · 레벨 · 기간 · 형식 · 언어 · 인원 · "From" 가격대(또는 견적 안내) · [Enquire] [Download brochure (PDF)]
2. **Outcomes:** 수료 후 할 수 있는 일 3가지 + 가져가는 결과물
3. **Curriculum:** 모듈별 시간, 실습, 산출물 (지금의 5단계 형식 유지)
4. **See it in action:** 2~3분 영상 1개 (실제 화면 녹화 우선. 합성 영상이면 명확히 표시)
5. **Case study / 결과물 예시:** 고객 승인을 받은 실제 사례. 초기에는 파일럿 2~3건으로 채움
6. **Customization & Delivery:** 고객 데이터로 실습하는 방식, 보안·데이터 처리 원칙, 사전 진단, 사후 지원
7. **Instructors:** 담당 강사 카드 (이력, 산업, 언어)
8. **Related paths:** 이 과정이 포함된 직무·산업 경로
9. **FAQ:** 사내 데이터 사용 여부, 계정과 도구 준비, 수료증, 지원금·환급 여부 등

### 12-4. 강사 페이지
- 필수 항목: 사진, 한 줄 전문성, 경력(기업·산업), 자격, 가능 언어, 담당 과정, 60~90초 소개·티칭 클립, (가능하면) 고객사 후기
- **이력이 없는 강사는 공개하지 않는 편이 낫습니다** [판단]. 6개 분야를 모두 담당하는 강사 표시는 전문성에 대한 의심을 부르므로 주력 2개 이하로 표시합니다.

### 12-5. 기업 구매자 전용 요소 (현재 없음 → 추가)
- 고객사 로고(동의를 받은 것만), 사례연구, 성과 측정 방식(전후 비교 측정 프레임)
- 보안·데이터 처리 정책 페이지, 교육 운영 프로세스(진단 → 설계 → 실행 → 성과보고)
- 견적 요청 폼 (인원, 직무, 희망 결과, 일정, 언어)
- UAE 법인·인허가 정보 (KHDA 등, 13장 참조)

---

## 13. 사업 초기 우선 출시 교육과정

### 선정 기준 [판단]
구매 가능성, 영업 용이성, 강사 확보, 콘텐츠 재사용, 업데이트 부담, 차별화의 균형

### 13-0. 카테고리별 사업성·운영 효율성 평가 [판단]
상: 유리 / 중: 보통 / 하: 불리. 시장 성장성은 2장의 정성적 근거에 기반했으며, 정량 시장규모는 확인하지 못했습니다.

| 기준 | 01 전략 | 02 Fluency | 03 자동화 | 04 데이터 | 05 콘텐츠 | 06 엔지니어링 |
|---|---|---|---|---|---|---|
| 시장 성장 가능성 | 상 | 상 | **상** | 중 | 중 | 상 |
| 기업 구매 가능성 | 상 | **상** | 상 | 중 | 중 | 중 |
| 영업 용이성 | 중 (의사결정권자 접근이 어려움) | **상** | 상 (ROI 설명이 쉬움) | 중 | 중 | 중 (IT 조직 설득) |
| 반복·재계약 | 중 | **상** (신규 입사자, 도구 업데이트) | 상 (부서별 확산) | 중 | 중 | 중 |
| 제작·유지 비용 | 하 (낮음) | 하 | 중 | 중 | **상** (도구·라이선스·장비) | 상 |
| 강사 확보 | 중 (경영 신뢰도 필요) | 상 | 중 | 중 | 중 | 하 (실무 개발자 확보가 어려움) |
| 콘텐츠 재활용 | 중 | **상** (직무 버전으로 재사용) | 상 | 중 | 중 | 중 |
| 기술 변화에 따른 업데이트 부담 | 하 (낮음) | 중 | 상 | 하 | **상** (모델 교체가 가장 잦음) | 상 |
| 해외 확장성 | 상 | 상 (언어 현지화 필요) | 상 | 상 | 중 (문화·규제 차이) | 상 |
| 소규모 기업 운영 가능성 | 상 | 상 | 상 | 중 | 중 | 중 |

→ 초기에는 **01·02·03에 집중**하고, 04·05·06은 레퍼런스와 강사를 확보하는 순서대로 엽니다.

| 순서 | 상품 (판매 단위) | 카테고리 | 형식 | 출시 이유 |
|---|---|---|---|---|
| 1 | **Executive AI Briefing** | 01 | 반일~1일, 현장 | 의사결정권자를 만나는 문. 이후 전사 교육·프로젝트로 이어짐 |
| 2 | **AI Fluency for Teams** (+ 고객사 도구별 버전) | 02 | 1일 또는 반일×2, 현장·온라인, EN/KR | 반복 판매, 대규모 인원, 콘텐츠 재사용성 최고 |
| 3 | **Workflow Automation & Agents Bootcamp** | 03 | 3~4회차, 실제 업무 자동화 1건 | ROI를 가장 쉽게 증명. 사례연구를 만들기 좋음 |
| 4 | **AX Project Sprint** (맞춤형) | 01+03/04/06 | 4~6주, 교육 + 구축 코칭 | 단가가 가장 높고 차별화도 가장 큼. 레퍼런스 확보 |
| 5 (6~12개월) | AI Data Analytics for Business | 04 | 2일 | 재무·HR 수요 |
| 6 (6~12개월) | AI Content Studio (부동산·호스피탈리티 버전) | 05 | 2일 | 두바이 산업 특화 |
| 7 (6~12개월) | RAG & Agents for Developers | 06 | 3~4회차 | 개발 조직의 높은 단가 |
| 8 (12~24개월) | 거버넌스 워크숍, 실시간 3D 시그니처 랩, 챔피언 프로그램, 산업 패키지 | — | — | 레퍼런스가 생긴 뒤 확장 |

**12개월 동안 하지 않을 것 [판단]**
- 음악 제작, 캐릭터 제작, 게임 개발을 단독 상품으로 영업하지 않습니다. 시그니처 데모로만 씁니다.
- 아랍어 공개과정은 아랍어 파트너 강사를 확보한 뒤 엽니다.
- 녹화 VOD 플랫폼은 만들지 않습니다. 플랫폼 기업과 정면 경쟁하게 됩니다.

---

## 14. 향후 3~5년간 교육 사업 확장 전략

| 기간 | 시장 | 상품 | 채널 | 핵심 지표 |
|---|---|---|---|---|
| 0~12개월 | 두바이·아부다비: (a) UAE 진출 한국 기업, (b) 중소·중견기업과 프리존 기업, (c) 정부 프로그램 하도급 | 13장의 1~4번 상품 | 한국 기업 네트워크(KOTRA 등 [판단]), 프리존 커뮤니티, 정부 교육기관 파트너링 | 유료 고객사 수, 사례연구 수, 재구매율 |
| 1~2년 | UAE 전역 + 한국 본사(국문) | 6개 카테고리 전체, 산업 패키지 3개(부동산·건설 / 호스피탈리티 / 공공) | 파트너(컨설팅사, 리셀러, MS 파트너 [판단]) | 계약당 평균 금액, 전사 롤아웃 계약 수 |
| 2~3년 | GCC (사우디 등) | 아랍어 버전, 챔피언·train-the-trainer 라이선스 | 현지 파트너 | 라이선스 매출 비중 |
| 3~5년 | 아시아 등 2~3개 시장 | **커리큘럼 라이선싱, 기업 AI 인증, AX 실행 서비스(교육 + 구축)** | 파트너 네트워크 | 강사 의존 매출 비중 감소 |

**구조적 방향 [판단]**
- 매출 구성을 아래 순서로 옮겨야 소규모 기업이 강사 인건비 구조를 벗어납니다.
  - "1회성 교육" → "전사 롤아웃(다회차)" → "교육 + 구축 프로젝트" → "라이선스·인증"
- 한국어는 **UAE 진출 한국 기업**과 **한국 본사 시장**의 연결고리입니다. 특히 중동에 진출한 한국 건설·에너지·제조 기업은 영어와 한국어를 함께 쓰는 교육 수요가 있을 것으로 봅니다 [판단, 정량 미확인].

---

## 15. 최종 추천안의 약점과 사업상 리스크

### 15-1. 추천안에 대한 반론 (스스로 제기)
1. **"역량 기준은 실무자 언어가 아니다"**
   - 실무자는 "나는 마케터다"로 생각합니다. Coursera, Udemy, 두바이 AI+, 패스트캠퍼스, 휴넷 모두 직무를 앞세웁니다 [사실].
   - → 반박: 직무 경로를 메뉴 1급으로 둡니다. 다만 영업·R&D처럼 여러 역량에 흩어지는 직무는 여전히 남습니다(11장).
2. **"6개는 소규모 기업에 너무 많다"**
   - 맞는 지적입니다. 카테고리가 6개라도 **처음 12개월에는 3~4개 상품만 영업**하는 것이 전제입니다. 빈 카테고리는 "Coming soon"이 아니라 상담형(Enquire) 과정으로만 보여줍니다.
3. **"02 Fluency는 무료 교육(OpenAI, Anthropic, Google)과 정면 충돌한다"**
   - 사실입니다. 그래서 Fluency는 "도구 일반론"이 아니라 **고객사 도구, 고객사 업무, 고객사 보안정책**에 맞춘 라이브 교육으로만 팔아야 합니다. 그렇지 않으면 가격 경쟁력이 없습니다.
4. **"Unity·Unreal을 고급 트랙으로 내리면 창업팀의 강점을 버리는 것"**
   - 버리지 않습니다. 메인 메시지에서 빼고, **부동산, 건축, 전시, 호스피탈리티의 실시간 시각화**라는 B2B 맥락으로 다시 포장합니다. 다만 이 시장의 크기는 확인하지 못했습니다.
5. **"거버넌스는 법률 전문가 영역"**
   - 맞습니다. 법률 자문으로 오해받지 않도록 "AI 사용정책·운영 거버넌스" 수준으로 범위를 정하고, 법률 내용은 파트너 로펌을 연계해야 합니다.

### 15-2. 사업 리스크
| 리스크 | 내용 | 대응 |
|---|---|---|
| 인허가 | 두바이에서 교육업을 하려면 KHDA Educational Services Permit이 필요할 수 있음(활동 1~2개 기준 AED 15,000으로 게시됨 [사실]). 단기과정은 별도 임시허가 존재. 프리존마다 관할이 다름 | 진출 형태(본토/프리존)를 정하기 전에 현지 법률 자문. 홈페이지에 UAE 법인 정보 표시 |
| 언어 | 공공 부문과 에미라티 대상 교육에서 아랍어 요구가 있을 수 있음 [판단] | 아랍어 공동 진행자 파트너 |
| 경쟁 | 정부 주도 무료·보조 프로그램(Dubai AI Academy, AI+, MBZUAI), 빅테크 무료 교육, 글로벌 플랫폼, 대형 컨설팅사(CMU-Kearney 두바이 등) | 중간관리자·실무자 대상의 "실제 구축형" 니치 + 한국어 니치 |
| 기술 변화 | 도구가 6~12개월 단위로 바뀌어 커리큘럼 유지비가 큼 | 상위·중위 분류에는 도구명을 쓰지 않음. 모듈형 콘텐츠와 분기별 업데이트 주기 |
| 에이전트 대체 | 3~5년 안에 "AI 활용법" 교육 수요가 "AI 에이전트 관리·감독" 수요로 바뀔 수 있음 | 02·03 통합 시나리오를 대비하고 "Managing AI Agents" 과정 준비 |
| 강사 의존 | 소수 강사에게 매출이 집중됨. 강사 이탈 위험 | 표준 강의안, train-the-trainer, 파트너 강사 풀 |
| 신뢰 | 강사 이력 미공개, 합성 시연 영상, 한국 법인 표기 | 실제 사례·이력 공개 전까지 노출 최소화 |
| 정체성 | 학생·취준생 문구가 남아 있음, 크리에이티브 중심 메시지 | 즉시 수정 |
| 영업 주기 | B2B·정부 구매는 계약까지 오래 걸리고 현금흐름 위험이 있음 [판단] | 중소기업과 한국 기업을 빠른 매출원으로 병행 |
| 데이터 보안 | 고객 실데이터 실습은 차별점이자 리스크 | 데이터 처리 원칙, NDA, 고객 환경 안에서의 실습 원칙 |

---

## 16. 조사에 활용한 공식 출처 및 URL

> 아래 URL은 이번 조사(2026-12-30)에서 검색 결과로 확인한 공식 페이지입니다. 일부 페이지는 일정·가격이 지난 정보일 수 있으며, 그 경우 본문에 표시했습니다. 벤더 발표 수치는 독립 검증하지 않았습니다.

**Acumelo 홈페이지 원본**
- https://github.com/elinahyo/acumelo-website (커밋 75b30f959b24a8fe3224ed46d87c322386123b51의 index.html을 raw.githubusercontent.com에서 수집)

**대학·전문교육기관**
- MIT Sloan Exec Ed AI: https://executive.mit.edu/artificial-intelligence
- MIT AI Executive Academy: https://prolearn.mit.edu/ai-executive-academy
- Stanford Online Agentic AI: https://learn.stanford.edu/agentic-ai-2026.html
- Stanford HAI Professional / Custom Exec Ed: https://hai.stanford.edu/education/professional-education , https://hai.stanford.edu/education/custom-executive-education
- Harvard HBS Online AI Essentials for Business: https://online.hbs.edu/courses/ai-essentials-for-business/
- Harvard PLL: https://pll.harvard.edu/course/ai-essentials-business/2025-01
- Wharton Leadership Program in AI: https://executiveeducation.wharton.upenn.edu/online-learning/self-paced-online-programs/leadership-program-in-ai/
- Wharton AI for Business: https://executiveeducation.wharton.upenn.edu/for-individuals/all-programs/ai-for-business/
- Wharton AI in Marketing (2025.10): https://executiveeducation.wharton.upenn.edu/news/2025/10/30/wharton-executive-education-launches-ai-in-marketing-creating-customer-value-in-an-ai-driven-enterprise/
- CMU Tepper Transformational AI: https://www.cmu.edu/tepper/executive-education/individual-programs/transformational-ai
- CMU Tepper Leading Agentic AI: https://www.cmu.edu/tepper/executive-education/individual-programs/leading-agentic-ai-designing-responsible-human-ai
- CMU–Kearney AI Executive Program: https://www.cmu.edu/news/stories/archives/2025/march/tepper-school-hosts-immersive-ai-executive-program-in-partnership-with-kearney
- MBZUAI Executive Program: https://mbzuai.ac.ae/news/42-uae-leaders-graduate-from-mbzuais-executive-program-to-drive-ai-adoption/
- MBZUAI Global AI Leadership Program: https://mbzuai.ac.ae/news/mbzuais-global-ai-leadership-program-returns-with-expanded-second-edition/

**UAE 정책·기관**
- UAE National Strategy for AI 2031: https://u.ae/-/media/AI-publications/UAE-National-Strategy-for-Artificial-Intelligence-2031.pdf
- Digital Dubai AI+ (2026.04): https://www.mediaoffice.ae/en/news/2026/april/15-04/digital-dubai-launches-ai-to-build-an-ai-ready-government-workforce
- WAM (AI+ 5만 명): https://www.wam.ae/en/article/bzqumyy-digital-dubai-launches-programme-train-50000
- Dubai AI Academy 출범 (2025.04): https://mediaoffice.ae/en/news/2025/april/25-04/hamdan-bin-mohammed-launches-dubai-ai-academy-during-dubai-ai-week
- DGHR × Dubai AI Campus: https://www.wam.ae/en/article/bk60bco-dghr-collaborates-with-dubai-campus-accelerate
- UAE–Microsoft 10만 명 교육 (WAM): https://www.wam.ae/en/article/15vugar-uae-cements-global-leadership-with-focus-human
- KHDA 교육서비스 허가: https://web.khda.gov.ae/en/Services/Training-Institute-Permit-Services/Issuing-an-Educational-Services-Permit-for-a-Train
- KHDA 단기과정 허가: https://web.khda.gov.ae/en/Services/Training-Institute-Permit-Services/Issuing-a-Permit-for-short-training-courses-not-co
- UAE PDPL 원문: https://uaelegislation.gov.ae/en/legislations/1972/download

**글로벌 플랫폼**
- Coursera GenAI Academy: https://www.coursera.org/business/genai , https://blog.coursera.org/coursera-launches-genai-academy
- Udemy Business AI 학습: https://business.udemy.com/ko/blog/ai-learning-capabilities-workforce-skills/
- Udemy 2026 Global Learning & Skills Trends: https://about.udemy.com/press-releases/2026-global-learning-skills-trends-report/
- LinkedIn Skills on the Rise 2026: https://news.linkedin.com/2026/Skills-on-the-rise-2026
- LinkedIn Workplace Learning Report: https://learning.linkedin.com/resources/workplace-learning-report
- LinkedIn Economic Graph (US workforce): https://economicgraph.linkedin.com/content/dam/me/economicgraph/en-us/PDF/the-US-workforce-imperative.pdf
- edX AI Academy: https://business.edx.org/academy/ai
- DataCamp AI Upskilling / AI Academy: https://www.datacamp.com/business/ai-upskilling , https://www.datacamp.com/business/professional-services/ai-academy
- Pluralsight AI Ready: https://www.pluralsight.com/solutions/ai-ready
- Pluralsight Tech Learning Pulse 2026: https://www.pluralsight.com/resources/blog/news/pluralsight-tech-learning-pulse-2026
- DeepLearning.AI for Business / Learning Tracks: https://www.deeplearning.ai/business , https://www.deeplearning.ai/business/learningtracks

**글로벌 기업**
- Microsoft AI Skills Navigator: https://support.microsoft.com/en-us/viva/learning/learning-agent-ai-skills-navigator
- Google AI Training: https://grow.google/ai
- AWS 생성형 AI 교육 (경영진): https://aws.amazon.com/blogs/training-and-certification/new-classroom-course-generative-ai-for-executives
- NVIDIA DLI Enterprise: https://www.nvidia.com/en-us/training/enterprise-solutions
- OpenAI Certificate Courses: https://openai.com/index/openai-certificate-courses
- Anthropic Academy: https://www.anthropic.com/learn , https://anthropic.skilljar.com/

**한국**
- 패스트캠퍼스 사업개발 AI: https://fastcampus.co.kr/biz_online_strategy , https://fastcampus.co.kr/b2b_camp_aiforsales
- 패스트캠퍼스 AI PM: https://fastcampus.co.kr/b2g_mb_aipmpobible
- 인프런 기업교육: https://www.inflearn.com/pages/b2b_edu
- 멀티캠퍼스 AX 교육 (전자신문): https://www.etnews.com/20260622000408
- 휴넷 AX (한국경제): https://www.hankyung.com/article/202604294325i

**규제·리포트**
- EU AI Literacy Q&A (제4조): https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers
- WEF Future of Jobs 2025: https://www.weforum.org/press/2025/01/future-of-jobs-report-2025-jobs-of-the-future-and-the-skills-you-need-to-get-them/

---

## 부록. 정량적 비교 평가 (100점 만점)

> **산정 방식:** 점수 자체는 **전문가의 주관적 판단**입니다. 각 항목마다 판단의 근거가 된 **조사 데이터**와 **주관적 판단**을 나눠 적었습니다.

| 기준 (배점) | 기존 | 신규 | 조사 데이터 근거 [사실] | 주관적 판단 근거 [판단] |
|---|---|---|---|---|
| 실무자 직관성 (20) | 11 | 16 | 글로벌 플랫폼과 두바이 AI+가 직무·역할 기반 탐색을 씀 | 시뮬레이션에서 혼란·실패가 기존 10명 → 신규 2명. 직무 경로와 진단 퀴즈 추가 |
| 기업교육 영업 경쟁력 (20) | 10 | 16 | Coursera의 "전 직원 / 경영진 / 직무팀" 3분할, DataCamp의 전사 롤아웃 모델, 경영진 교육 단가 | 전사 Fluency와 경영진 브리핑이 명확한 구매 단위가 됨. 거버넌스 추가로 공공·금융 대응. ROI 메시지 |
| 시장 수요 대응력 (20) | 13 | 17 | WEF·LinkedIn: AI 리터러시와 AI engineering 급성장. Pluralsight·Stanford·CMU: 에이전트 부상. EU AI Act 제4조 | 기존에 없던 거버넌스, Fluency, Evals·보안, 산업 패키지 반영. 음악·캐릭터는 축소 |
| 중복 최소화 (10) | 4 | 8 | — | 축 혼재(직무·매체·역량) 해소. 경계 규칙(설정 vs 코드) 명문화. 영업·R&D 분산은 남음 |
| 전문성·브랜드 차별화 (10) | 6 | 7 | 빅테크 무료 교육으로 기초 교육은 범용화 | 실데이터 구축형 + 부동산·건축 실시간 3D 시그니처 + 한국어 니치. 카테고리 구조만으로는 차별화 한계 |
| 콘텐츠 제작·운영 효율성 (10) | 5 | 7 | 플랫폼들의 "역량 콘텐츠 + 직무 큐레이션" 구조 | 모듈 하나를 여러 경로에 재사용. 다만 카테고리 수가 같고 필터 설계 부담이 늘어남 |
| 미래 확장성 (10) | 5 | 8 | 기술 주제가 매주 새로 나옴(DeepLearning.AI) | 상위 분류에서 도구명 제거, 산업·국가 패키지로 확장 가능 |
| **합계 (100)** | **54** | **79** | | |

**점수 해석**
- 신규안의 우위(+25)는 **분류 구조 자체보다 "직무·산업·수준 3축과 기업 구매 메뉴" 추가**에서 많이 나옵니다.
- 기존 6개 카테고리를 유지하더라도 3축과 For Organizations만 추가하면 약 65~68점까지 오를 것으로 봅니다 [판단]. 즉 **가장 중요한 변경은 구매자 동선과 탐색 구조**이고, 카테고리 재편은 그 다음입니다.
