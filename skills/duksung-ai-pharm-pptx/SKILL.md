---
name: duksung-ai-pharm-pptx
description: 덕성여자대학교 AI신약학과를 비전공자·고등학생에게 소개하는 8페이지 PPTX 발표자료를 정해진 규칙에 따라 만든다. "AI신약학과 소개 PPT", "학과 소개 발표자료 만들어줘", "덕성여대 AI신약학과 PPTX" 같은 요청이나 /duksung-ai-pharm-pptx 호출 시 사용한다.
---

# 덕성여자대학교 AI신약학과 소개 PPTX 만들기

이 스킬은 아래 **규칙**에 따라 학과 소개 PPTX를 만든다. 사용자가 호출할 때 규칙 일부를 바꿔 말하면(예: 작성자, 분량, 추가 섹션) 그 부분만 바꾸고 나머지 규칙은 그대로 따른다.

## 0. 먼저 할 일

1. `anthropic-skills:pptx` 스킬을 로드한다. PPTX 파일을 만들고 검증하는 방법은 그 스킬을 따른다.
2. 아래 "자료 출처"의 페이지를 모두 새로 읽는다(웹 페이지 내용은 바뀔 수 있으니 이전 결과를 재사용하지 않는다). 직접 WebFetch 도구가 없으면 `web-fetch` 에이전트에 URL과 필요한 항목을 명시해 요청한다.

## 1. 규칙 (기본값)

| 항목 | 규칙 |
|---|---|
| 대상 | 비전공자, 고등학생 → 쉬운 말, 전문용어는 짧게 풀어 쓰기 |
| 분량 | 약 8페이지 |
| 작성자 | AI신약학과 육건우 |
| 제작일 | PPT를 만드는 날짜 (YYYY년 MM월 DD일) |
| 연락처 | 전화 02-901-8727 / 이메일 aipharm@duksung.ac.kr |
| 내용 출처 | https://www.duksung.ac.kr/ai/main.do 및 그 하위 페이지에 **적힌 내용만** 사용 |
| 파일명 | `덕성여대_AI신약학과_소개_YYYYMMDD.pptx` (사용자가 위치를 지정하지 않으면 현재 작업 디렉터리에 저장) |

## 2. 슬라이드 구성

| 페이지 | 내용 |
|---|---|
| 1 | 표지. 큰 제목 **"덕성여자대학교 AI신약학과"**. 그 아래 작은 글씨로 `AI신약학과 육건우`, `제작일: YYYY년 MM월 DD일` |
| 2 | 목차: ① 설립 배경 및 학과 소개 ② 교육과정 소개 ③ 교수진 소개 ④ 진로 안내 |
| 3 | 설립 배경 및 학과 소개 (학과소개 페이지) |
| 4 | 학과 소개 계속 – 교육목표·전공목표 (교육목표 페이지) |
| 5 | 교육과정 소개 – 학년별 주요 과목, 이수 학점 (교과과정 페이지; 전공진로 로드맵이 있으면 함께 활용) |
| 6 | 교수진 소개 – 교수별 이름, 직위, 전공분야, 연구실 (교수 소개 페이지) |
| 7 | 진로 안내 – 산업분야, 공공기관, 교육·연구, 기타 (진로 페이지) |
| 8 | 마무리. 큰 글씨 **"감사합니다"**, 아래에 "문의: 02-901-8727 / 이메일: aipharm@duksung.ac.kr" |

3~7페이지는 반드시 목차 순서를 따른다. 한 섹션의 내용이 많아 한 장에 담기 어렵거나 너무 적으면 3~7페이지 안에서 배분을 조정하되 전체는 8페이지 내외를 유지한다.

## 3. 자료 출처 (학과 홈페이지)

| 용도 | URL |
|---|---|
| 메인 | https://www.duksung.ac.kr/ai/main.do |
| 학과소개 | https://www.duksung.ac.kr/ai/contents/contents.do?ciIdx=5352&menuId=7389 |
| 교육목표 | https://www.duksung.ac.kr/ai/contents/contents.do?ciIdx=5353&menuId=7390 |
| 전공진로 로드맵 | https://www.duksung.ac.kr/ai/contents/contents.do?ciIdx=5354&menuId=7391 |
| 교과과정 | https://www.duksung.ac.kr/ai/contents/contents.do?ciIdx=5372&menuId=7429 |
| 교수 소개 | https://www.duksung.ac.kr/ai/univ/profInfo.do?miIdx=75&menuId=1412 |
| 진로 | https://www.duksung.ac.kr/ai/contents/contents.do?ciIdx=5355&menuId=7408 |
| 위치 및 연락처 | https://www.duksung.ac.kr/ai/contents/contents.do?ciIdx=5356&menuId=7409 |

URL이 바뀌어 열리지 않으면 메인 페이지 메뉴나 사이트맵(https://www.duksung.ac.kr/ai/content/sitemap.do)에서 같은 이름의 메뉴를 찾는다.

## 4. 내용 작성 원칙 (중요)

- **홈페이지에 없는 내용은 절대 넣지 않는다.** 일반 상식, 다른 대학 정보, 업계 통계, 추측(예: 취업률, 연봉, 입시 경쟁률)을 추가하지 않는다.
- 쉬운 표현으로 바꾸는 것은 허용하지만 의미를 바꾸거나 부풀리지 않는다.
- 홈페이지에 "설립 배경"이 따로 없으면 학과소개 페이지에 적힌 학과 설립 취지·소개 문구만 사용하고, 없는 배경 이야기를 지어내지 않는다.
- 교수 이름·직위·전공·연구실, 과목명, 학점은 원문 그대로 옮긴다.
- 어떤 섹션에 쓸 자료가 홈페이지에 없거나 페이지가 열리지 않으면 내용을 채워 넣지 말고, 작업 후 사용자에게 어느 부분이 비었는지 알린다.
- 1페이지 작성자·제작일, 8페이지 연락처는 규칙에서 정한 값이므로 그대로 쓴다.

## 5. 디자인

- 16:9, 슬라이드마다 일관된 색상과 글꼴(한글이 깨지지 않는 글꼴, 예: 맑은 고딕).
- 한 장에 글을 빽빽하게 넣지 말고 핵심 3~5개 항목으로 정리. 고등학생이 읽기 쉬운 크기(본문 18pt 이상 권장).
- 교육과정은 학년별 표나 단계 그림, 교수진은 카드형, 진로는 분야별 아이콘/박스처럼 시각적으로 구분한다.
- 홈페이지 이미지·로고를 무단으로 가져오지 않는다. 필요하면 단순한 도형·아이콘으로 표현한다.

## 5-1. 제작 스크립트 (이 스킬의 `scripts/` 폴더)

이전 제작에서 검증된 스크립트가 있으니 처음부터 새로 짜지 말고 재사용한다.

| 파일 | 역할 |
|---|---|
| `build.js` | pptxgenjs로 8장 덱 생성. `node build.js <출력.pptx> "YYYY년 MM월 DD일"`. **슬라이드 3~7의 텍스트 배열(goals, years, profs, 진로 목록 등)은 이번에 새로 읽은 홈페이지 내용과 대조해 다르면 반드시 고친다.** |
| `wordwrap.py` | 빌드 후 실행. 한글이 단어 중간에서 줄바꿈되는 문제 해결(텍스트 언어를 ko-KR로, `eaLnBrk="0"`). `python -I wordwrap.py <파일.pptx>` |
| `render.ps1` | LibreOffice가 없는 Windows에서 PowerPoint로 슬라이드를 PNG로 내보내 시각 점검. PowerShell 도구에서 `& render.ps1 -Pptx <파일> -OutDir <폴더>` |

환경 메모 (Windows):
- pptxgenjs, react-icons, react, react-dom, sharp는 스크래치패드에 `npm install` 후, `NODE_PATH`를 그 `node_modules`로 지정해 실행(pptx 스킬의 `apply_theme.js`가 pptxgenjs를 찾아야 함). 환경 변수 `PPTX_SKILL_DIR`에 pptx 스킬 폴더(그 안에 `scripts/apply_theme.js`가 있는 폴더) 경로를 지정해야 한다. 예: `PPTX_SKILL_DIR=<pptx 스킬 경로> NODE_PATH=<node_modules> node build.js out.pptx "2026년 12월 10일"`
- validate.py용 파이썬 패키지: `pip install python-pptx lxml defusedxml pillow`.

## 6. 완료 전 점검

pptx 스킬의 검증 절차(이미지로 렌더링해 확인 등)를 거친 뒤 아래를 확인한다.

- [ ] 총 8페이지 내외, 페이지 순서가 위 구성과 일치
- [ ] 1페이지 제목·작성자·제작일, 8페이지 "감사합니다"·전화·이메일이 정확
- [ ] 3~7페이지의 모든 사실이 홈페이지 원문에서 확인됨 (없는 내용 없음)
- [ ] 글자 넘침, 겹침, 한글 깨짐 없음

마지막으로 사용자에게 파일 전체 경로와, 홈페이지에서 찾지 못해 비워 둔 내용이 있으면 그 목록을 알려준다.
