# 교육 콘텐츠 관리

이 브랜치의 편집 원본은 content.js, site.js, styles.css, source.html입니다. Node 24에서 npm run check와 npm run build를 실행한 뒤 index.html도 함께 커밋합니다. 이전 README의 영상 제작 지침은 보관용입니다.

## 공개 데이터

content.js에서 아래 목록을 편집합니다. 각 레코드의 id는 목록 안에서 고유한 영문 식별자이며, 화면에 보이는 텍스트는 en과 ko를 가진 객체입니다. 공개 저장소에 비공개 자료를 올리지 마세요. curricula, videos, cases의 status가 approved인 항목만 빌드와 화면에 포함합니다.

- copy.en.fields와 copy.ko.fields 순서는 design, development, analytics, automation입니다. curriculum은 공통 실습 예시입니다.
- members는 name, image, specialty, role, bio, career, teachingFieldIds를 관리합니다. 기존 legacyIds는 과거 링크 호환용입니다.
- courses는 확정 강의만 담습니다. title, fieldId, instructorIds가 필요합니다. 여러 강사가 같은 강의를 맡을 수 있습니다.
- curricula는 courseId 및 instructorId별로 intro, audience, goals, level, duration, prerequisites, tools, output, modules를 관리합니다. modules의 각 언어 값은 [차시 제목, 내용, 실습] 배열의 목록입니다.
- videos는 courseId, instructorId, title, description, duration(분:초 문자열), src, poster, captions를 사용합니다. captions의 ko, en 값은 각각 WebVTT 자막 경로입니다. 실제 강의 녹화본만 승인합니다.
- cases는 courseIds, instructorIds, title, cover, industry, client(선택), problem, process, tools, deliverables, application, comparison, results, gallery, links로 구성합니다. cover와 gallery의 각 항목은 type(image 또는 video), src, title을 사용하고 영상은 poster와 captions도 지원합니다. links 항목은 title과 href를 사용합니다. 공개 동의와 현장 적용 근거를 확인한 뒤 승인합니다.

## 이관 기록

기존 디자인과 개발, 분석, 업무 자동화의 담당 관계 20건을 유지했습니다. Chris, Sage, Sarah, Elizabeth의 기획·프로젝트 관리와 Chris, Rachel의 마케팅·영업은 담당 강의 확인 전까지 추가 배정하지 않습니다. 기획 예시는 개발의 요구사항 정의, 분석의 성과 검토, 자동화의 실행 관리로 옮겼습니다. 마케팅 및 영업 예시는 디자인의 메시지·캠페인, 분석의 고객·성과, 자동화의 CRM·영업 지원에 배치했습니다.

media/studio-archive.js에 기존 데이터 전체를 보존했습니다. media/demo-resolver.js는 기존 배정 검증에만 사용합니다. 기존 workflow 링크는 automation으로, strategy, marketing, library는 교육 분야 목록으로 연결합니다. 폐지된 탭은 커리큘럼으로 돌아갑니다.

## 산업별 교육

industries의 id에 맞춰 assets/studio/industry-{id}.svg 아이콘을 추가합니다. 각 산업에는 하나 이상의 패키지와 고객 유형을 연결합니다. 패키지를 추가할 때는 산업에 intro와 audience를 추가하고 programs의 industryId를 연결합니다.

패키지는 제안용 예시입니다. hours는 전체 권장 시간이며 sessions에 균등 배분합니다. fieldIds는 교육 분야, courseIds는 확정 강의, instructorIds는 담당 강사와 연결합니다. 해당 강의에 연결된 승인 영상과 실제사례만 표시합니다. 문의의 연락처와 상세 내용은 주소에 포함하거나 서버로 전송하지 않습니다.

## Education에서 산업별 패키지 찾기

각 분야의 목록과 개수는 programs의 fieldIds에서 가져옵니다. 통합 과정은 연결된 모든 분야에 한 번씩 표시합니다. 패키지를 등록할 때 산업별 페이지와 교육 분야 페이지에 따로 입력할 필요가 없습니다.

교육 카드의 패키지 수를 누르면 전체 목록이 펼쳐집니다. 분야 주소에 packages=all 또는 산업 ID를 지정하면 해당 목록을 바로 공유할 수 있습니다. 예를 들어 ?page=design&packages=real-estate는 부동산과 관련된 AI 디자인 패키지를 보여줍니다.

## 언어와 고객 유형별 탐색

- PC에서는 왼쪽 메뉴 하단, 모바일에서는 펼친 메뉴의 문의하기 아래에서 KR / EN을 선택합니다. 주소로는 lang=ko 또는 lang=en을 지정합니다. 언어 지정과 저장된 설정이 모두 없으면 영어로 시작합니다. 이전 market 주소는 언어로 변환하고 명시한 lang을 우선합니다. GitHub HTML Preview에서는 index.html 뒤에 물음표 대신 #을 씁니다.
- content.js의 industryOrder와 outcomeOrder에 ko, en별 전체 산업과 결과물 순서를 지정합니다. 산업 목록은 처음 8개를 보여 주며 검색과 필터는 전체에 적용합니다. 업종의 다른 이름은 keywords에, 영문 화면에서 강조할 업무는 teamSummary에 추가합니다.
- customerProfiles는 public(공공기관), company(기업), small(소상공인)의 노출 순서와 업종별 대상(audience), 업무(task)를 관리합니다. 산업별 customers와 일치해야 합니다. 공공기관에는 정부 부처·지자체 등 public 항목만 연결합니다.
- 공공기관과 기업은 각 산업의 일반 과정을, 소상공인은 단기 과정과 디자인 또는 자동화 단일 분야 과정을 표시합니다. 전체에서는 모든 과정을 볼 수 있습니다. outcomeIds는 결과물 탐색, fieldIds는 Education에 쓰입니다.
- tier가 있는 패키지는 소상공인 실습입니다. Starter 2시간, Standard 4시간, Premium 8시간입니다. 고객이 직접 만드는 시안과 그 변형본을 목표로 하며 제작 대행 계약이나 월 구독 상품은 포함하지 않습니다.
- view=results로 결과물 탐색을 열고 outcome=video 등으로 좁힙니다. view=short는 단기 과정이며 sector=food, duration=4와 조합할 수 있습니다. 고객 유형은 customer=small 등으로 지정합니다. 검색어와 필터는 주소에 반영되므로 공유 시 확인하세요.

## 화면 구성과 탐색

- 상위 메뉴는 회사소개(about), AI 교육(lectures), AI Studio(studio), 문의하기(contact)입니다. 로고는 홈으로 연결됩니다.
- 회사소개는 회사 개요, 교육 철학, 대표강사, 보유 기술과 산업별 활용 예시, 교육 진행 방식, 비전 순서입니다. content.js의 copy.ko와 copy.en에서 문구를 관리합니다. 대표강사 소개는 교육 분야별 강사진 목록과 별도로 관리합니다. 산업별 활용 예시는 교육·납품 실적과 구분합니다.
- 홈은 교육 방식, 교육 분야, 산업별 교육, 강사진, 실습 결과물 예시, AI Studio와 교육 문의 순서로 구성합니다. 실습 결과물 예시는 기존 교육 패키지의 학습 목표이며 실제 납품 사례가 아닙니다.
- AI 교육 하위 메뉴는 교육분야(lectures), 산업별 교육(industries), 강사진(people), 강의영상(videos), 결과물·사례(results)입니다. 강의영상과 실제사례는 기존 분야별 탭에 등록된 승인 자료로 연결합니다. 스튜디오 포트폴리오는 AI Studio 안에서만 소개합니다.

## AI Studio와 산업별 서비스

- studio-data.js는 6개 서비스, 16개 산업의 제작·자동화 제안, 제작 패키지 6종과 포트폴리오 데모를 관리합니다. 교육 과정과 별도입니다. studio.js는 산업 페이지의 서비스 탐색, 제작 패키지, 포트폴리오를 표시합니다. residence.js는 직접 조작할 수 있는 가상 건축 모형입니다.
- 산업 주소는 기존 ID를 그대로 사용합니다. mode=production, mode=education, mode=automation 중 하나를 선택합니다. 기존 교육 탭 주소의 tab은 mode보다 우선합니다. 모든 언어와 고객 유형에서 교육이 기본입니다. 제작과 자동화는 AI Studio에서 연결합니다.
- ?page=studio&view=single 또는 view=monthly에서 제작 상품을 비교합니다. 제작 범위와 개수만 표시하고 견적 문의로 연결합니다. 금액은 공개 데이터와 문의 문안에 포함하지 않습니다. 결제나 정기 청구를 수행하지 않습니다.
- ?page=portfolio 에서 category와 industry로 자체 데모를 찾습니다. work=latte, work=terra는 직접 만든 무음 모션그래픽입니다. campaigns.png는 AI로 생성한 가상 브랜드 광고 시안 네 종입니다. route와 trials에는 가상 데이터만 사용하며 villa는 웹 캔버스 모형입니다. 강의영상·납품 실적·승인된 실제사례로 등록하지 않습니다.
- ?page=contact 에서 기본값은 kind=education입니다. training=team, custom, small로 교육 형태를 선택합니다. 제작, 자동화, 개발은 kind=production, automation, development를 사용합니다. 공개 가능한 서비스와 상품 식별자만 주소에 반영합니다. 입력 내용은 브라우저에서 문안을 만들고 복사하거나 .txt로 저장하는 데만 사용합니다. 서버 접수와 이메일 발송은 연결되어 있지 않습니다.
- npm run build로 정적 index.html을 갱신하고 npm run check로 서비스·과정·미디어 연결을 검사합니다.
