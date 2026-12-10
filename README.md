# 덕성여자대학교 AI신약학과 소개 PPTX 스킬

비전공자·고등학생에게 덕성여자대학교 AI신약학과를 소개하는 8페이지 PPTX를, 정해진 규칙에 따라 반복해서 만들 수 있게 해 주는 Claude Code 스킬입니다.

## 구성

```
skills/duksung-ai-pharm-pptx/
├── SKILL.md            # 스킬 본문: 규칙, 슬라이드 구성, 자료 출처, 점검 목록
└── scripts/
    ├── build.js        # pptxgenjs로 8장 덱 생성
    ├── wordwrap.py     # 한글 단어 단위 줄바꿈 처리
    └── render.ps1      # (Windows) PowerPoint로 슬라이드를 PNG로 내보내 시각 점검
output/
├── 덕성여대_AI신약학과_소개_20261210.pptx   # 스킬로 만든 결과물
└── 덕성여대_AI신약학과_소개_20261210.pdf    # 같은 내용의 PDF (GitHub에서 바로 미리보기 가능)
```

## 규칙 요약

- 분량 약 8페이지
- 1페이지: 제목 "덕성여자대학교 AI신약학과", 작성자·제작일
- 2페이지: 목차 (설립 배경 및 학과 소개, 교육과정 소개, 교수진 소개, 진로 안내)
- 3~7페이지: 목차 순서대로, [학과 홈페이지](https://www.duksung.ac.kr/ai/main.do)에 적힌 내용만 사용
- 8페이지: 감사합니다, 연락처 02-901-8727 / aipharm@duksung.ac.kr

## 사용법

1. `skills/duksung-ai-pharm-pptx` 폴더를 `~/.claude/skills/` 아래에 복사합니다.
2. Claude Code에서 `/duksung-ai-pharm-pptx`를 입력하거나 "AI신약학과 소개 PPT 만들어줘"라고 요청합니다.

스크립트를 직접 실행하려면 Anthropic `pptx` 스킬 폴더 경로를 `PPTX_SKILL_DIR` 환경 변수로 지정해야 합니다. 자세한 내용은 `SKILL.md`를 참고하세요.
