---
name: rfp-evaluation
description: "공공/B2B RFP·공고·사전규격서에서 ③평가·배점(기술/가격 비율·차등점수·저가입찰 패널티·복수예가)을 분석하고, 사용자 입력형 가격 시뮬레이션(예가 대비 % 단일 입력) + 기재부 회계예규 제7조 산식 + 입찰 시뮬레이션 스프레드시트 동봉을 포함한 단일 HTML 페이지로 생성합니다."
---
 
## RFP 분석 기능 — ③ 평가·배점 (v6)
 
> 단일 산출물(웹페이지 1개) 전용. 본 문서는 원본 v4.1 산출물 ③ **평가·배점 + 가격 시뮬레이션**만 다룬다.
 
---
 
# 0) 기능 목적
 
공공/B2B 영업팀이 **RFP / 공고문 / 사전규격서 / 제안요청서 / 입찰 첨부자료**를 입력하면 **평가·배점 1종**을 **근거 기반**으로 자동 생성한다.
 
## 출력 산출물 (단일 HTML 페이지 + 스프레드시트)
**③ 평가·배점** — 기술/가격 비율, 차등점수, 저가입찰 패널티, 복수예가, 사용자 입력형 가격 시뮬레이션, 입찰 시뮬레이션 스프레드시트(`.xlsx`) 동봉
 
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
- 출력 경로: `output/rfp-evaluation-{공고번호 또는 사업명-슬러그}.html`
- 입찰 시뮬레이션 스프레드시트: `output/rfp-evaluation-{슬러그}.xlsx` 동봉, HTML 본문에 다운로드 링크
 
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
- **파랑 사용처(포인트만)**: 주요 버튼, 링크, 진행률 바, h2 좌측 4px 보더. **표/패널/카드 전체 배경 금지.**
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
- 본문: `<section class="page-panel" id="evaluation">`
- 표: `<thead>/<tbody>/<th>` 사용
- 근거(출처·위치·원문 인용)는 `<details>` 또는 각주로 포함
 
## 3.4 [필수] 인라인 스크립트 방어 코딩 규칙
- **3.4.1** 모든 IIFE 블록은 **try-catch로 격리** (가격 시뮬)
- **3.4.2** `getElementById`/`querySelector` 결과는 반드시 **null 체크** 후 사용
- **3.4.3** 동적 렌더링 함수는 **즉시 호출 + DOMContentLoaded 이중 안전망**
- **3.4.4** HTML 본문에 IIFE 블록은 **정확히 1개 필수** — 가격 시뮬레이션.
 
## 3.5 [필수] 모든 종류의 근거는 소스의 위치를 명확하게 명시
 
# 4) 산출물 상세 규칙 — ③ 평가 · 배점 + 가격 시뮬레이션
 
## 4.3.1 배점 구조 추출 및 검산
- **기술:가격 비율** (예: 80:20, 90:10)
- 평가항목/세부배점, 정량/정성, 가점/감점
- 총점 합산 재계산, 누락/중복/충돌 감지
- **기술 점수 총 배점**과 **특이사항**(필수항목 미달 시 실격 등) 명시
 
## 4.3.2 차등점수제 적용 여부 (필수)
"적용 / 미적용 / 원문 미확인" 명시. 적용 시 등급/점수폭/방식 표.
 
## 4.3.3 복수예가 사업 여부 (필수)
- "복수예가 적용 / 단일예가 / 원문 미확인" 명확히 표시
- 복수예가인 경우: 예가 산정 방식(예: 15개 중 4개 추출 평균) 원문 인용, 예정가격 비공개 여부, **시뮬레이션 시 보수적 산정 근거** 명시
 
## 4.3.4 저가입찰 패널티 구간 (필수)
 
> **표현 규칙**: 사용자 노출 문구에서 "똥통" 단어 절대 사용 금지. **"저가입찰 패널티 구간"**, **"점수 급락 구간"**, **"패널티 적용 구간"** 사용.
 
**패널티 기준값 추출 우선순위 (필수)**
 
| 우선순위 | 조건 | 적용 기준 | 표기 |
|---|---|---|---|
| 1 | RFP/공고에 **패널티 기준 % 명시** (예: "60% 미만 시 패널티") | **RFP 원문 그대로** | "📄 적용 기준: RFP 본문 OO쪽 OO조 — XX%/YY%" + 원문 인용 박스 |
| 2 | RFP 미명시 | **표준 80%/70%** = 기재부 회계예규 제7조 | "📄 적용 기준: 기재부 회계예규 표준값 80%/70% — RFP 미명시" |
 
- AI는 분석 시작 시 RFP에서 패널티 기준 % 반드시 검색 (키워드: "% 미만", "추정가격의 OO%", "예정가격의 OO%", "저가입찰", "차등", "가격평가")
- RFP 명시 시 시뮬레이션 산식·표·차트 모두 RFP 기준값 사용 (절대 80/70 임의 적용 금지)
- 시뮬레이션 표·HTML 시뮬레이터·스프레드시트 상단에 **"적용 패널티 기준"** 박스 + 원문 인용
- 패널티 구간 행: 옅은 위험 배경(`#FEF2F2`), 배지는 `risk-high` 클래스
 
## 4.3.5 가격 시뮬레이션 — % 입력 기반 (필수)
 
> **시뮬레이션 입력은 "예가 대비 투찰률(%)" 단 하나. 원 단위 금액 입력 금지.** 추정가격·배점·패널티 기준은 RFP 분석값을 상수로 박아두고 사용자는 %만 조작. 환산 투찰가(원)는 출력 전용.
 
**산식 적용 우선순위 (필수)**
 
| 우선순위 | 조건 | 적용 산식 | 라벨 표기 |
|---|---|---|---|
| 1 | RFP에 **가격평가 산식 명시** | RFP 원문 산식 | "📄 적용 산식: RFP 본문 OO쪽 OO조" + 원문 인용 박스 |
| 2 | RFP 미명시/위임/추출 불가 | **기재부 회계예규 「협상에 의한 계약체결기준」 제7조** (아래 가/나) | "📄 적용 산식: 기획재정부 회계예규 「협상에 의한 계약체결기준」 제7조 ('12.1.1 개정) — RFP 미명시로 표준 산식 적용" |
 
**표기 규칙**:
- 시뮬레이션 결과 상단에 **반드시 "적용 산식" 라벨** 출력
- 2순위 적용 시 위 문구 그대로 명시 (단순 "표준 산식" 축약 금지)
- 1순위 적용 시 원문 위치 + 원문 인용 박스
- RFP 산식과 표준 산식이 다를 수 있으면 비교 박스로 함께 표시 ("RFP vs 표준 — 차이 OO점")
 
**기본(2순위) 표준 산식 — 기재부 회계예규 제7조**
 
가) 입찰가격 ≥ 추정가격 × 80% 구간:
```
평점 = 배점한도 × (최저입찰가격 / 해당입찰가격)
```
 
나) 입찰가격 < 추정가격 × 80% 구간 (저가입찰 패널티):
```
평점 = 배점한도 × [
  (최저입찰가격 / (추정가격 × 80%))
  − 2 × ((추정가격 × 80% − 해당입찰가격) / (추정가격 × 80% − 추정가격 × 70%))
]
```
 
**변수·처리 규칙**:
- **추정가격**: RFP 사업예산 (부가세 포함 여부 원문 확인)
- **최저입찰가격**: 미상 → **"내 투찰가 = 최저가" 보수 가정** (당사 최저가 시 만점)
- **80%/70% 상당가격**: 추정가격 × 0.8 / × 0.7. RFP 원문 우선, 미명시 시에만 표준 80/70
- 평점 < 0 → 0점 처리
- **복수예가**: "예정가격을 공고 기초가격 100% 기준 보수 가정. 실제 예가 ±3% 변동 가능. 실제 예가 발표 후 재계산 필요" 라벨 표시
 
**A. 구간별 시뮬레이션 표**
- 권장 구간: 100, 95, 90, 85, (상한+1), (상한), (상한−1), (상한−2), (상한−5), (하한+2), (하한), (하한−2) — **상한선 ±1% 경계 반드시 포함**
- 패널티 구간 행: 옅은 위험 배경 (`#FEF2F2`), 파랑 금지
- 결론: "**최고점수 권장 제안가는 예가 대비 약 OO% (패널티 상한선 직상 구간)**"
 
**B. 사용자 입력형 인터랙티브 시뮬레이션 (필수)**
 
UX 원칙: 사용자 입력은 "예가 대비 %" 단 하나. % 슬라이더 + 숫자 박스(양방향) → `oninput` 자동 계산.
 
표시 항목: 입력 % / 환산 투찰가(원, 출력 전용) / 적용 산식 구간(가/나) / 가격평가점수 / 패널티 여부 / 기술점수 합산 시 총점.
 
상수 주입: `data-est-price`, `data-price-weight`, `data-threshold-upper`, `data-threshold-lower`를 RFP 실제값으로 교체.
 
**구현 스니펫**:
```html
<div class="price-sim" style="background:var(--bg-card);border:1px solid var(--border);border-radius:12px;padding:20px;margin:16px 0;">
<h4 style="margin-top:0;">💰 가격평가 시뮬레이션 — 예가 대비 % 입력</h4>
<div class="alert-info" style="margin:8px 0 16px;">
    📄 <b>적용 산식:</b> <span id="sim-formula-label">__RFP 또는 표준 산식 라벨__</span><br>
    📄 <b>패널티 기준:</b> <span id="sim-threshold-label">상한 __X__% / 하한 __Y__% (출처: __RFP OO쪽 / 기재부 표준__)</span>
</div>
<div id="sim-constants" data-est-price="1000000000" data-price-weight="20" data-threshold-upper="0.80" data-threshold-lower="0.70"></div>
<table style="margin-bottom:12px;">
<tr><th style="width:40%;">추정가격 (RFP)</th><td><b id="sim-est-display">-</b> 원</td></tr>
<tr><th>가격평가 배점한도</th><td><b id="sim-weight-display">-</b> 점</td></tr>
</table>
<div style="margin:16px 0;">
<label style="font-weight:600;display:block;margin-bottom:8px;">예가 대비 투찰률 (%):
<input type="number" id="sim-ratio-num" min="50" max="110" step="0.1" value="88.0" style="width:90px;padding:6px 8px;border:1px solid var(--border);border-radius:6px;margin-left:8px;"> %
</label>
<input type="range" id="sim-ratio-slider" min="50" max="110" step="0.1" value="88.0" style="width:100%;accent-color:var(--accent);">
</div>
<table id="sim-result-table">
<tr><th style="width:40%;">예가 대비 투찰률</th><td><b id="r-ratio">-</b></td></tr>
<tr><th>환산 투찰가 (자동 계산)</th><td><b id="r-bid">-</b> 원</td></tr>
<tr><th>적용 산식 구간</th><td id="r-branch">-</td></tr>
<tr><th>가격평가점수</th><td><b id="r-score">-</b> / <span id="r-limit">-</span> 점</td></tr>
<tr><th>패널티 구간</th><td id="r-penalty">-</td></tr>
</table>
<small style="color:var(--text-sub);">* "내 투찰가 = 최저가" 보수 가정 (당사 최저가 시 만점).</small>
</div>
<script>
  /* ↓ [공유 자산 주입 — MUST] common/assets/price-engine.js 파일을 Read 한 뒤 내용을 여기에 verbatim 삽입.
       산식·IIFE·buildPriceTable 을 직접 재작성 금지 — price-engine.js 가 단일 진실 출처(SSOT). */
</script>
```
 
**구간표 자동 생성 로직 (공유 자산 포함)**:
`buildPriceTable(est,limit,thrU,thrL)` 함수는 `common/assets/price-engine.js` 안에 이미 정의되어 있다.
위 `<script>` verbatim 주입 시 자동으로 포함되므로 **별도 재정의 금지**.
 
## 4.3.6 입찰 시뮬레이션 스프레드시트 (필수)
 
`output/`에 `.xlsx` 동봉, HTML 본문에 다운로드 링크.
 
**시트 구성**:
- **Sheet1 산식 설명**: 기재부 회계예규 제7조 원문 + RFP 적용 산식, 변수 정의, 복수예가 가정, 패널티 상/하한 % 출처
- **Sheet2 시뮬레이션**: 🟡 입력(예가 대비 투찰률 % 1개), ⚪ 상수(추정가격/패널티 상한·하한/배점한도), 🔵 산출(환산 투찰가/구간/점수/패널티)
- **Sheet3 구간표**: 상한선 ±1% 경계 포함
 
**Sheet2 핵심 수식** (`est`, `wt`, `thrU`, `thrL`, `ratio` / `myBid=est*ratio/100`, `lowest=myBid`):
```
=MAX(0,MIN(wt,IF(myBid>=est*thrU,wt*(lowest/myBid),wt*((lowest/(est*thrU))-2*(((est*thrU)-myBid)/((est*thrU)-(est*thrL)))))))
```
 
색상: 헤더 옅은 그레이+파랑 하단 보더, 입력 노란색, 상수 회색, 산출 파란색. **"똥통" 단어 사용 금지** — "저가입찰 패널티 구간"/"점수 급락 구간" 사용.
 
## 4.3.7 전략적 의미 해설
가격 중심/기술 중심/incumbent-friendly/실적 증빙 중심/혁신 중심 등 사업 성격을 한 문단으로 설명.
 
---
 
# 5) 근거 기반 분석 원칙
 
- **근거 우선**: 중요한 추출 값은 원천/위치/원문 인용/confidence/review status 포함
- **사실/분석/확인 필요 분리**: 원문 사실과 해석 혼동 금지
- **날짜/숫자 검증**: 배점 합계 재검산
- **법률 단정 금지**: "위법" 단정 대신 "독소 조항 의심/경쟁 제한 가능성/질의 권장/법무 검토 필요"
 
---
 
# 6) 분석 절차
 
1. **분석 파라미터 적용** (§ 2.2): 메인 문서의 고정 값을 사용한다.
2. **③ 평가·배점 분석 + 가격 시뮬레이션 구축**: 4.3
3. **산출물 HTML 출력**: `output/rfp-evaluation-{공고번호 또는 사업명-슬러그}.html`. 4.3.6 스프레드시트도 `output/`에 동봉 (스프레드시트 파일 생성)
 
---
 
