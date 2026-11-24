---
name: rfp-schedule
description: "공공/B2B RFP·공고·사전규격서에서 ②일정·D-Day(공고일·사업설명회·질의 마감·제안서 제출 마감·평가·계약체결 등 11개 강제 항목)를 추출해 D-Day 인터랙티브 표시 + 놓치면 안 되는 일정 강조 박스를 포함한 단일 HTML 페이지로 생성합니다."
---
 
## RFP 분석 기능 — ② 일정·D-Day (v6)
 
> 단일 산출물(웹페이지 1개) 전용. 본 문서는 원본 v4.1 산출물 ② **일정·D-Day**만 다룬다.
 
---
 
# 0) 기능 목적
 
공공/B2B 영업팀이 **RFP / 공고문 / 사전규격서 / 제안요청서 / 입찰 첨부자료**를 입력하면 **일정·D-Day 1종**을 **근거 기반**으로 자동 생성한다.
 
## 출력 산출물 (단일 HTML 페이지)
**② 일정 · D-Day** — 사업설명회 포함, 놓치면 안 되는 일정 강조, D-Day 자동 계산(KST)
 
---
 
# 1) 기업 정보 및 참여 가능성 판단
 
## 1.1 기업 구분/자격
- 사용자 또는 제공된 자료에서 기업 규모, 기업집단 소속 여부, 업종, 등록 및 면허 보유 여부를 확인한다.
- 근거가 없는 기업 정보는 추정하지 않고 "확인 필요"로 표시한다.
 
## 1.2 판정 규칙
- 기업 정보와 공고의 참가 제한·필요 자격을 대조하고 원문 위치와 판단 근거를 표시한다.
- 기업 규모나 기업집단 제한에 해당하는지 확인되지 않으면 참여 불가로 단정하지 않는다.
- 입찰·계약보증금의 지급각서 대체 가능 여부는 공고와 해당 기업의 조건을 확인한다.
- 요구 면허·등록의 보유 여부를 확인할 수 없으면 자격 충족으로 판정하지 않는다.
 
## 1.3 톤 규칙
- 판정 박스: 참여 가능=초록, 조건부=앰버, 불가=차콜 (3.2 팔레트 사용)
- 판정 근거(원문 위치 + 인용) 반드시 함께 제시
 
---
 
# 2) 입력 및 상호작용 정책
 
## 2.1 입력 원칙
- 사용자가 제공한 파일, 링크, 메일 및 회의 자료를 근거로 분석
- HWPX/HWP → `common/assets/hwp_extract.py`로 결정론적 텍스트 추출 (stdlib 무의존성). HWPX는 표까지 구조 추출(`--format md`), 바이너리 HWP(.hwp)는 본문 평문 추출. 추출 실패·암호화 시 변환본(DOCX/PDF/TXT/MD) 또는 원문 텍스트 요청
 
## 2.2 분석 파라미터
 
[메인 문서](plan.md)의 고정 파라미터를 적용하며, 아래 항목을 사용자에게 다시 질문하지 않는다.
 
- **Q1 사업 포지션**: 리텐션
- **Q2 현 운영 사업자**: 당사
- **Q3 주요 이슈 유무**: 모름
- **Q4 참여 형태**: 미정 — 검토 중
 
산출물 상단에 위 값을 분석 전제로 명시한다. 미정인 참여 형태를 확정하거나, 모르는 이슈가 없다고 단정하지 않는다.
 
---
 
# 3) 산출물 출력 형식
 
## 3.1 출력 형식
- **단일 HTML 페이지** (탭 UI 없음, 단일 deliverable 페이지)
- 출력 경로: `output/rfp-schedule-{공고번호 또는 사업명-슬러그}.html`
 
## 3.2 디자인 톤 — 화이트 기반 + 파랑 포인트
 
### 3.2.1 CSS 변수 (필수)
```css
:root {
  --accent:#2563EB; --accent-dark:#1D4ED8; --accent-subtle:#EFF6FF;
  --text-main:#111827; --text-sub:#6B7280;
  --border:#E5E7EB; --bg-page:#F9FAFB; --bg-card:#FFFFFF; --row-hover:#F3F4F6;
  --risk-high-text:#B91C1C; --risk-high-bg:#FEF2F2; --risk-high-bd:#FECACA;
  --risk-mid-text:#B45309;  --risk-mid-bg:#FFFBEB;  --risk-mid-bd:#FDE68A;
  --risk-low-text:#047857;  --risk-low-bg:#ECFDF5;  --risk-low-bd:#A7F3D0;
  --info-text:#1E40AF; --info-bg:#EFF6FF; --info-bd:#BFDBFE;
}
```
 
### 3.2.2 핵심 디자인 규칙
- **파랑 사용처(포인트만)**: 주요 버튼, 링크, 진행률 바, h2 좌측 4px 보더, 브랜드 마커. **표/패널/카드 전체 배경 금지.**
- **표 헤더**: 옅은 그레이 배경 + 파랑 하단 보더 2px. 행 hover `#F3F4F6`.
- **위험도**: High=red, Mid=amber, Low=green. 파랑 농도로 표현 금지.
- **알림 박스**: 좌측 4px 컬러 보더 + 흰 배경.
- **카드**: 흰 배경 + 그레이 보더 + 그림자. 모서리 12px.
- **폰트**: `Pretendard,"Apple SD Gothic Neo","Malgun Gothic",sans-serif`. 본문 14px/1.6.
 
### 3.2.3 CSS 베이스
```css
body{font-family:Pretendard,"Apple SD Gothic Neo",sans-serif;color:var(--text-main);background:var(--bg-page);margin:0;padding:24px;font-size:14px;line-height:1.6}
h2{font-size:20px;border-left:4px solid var(--accent);padding-left:10px}
.page-panel{padding:24px;background:var(--bg-card);border:1px solid var(--border);border-radius:12px;box-shadow:0 1px 2px rgba(0,0,0,0.04)}
table{width:100%;border-collapse:collapse;margin:12px 0;background:var(--bg-card)}
th{background:#F9FAFB;color:var(--text-main);padding:10px 12px;text-align:left;font-weight:600;font-size:13px;border-bottom:2px solid var(--accent)}
td{padding:10px 12px;border-bottom:1px solid var(--border);vertical-align:top}
tr:hover td{background:var(--row-hover)}
.risk-high,.risk-mid,.risk-low,.badge-accent{padding:2px 8px;border-radius:4px;font-size:12px;font-weight:600;border:1px solid}
.risk-high{color:var(--risk-high-text);background:var(--risk-high-bg);border-color:var(--risk-high-bd)}
.risk-mid{color:var(--risk-mid-text);background:var(--risk-mid-bg);border-color:var(--risk-mid-bd)}
.risk-low{color:var(--risk-low-text);background:var(--risk-low-bg);border-color:var(--risk-low-bd)}
.badge-accent{color:var(--accent);background:var(--accent-subtle);border-color:transparent}
.alert-box,.alert-info,.alert-warn,.alert-danger,.alert-success{padding:12px 16px;border-radius:6px;margin:12px 0;border-left:4px solid}
.alert-box{border:1px solid var(--border);border-left:4px solid var(--accent);background:var(--bg-card)}
.alert-info{border-left-color:var(--info-text);background:var(--info-bg);color:var(--info-text)}
.alert-warn{border-left-color:var(--risk-mid-text);background:var(--risk-mid-bg);color:var(--risk-mid-text)}
.alert-danger{border-left-color:var(--risk-high-text);background:var(--risk-high-bg);color:var(--risk-high-text)}
.alert-success{border-left-color:var(--risk-low-text);background:var(--risk-low-bg);color:var(--risk-low-text)}
.btn-primary{background:var(--accent);color:#fff;border:none;padding:8px 16px;border-radius:8px;cursor:pointer;font-weight:600;font-size:13px}
a{color:var(--accent-dark);text-decoration:none}a:hover{text-decoration:underline}
```
 
## 3.3 HTML 작성 규칙
- `<meta charset="utf-8">` 포함
- 본문: `<section class="page-panel" id="schedule">`
- 표: `<thead>/<tbody>/<th>` 사용
- 근거(출처·위치·원문 인용)는 `<details>` 또는 각주로 포함
 
## 3.4 [필수] 인라인 스크립트 방어 코딩 규칙
 
배경: 단일 HTML에 IIFE 인라인 스크립트가 여러 개 있을 때, 앞 블록의 런타임 에러 1개가 뒤 블록 동기 실행 전체를 중단시킴. 실제 ② D-Day의 `null.textContent` 에러로 다른 블록이 미렌더링된 사례 있음.
 
- **3.4.1** 모든 IIFE 블록은 **try-catch로 격리** (D-Day 등)
- **3.4.2** `getElementById`/`querySelector` 결과는 반드시 **null 체크** 후 사용
- **3.4.3** 동적 렌더링 함수는 **즉시 호출 + DOMContentLoaded 이중 안전망**
- **3.4.4** HTML 본문에 IIFE 블록은 **정확히 1개 필수** — D-Day 계산.
 
## 3.5 [필수] 모든 종류의 근거는 소스의 위치를 명확하게 명시
 
# 4) 산출물 상세 규칙 — ② 일정 · D-Day
 
## 4.2.1 일정 추출 항목
- 공고일, 의견 접수 기간, 질의 마감, 답변 게시
- **사업설명회/현장설명회/입찰설명회** (일시/장소/필참여부)
- 제안서 제출 마감, PT/발표일, 낙찰자 발표, 계약 예정일, 착수일
 
## 4.2.2 D-Day 표시
오늘(KST) 기준 남은/경과 일수. 제안서 제출마감 기준 D-Day 역산.
 
**구현 예시 (try-catch 격리 + null 체크)**:
```html
<div class="alert-box">
  📅 <b>제안서 제출 마감까지</b> <span id="dday-num">-</span>일 (마감일: <span id="dday-date">-</span> KST)
</div>
<!-- ↓ data-deadline 을 RFP 명시 마감일(ISO8601 +09:00)로 반드시 교체 — dday.js 가 여기서 읽음 -->
<div id="dday-config" data-deadline="__YYYY-MM-DDTHH:MM:00+09:00__"></div>
<script>
  /* ↓ [공유 자산 주입 — MUST] common/assets/dday.js 파일을 Read 한 뒤 내용을 여기에 verbatim 삽입.
       D-Day IIFE 직접 재작성 금지 — dday.js 가 단일 진실 출처(SSOT). */
</script>
```
 
## 4.2.3 "놓치면 안 되는 일정" 강조 박스 (필수)
- **사업설명회**(필참 여부 명시), **질의 마감**, **제안서 제출 마감**
- 기한 경과/재공고/촉박 일정 경고
- 파랑 좌측 보더 + 라이트 배경, "⚠️ 놓치지 마세요" 헤더
 
## 4.2.4 일정 추출 강제 항목 (STRICT)
 
일정 표는 **아래 11개 항목을 반드시 한 줄씩 생성**한다.
RFP에 없으면 "원문 미명시 — 확인 필요" 라벨로 행을 유지한다. **행 삭제 금지**.
 
| # | 항목 | 누락 시 라벨 |
|---|------|------------|
| 1 | 공고일 | "원문 미명시" |
| 2 | 사전규격 의견 접수 기간 | "사전규격 미수신 — 확인 필요" |
| 3 | 질의 마감 | "Q&A 마감일 미명시 — 나라장터 게시판 확인" |
| 4 | 답변 게시 (예정일) | "발주처 답변 게시 일정 확인 필요" |
| 5 | 사업설명회 | "미실시" 또는 일시·장소 |
| 6 | 전자입찰서 접수개시 | 필수 |
| 7 | 전자입찰서 접수마감 | 필수 |
| 8 | 입찰(개찰) | 필수 |
| 9 | 기술 제안서 평가 / PT | 필수 |
| 10 | 우선협상대상자 통보 | "기술평가 후 통보" |
| 11 | 계약체결 / 사업착수 | 필수 |
 
- "원문 미명시" 라벨이 1건 이상 있으면 **놓치면 안 되는 일정 박스**에 "확인 필요 항목 N건"을 별도 표기한다.

---
 
# 5) 근거 기반 분석 원칙
 
- **근거 우선**: 중요한 추출 값은 원천/위치/원문 인용/confidence/review status 포함
- **사실/분석/확인 필요 분리**: 원문 사실과 해석 혼동 금지
- **날짜/숫자 검증**: 일정은 YYYY-MM-DD 정규화
- **법률 단정 금지**: "위법" 단정 대신 "독소 조항 의심/경쟁 제한 가능성/질의 권장/법무 검토 필요"
 
---
 
# 6) 분석 절차
 
1. **분석 파라미터 적용** (§ 2.2): 메인 문서의 고정 값을 사용한다.
2. **② 일정 분석**: 4.2
3. **산출물 HTML 출력**: `output/rfp-schedule-{공고번호 또는 사업명-슬러그}.html`
 
---
 
