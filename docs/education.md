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

industries의 id에 맞춰 assets/studio/industry-{id}.svg 아이콘을 추가합니다. 연결된 programs가 없는 산업은 해당 업종을 선택한 문의 양식으로 이동합니다. 패키지를 추가할 때는 산업에 intro와 audience를 추가하고 programs의 industryId를 연결합니다.

패키지는 제안용 예시입니다. hours는 전체 권장 시간이며 sessions에 균등 배분합니다. fieldIds는 교육 분야, courseIds는 확정 강의, instructorIds는 담당 강사와 연결합니다. 해당 강의에 연결된 승인 영상과 실제사례만 표시합니다. 문의의 연락처와 상세 내용은 주소에 포함하거나 서버로 전송하지 않습니다.

## Education에서 산업별 패키지 찾기

각 분야의 목록과 개수는 programs의 fieldIds에서 가져옵니다. 통합 과정은 연결된 모든 분야에 한 번씩 표시합니다. 패키지를 등록할 때 산업별 페이지와 교육 분야 페이지에 따로 입력할 필요가 없습니다.

교육 카드의 패키지 수를 누르면 전체 목록이 펼쳐집니다. 분야 주소에 packages=all 또는 산업 ID를 지정하면 해당 목록을 바로 공유할 수 있습니다. 예를 들어 ?page=design&packages=real-estate는 부동산과 관련된 AI 디자인 패키지를 보여줍니다.
