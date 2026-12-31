'use strict';
(() => {
  const pair = (ko,en) => ({ko,en});
  // These are service ideas, kept independent from course records and approved client cases.
  const sectors = {};
  function sector(id,video,design,social,workflow,agent,review) {
    sectors[id] = {video,design,social,workflow,agent,review};
  }
  sector('food',
    pair('신메뉴의 식감과 조리 과정을 보여주는 세로 영상','A vertical clip showing texture and preparation'),
    pair('메뉴판과 포장 주문용 배너','A menu board and takeaway banner'),
    pair('계절 메뉴 출시 공지와 네이버 클립 시리즈','Seasonal launches and short social clips'),
    pair('주문표에서 품목별 판매량을 합산해 다음 발주 후보를 정리합니다.','Group sales by menu item and prepare a restock list from the order sheet.'),
    pair('리뷰를 맛·서비스·대기 시간으로 나눠 답변 초안을 준비합니다.','Group reviews by food, service or wait time and draft replies.'),
    pair('실제 재료와 가격, 알레르기 정보를 매장과 확인합니다.','Verify ingredients, prices and allergy information with the store.'));
  sector('beauty',
    pair('컬러와 질감을 살린 시즌 스타일 릴스','A seasonal reel focused on colour and texture'),
    pair('시술 소개 카드와 예약 이벤트 포스터','Treatment cards and a booking poster'),
    pair('관리 팁과 다음 달 예약 오픈 소식','Aftercare tips and next-month booking posts'),
    pair('예약표에서 재방문 시기가 다가온 고객을 찾아 안내 목록을 만듭니다.','Flag upcoming return visits in the booking calendar.'),
    pair('관리 항목별 소요 시간과 방문 전 준비 사항을 안내합니다.','Answer questions about appointment length and preparation.'),
    pair('고객 사진 사용 동의와 실제 시술 결과를 확인합니다.','Confirm image consent and preserve actual treatment results.'));
  sector('real-estate',
    pair('매물 사진·평면도를 따라가는 다국어 투어 영상','A multilingual property tour from photos and floor plans'),
    pair('투자자용 매물 소개서와 분양 카드','Investor one-pagers and listing cards'),
    pair('지역 편의시설 소개와 신규 매물 소식','Neighbourhood guides and new listings'),
    pair('매물표와 상담 기록을 연결해 예산·입주일에 맞는 매물 후보와 후속 일정을 정리합니다.','Match listings to budgets and move-in dates, then schedule follow-ups.'),
    pair('매물별 문의를 언어별로 분류하고 내방 예약 답변을 준비합니다.','Route enquiries by language and draft viewing invitations.'),
    pair('가격과 면적을 원본과 대조하고 가상 연출을 구분해 표시합니다.','Check price and area against source records and label virtual staging.'));
  sector('health',
    pair('초진 접수부터 수납까지 다국어 이용 안내','A multilingual walkthrough from check-in to payment'),
    pair('대기실 진료 동선 안내와 준비물 카드','Wayfinding screens and visit checklists'),
    pair('진료 일정과 검진 준비 안내 시리즈','Clinic hours and screening preparation posts'),
    pair('개인정보를 제외한 접수 건수를 집계해 시간대별 혼잡 보고서를 만듭니다.','Aggregate de-identified check-in counts into a peak-hour report.'),
    pair('승인된 행정 안내만 제공하고 진료 질문은 의료진에게 연결합니다.','Use approved administrative FAQs and escalate clinical questions to staff.'),
    pair('환자 식별 정보를 제외하고 의료진 검수와 광고 심의 필요 여부를 확인합니다.','Remove identifiers and check clinical review and advertising requirements.'));
  sector('retail',
    pair('사용법을 보여주는 제품 소개 숏폼','A product-in-use short video'),
    pair('상세페이지와 기획전 대표 이미지','Product pages and campaign banners'),
    pair('신상품 공개와 선물 큐레이션 게시물','New arrivals and gift guides'),
    pair('채널별 주문을 모아 재고 부족 품목과 반품 사유를 집계합니다.','Consolidate channel orders and flag stock shortages and return reasons.'),
    pair('상품 설명과 배송 규정을 근거로 문의 답변을 작성합니다.','Draft replies from product sheets and shipping policies.'),
    pair('실제 상품 규격과 색상, 할인 조건을 확인합니다.','Confirm specifications, colours and discount terms.'));
  sector('education',
    pair('강좌의 수업 방식과 교재를 소개하는 모집 영상','A course preview featuring teaching methods and materials'),
    pair('시간표와 설명회 신청 배너','Class schedules and open-day banners'),
    pair('강사 소개와 개강 전 학습 팁','Instructor profiles and study tips'),
    pair('상담 신청을 반별로 나눠 설명회 참석자와 후속 연락 일정을 정리합니다.','Sort enquiries by class and prepare open-day follow-ups.'),
    pair('수준과 희망 시간대에 맞는 반 안내와 상담 예약을 돕습니다.','Suggest classes and consultation slots by level and schedule.'),
    pair('수강생의 초상권과 실제 개강 일정·정원을 확인합니다.','Check learner consent, start dates and capacity.'));
  sector('fitness',
    pair('운동 시설 투어와 첫 수업 안내 영상','A facility tour and first-session walkthrough'),
    pair('체험권 배너와 그룹 수업 시간표','Trial passes and group class timetables'),
    pair('코치별 운동 팁과 체험 수업 릴스','Coach tips and trial-class reels'),
    pair('출석표에서 이용권 만료 예정자와 수업별 잔여석을 정리합니다.','Identify expiring memberships and open class places from attendance data.'),
    pair('시설 이용법과 체험 예약 문의에 답변 초안을 만듭니다.','Draft replies for facility access and trial bookings.'),
    pair('코치의 동작 검수와 참여자 촬영 동의를 거칩니다.','Check technique with a coach and confirm participant consent.'));
  sector('hospitality',
    pair('객실과 부대시설을 소개하는 숙박 투어','A tour of rooms, amenities and surroundings'),
    pair('시즌 패키지와 객실 예약 배너','Seasonal packages and booking banners'),
    pair('체크인 가이드와 주변 여행지 추천','Check-in guides and local itineraries'),
    pair('예약 변경 내역을 반영해 객실 정비 순서와 인수인계표를 만듭니다.','Turn reservation changes into a housekeeping queue and shift handover.'),
    pair('다국어 체크인 안내와 객실별 요청 접수를 지원합니다.','Provide multilingual check-in guidance and route room requests.'),
    pair('실제 객실 유형과 요금에 포함되는 서비스를 대조합니다.','Check room types and included amenities against the rate plan.'));
  sector('architecture',
    pair('공사 전후 비교와 공간별 설계 투어','Before-and-after films and design walkthroughs'),
    pair('공간별 자재 보드와 발주처 제안서','Material boards and client presentations'),
    pair('현장별 시공 기록과 유지관리 팁','Project diaries and maintenance tips'),
    pair('공정별 작업 기록과 현장 사진을 주간 공사 보고서로 정리합니다.','Compile site notes and progress photos into a weekly report.'),
    pair('공간 유형과 면적을 확인해 견적 상담에 필요한 질문을 정리합니다.','Collect area and room details for a quotation briefing.'),
    pair('설계 시뮬레이션과 실제 준공 사진을 구분합니다.','Distinguish design simulations from completed work.'));
  sector('automotive',
    pair('차량 외관과 옵션을 보여주는 매물 영상','Vehicle walkarounds and feature highlights'),
    pair('차량 제원 카드와 정비 서비스 안내','Specification cards and service menus'),
    pair('계절 점검 체크리스트와 작업 사례','Seasonal checklists and workshop highlights'),
    pair('정비 이력에서 다음 점검일을 계산하고 부품별 재고를 대조합니다.','Calculate service dates and cross-check spare parts inventory.'),
    pair('차종과 증상을 정리해 정비 상담 예약을 돕습니다.','Collect vehicle and issue details for a service appointment.'),
    pair('번호판을 가리고 연식과 실제 주행거리를 확인합니다.','Mask plates and verify model year and mileage.'));
  sector('media',
    pair('행사 티저와 광고 제안용 콘셉트 필름','Event teasers and pitch films'),
    pair('캠페인 대표 이미지와 채널별 배너','Campaign key visuals and channel adaptations'),
    pair('행사 카운트다운과 하이라이트 시리즈','Countdowns and event highlights'),
    pair('매체별 광고 성과표를 통합하고 캠페인별 주간 리포트를 작성합니다.','Combine channel data into weekly campaign reports.'),
    pair('브리프에서 납기·매체·필수 문구를 추려 제작팀에 전달합니다.','Extract deadlines, formats and required wording for production.'),
    pair('매체별 규격과 출연자·음원 사용 범위를 확인합니다.','Verify platform formats and talent and audio rights.'));
  sector('professional',
    pair('전문가의 상담 절차를 소개하는 영상','A guide to the consultation process'),
    pair('서비스 안내서와 상담 신청 카드','Service brochures and consultation cards'),
    pair('주제별 가이드와 준비 서류 안내','Topic guides and document checklists'),
    pair('의뢰별 제출 서류를 체크리스트와 대조해 빠진 항목을 표시합니다.','Check documents against intake lists and highlight missing items.'),
    pair('상담 유형을 구분하고 전문 판단이 필요한 항목은 담당자에게 연결합니다.','Route requests by subject and escalate matters requiring professional advice.'),
    pair('비밀유지 의무와 분야별 홍보 기준을 먼저 검토합니다.','Check confidentiality and profession-specific advertising rules.'));
  sector('manufacturing',
    pair('제품 구조와 작업 공정 시연 영상','Product features and production demonstrations'),
    pair('기술 사양서와 전시 부스 그래픽','Specification sheets and exhibition graphics'),
    pair('제품 활용법과 전시회 사전 홍보','Use cases and trade show previews'),
    pair('생산 일지와 검사표에서 공정별 불량 수량과 원인 후보를 정리합니다.','Summarise defects and recorded causes by production stage.'),
    pair('승인된 작업표준서의 관련 절과 개정일을 찾아 보여줍니다.','Find matching sections and revision dates in approved procedures.'),
    pair('기술 기밀을 제거하고 안전 문구는 현장 책임자가 검수합니다.','Remove trade secrets and have safety wording reviewed on site.'));
  sector('finance',
    pair('금융 용어와 가입 절차 설명 영상','Financial literacy and onboarding videos'),
    pair('위험 고지를 포함한 상품 설명 자료','Product explainers with risk disclosures'),
    pair('금융 사기 예방과 보안 수칙 카드뉴스','Fraud awareness and security tips'),
    pair('승인된 리서치 자료에서 출처와 기준일을 포함한 시장 브리핑을 만듭니다.','Prepare market briefs with references and as-of dates from approved research.'),
    pair('일반 업무 절차를 안내하고 투자 상담은 담당자에게 연결합니다.','Explain routine procedures and refer investment questions to advisers.'),
    pair('고객 정보를 제외하고 수익 표현과 위험 고지는 준법 검토를 거칩니다.','Exclude client data and review claims and risk disclosures with compliance.'));
  sector('logistics',
    pair('운송 경로와 창고 서비스를 보여주는 소개 영상','Route explainers and warehouse tours'),
    pair('수출입 절차도와 글로벌 바이어 제안서','Trade process diagrams and buyer presentations'),
    pair('운항 일정과 통관 준비 안내','Shipping schedules and clearance guides'),
    pair('선적 일정과 실제 도착 예정일을 대조해 지연 건을 추리고 바이어 안내문을 준비합니다.','Compare scheduled and updated arrival dates, flag delays and draft buyer updates.'),
    pair('운송 단계별 필요 서류와 접수 창구를 안내합니다.','List documents and handover contacts by shipping stage.'),
    pair('통관과 운임 조건은 담당자 승인 후 확정합니다.','Have specialists confirm customs and freight terms.'));
  sector('public',
    pair('정책과 민원 신청 절차를 설명하는 다국어 영상','Multilingual policy and application explainers'),
    pair('공공서비스 안내도와 캠페인 포스터','Public service diagrams and campaign posters'),
    pair('모집 일정과 신청 방법 안내 카드','Deadline reminders and application guides'),
    pair('비식별 민원 기록을 유형별로 분류해 부서별 처리 현황을 요약합니다.','Classify de-identified requests and summarise progress by department.'),
    pair('승인된 공고의 출처와 신청 기한을 인용해 안내합니다.','Answer with deadlines and links to approved notices.'),
    pair('공식 용어, 접근성 및 개인정보 처리 기준을 검토합니다.','Review official terminology, accessibility and privacy requirements.'));
  const services = [
    ['video','production','video',pair('AI 영상 제작','AI video production'),pair('제품 사진과 대본으로 숏폼, 브랜드 영상, 다국어 안내 영상을 만듭니다.','Turn product photos and a brief into short films, brand videos and multilingual guides.'),pair('대본과 장면 구성안 → 편집 시안 → 채널별 영상 파일','Script and storyboard → rough cut → platform-ready video files')],
    ['design','production','design',pair('AI 디자인 제작','AI creative design'),pair('신상품을 알리는 배너부터 구매에 필요한 상세페이지까지 디자인합니다.','Design campaign banners, social artwork and e-commerce product pages.'),pair('브랜드 가이드 확인 → 대표 시안 → 매체별 이미지','Brand review → key visual → channel adaptations')],
    ['workflow','automation','docs',pair('AI 업무 자동화','Workflow automation'),pair('반복하는 입력·분류·보고를 연결하고 담당자가 결과를 검토할 수 있게 합니다.','Connect intake, classification and reporting with a human review step.'),pair('업무 흐름도 → 샘플 데이터로 테스트 → 자동화 구성과 운영 안내서','Workflow map → sample data tests → configured workflow and runbook')],
    ['social','production','social',pair('SNS 콘텐츠 제작','Social media content'),pair('릴스, 쇼츠, 네이버 클립의 주제와 게시 일정을 한 달 단위로 기획합니다.','Plan a month of short videos, captions and posts for each channel.'),pair('주제 선정 → 월간 캘린더 → 영상·이미지·게시 문구','Themes → content calendar → videos, images and captions')],
    ['agent','automation','agent',pair('AI 에이전트 구축','AI agents'),pair('사내 문서를 검색하고 답변 근거를 남기는 상담 도우미를 구축합니다.','Build a support assistant that searches approved documents and cites its sources.'),pair('자료·권한 검토 → 질의 테스트 → 답변 및 담당자 연결 규칙','Access review → question tests → response and escalation rules')],
    ['interactive','development','xr',pair('인터랙티브 개발','Interactive development'),pair('웹·앱부터 Unity와 Unreal Engine 기반 3D 공간과 XR 시뮬레이션까지 설계합니다.','Design web and mobile tools, 3D spaces and XR simulations with Unity or Unreal Engine.'),pair('플랫폼 선정 → 조작 가능한 시제품 → 기기 테스트 및 인계','Platform selection → interactive prototype → device tests and handover')]
  ].map(([id,kind,icon,title,description,steps])=>({id,kind,icon,title,description,steps}));
  // Prices are indicative Korean production estimates in KRW, separate from tuition and custom quotes.
  const plans = [
    ['starter','Starter','single',99000,1,2,pair('첫 홍보영상 한 편','A first promotion'),pair('기본 홍보 문구 · 내레이션 선택 · 수정 1회','Basic copy · optional narration · one revision')],
    ['standard','Standard','single',290000,3,5,pair('신상품 출시 캠페인','Product launch'),pair('홍보 문구와 AI 내레이션 포함 · 수정 2회','Copy and AI narration · two revisions')],
    ['premium','Premium','single',590000,5,10,pair('여러 채널에 집중 홍보','Multi-channel campaign'),pair('홍보 문구와 AI 내레이션 포함 · 수정 2회','Copy and AI narration · two revisions')],
    ['basic','Basic','monthly',290000,4,8,pair('매주 한 편씩 꾸준히','A weekly presence'),pair('기본 기획과 게시 문구 · 게시 대행 별도','Basic planning and captions · publishing quoted separately')],
    ['business','Business','monthly',590000,8,16,pair('매월 바뀌는 주제에 맞춰','Monthly campaigns'),pair('월간 기획과 게시 문구 · 기본 리포트 · 게시 대행 선택','Monthly plan and captions · basic report · optional publishing')],
    ['pro','Pro','monthly',990000,12,24,pair('채널 운영까지 함께','Managed channels'),pair('맞춤 기획과 게시 문구 · 게시 대행 및 상세 리포트 포함','Custom planning and captions · publishing and detailed reporting')]
  ].map(([id,name,cycle,price,videos,images,audience,scope])=>({id,name,cycle,price,videos,images,audience,scope}));
  const works = [
    ['latte','food','video','video',pair('Slo · 아이스 라테','Slo · Iced latte'),pair('얼음과 원두가 컵 주위로 모이는 8초 모션그래픽입니다. 마지막 장면에 매장명을 넣어 메뉴와 브랜드를 함께 소개합니다.','An eight-second motion spot brings ice and beans around a glass, closing with the café name.')],
    ['bloom','beauty','design','design',pair('Bloom · 세럼 론칭','Bloom · Serum launch'),pair('꽃잎과 병에 같은 색을 써서 제품의 질감에 시선을 모은 신제품 광고입니다.','A launch poster pairing translucent petals with the serum bottle in a single warm palette.')],
    ['terra','real-estate','video','video',pair('Terra · 워터프런트 빌라','Terra · Waterfront villa'),pair('가상의 빌라를 두 방향에서 조망하는 10초 소개 영상입니다. 테라스와 수영장, 건물의 배치를 보여줍니다.','A ten-second orbit around a fictional villa shows the layout of the terrace, pool and residence.')],
    ['dune','hospitality','design','design',pair('Dune · 리조트 캠페인','Dune · Resort campaign'),pair('해가 진 직후의 수영장과 사막 풍경을 대비시킨 객실 예약용 광고입니다.','A resort booking visual frames an evening pool against warm desert light.')],
    ['route','logistics','automation','workflow',pair('Route · 입항 지연 알림','Route · Arrival alerts'),pair('가상 선적표에서 일정이 늦어진 건만 추려 담당자가 검토할 안내문을 준비합니다.','Compare simulated arrival dates and prepare a notice for review only when a shipment is late.')],
    ['move','retail','design','design',pair('Move · 러닝화 컬렉션','Move · Running shoes'),pair('신발의 밑창을 따라 포인트 색상을 반복해 달리는 느낌을 살린 제품 광고입니다.','A contrasting line follows the shoe silhouette to convey motion in a launch creative.')],
    ['villa','architecture','xr','interactive',pair('Terra · 3D 건축 모형','Terra · Interactive 3D'),pair('시점을 움직여 건물의 외벽, 테라스와 수영장 배치를 비교하는 웹 모형입니다.','Rotate this browser model to explore how the façade, terrace and pool fit together.')],
    ['zest','food','design','design',pair('Zest · 시트러스 소다','Zest · Citrus soda'),pair('탄산의 움직임과 과일 단면을 강조한 여름 한정 메뉴 포스터입니다.','An orange slice and a splash of sparkling water introduce a seasonal soda.')],
    ['trials','fitness','automation','workflow',pair('Pace · 체험 수업 예약','Pace · Trial classes'),pair('정원이 다른 그룹 수업에 예약 요청이 들어오면 잔여석과 대기 인원을 계산합니다.','Calculate available places and waitlist counts for new trial requests in a sample class.')]
  ].map(([id,industry,category,service,title,description])=>({id,industry,category,service,title,description}));
  window.ACUMELO.studio = {services,sectors,plans,works};
})();
