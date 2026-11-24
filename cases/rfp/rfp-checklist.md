---
name: rfp-checklist
description: "공공/B2B RFP·공고·사전규격서에서 ⑥구비서류 체크리스트(3단계 그룹·근거 조항·매핑 리스트·per-member 공동수급 10항목·수행실적 요건·체크박스+localStorage 영속화)를 표준 베이스라인 45+ 기반으로 단일 HTML 페이지로 생성합니다."
---
 
## RFP 분석 기능 — ⑥ 구비서류 체크리스트 (v6)
 
> 단일 산출물(웹페이지 1개) 전용. 본 문서는 원본 v4.1 산출물 ⑥ **구비서류 체크리스트**만 다룬다.
 
---
 
# 0) 기능 목적
 
공공/B2B 영업팀이 **RFP / 공고문 / 사전규격서 / 제안요청서 / 입찰 첨부자료**를 입력하면 **구비서류 체크리스트 1종**을 **근거 기반**으로 자동 생성한다.
 
## 출력 산출물 (단일 HTML 페이지)
**⑥ 구비서류 체크리스트** — 단계별(사업참여등록/입찰/낙찰후계약), 근거 조항, 매핑 리스트 우선, 체크박스+localStorage 영속화
 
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

공동수급이 명시적으로 불허되지 않았다면 § 4.6.6의 구성원사별 서류를 검토 대상으로 포함한다. 구성원사명과 수가 확인되지 않으면 자리표시자와 확인 필요 상태를 사용한다.
 
## 2.3 [필수] 입력 문서 프리플라이트 프로파일링 (대용량·스캔 대응, 분석 시작 전 무조건 선행)
 
수백 페이지·스캔 문서에서 **컨텍스트가 조용히 잘려 체크리스트 후반 요건이 통째로 누락되는 것**을 막기 위해, 분석 본문 작성 **이전에** 입력 문서를 먼저 프로파일링한다. 이 단계는 §2.2 분석 파라미터 적용과 함께 분석의 최선두에서 1회 실행한다.
 
### 2.3.1 프로파일링 항목 (4가지, 모두 기록)
- **P_total (총 페이지 수)** — 입력 문서의 전체 페이지/장 수를 먼저 확정한다. PDF면 페이지 수, HWP/DOCX면 변환 후 페이지 수. 확정 불가 시 "불명"으로 기록하고 부분 분석 경고를 디폴트 ON.
- **텍스트 추출 가능 여부** — 본문 텍스트가 실제로 추출되는지 확인. 추출 텍스트가 페이지 수 대비 비정상적으로 적으면(예: 페이지당 평균 100자 미만) **스캔/이미지 PDF로 판정** → OCR 미적용 경고.
- **HWP/한글 전용 포맷 여부** — 변환 실패·깨짐 시 "원문 일부 미반영 가능" 경고.
- **컨텍스트 한계 초과 위험** — P_total이 크면(체감 임계: 본문 텍스트가 한 번에 적재 불가한 규모) **청크 분할 처리 필요**로 플래그.
 
### 2.3.2 처리 규칙
- P_total을 **반드시 변수로 보존**하고 분석 범위를 추적한다.
- 분석 진행 중 **실제로 근거를 인용·반영한 최대 페이지 / 페이지 범위(P_covered)**를 추적한다.
- HTML에 `<!-- COVERAGE: covered=<P_covered> total=<P_total> scanned=<yes|no> -->` 형식으로 분석 범위를 기록한다. 수치를 확인할 수 없는 경우 `?`를 사용한다.
- 분석 범위가 전체보다 작거나 전체 페이지 수가 불명확하거나 스캔 문서인 경우 `class="coverage-warning"` 영역에 부분 분석 경고를 표시한다.
- **스캔/추출불가 판정 시**: 빈 결과를 "해당 없음"으로 오인하지 말 것. 본문 상단에 `.alert-warn` 박스로 "본 문서는 스캔/이미지 또는 변환불가 포맷으로 일부 본문이 추출되지 않았습니다 — 누락 가능" 강제 표시 후, 추출된 범위만으로 분석.
- **대용량(청크 필요) 판정 시**: 문서를 페이지/섹션 단위로 나눠 부분별로 베이스라인 매칭을 수행하고, 부분 결과를 통합(병합 시 중복 서류는 1행으로 dedupe).
 
### 2.3.3 사용자 사전 고지 (조건부)
P_total이 불명이거나, 스캔/추출불가로 판정되거나, 컨텍스트 한계 초과가 의심되면 — 분석 결과를 내기 전에 한 줄로 고지한다: "입력 문서 약 N페이지 / [스캔·대용량] 감지 — 부분 누락 위험이 있어 커버리지 경고를 함께 표기합니다." (분석은 중단하지 않고 계속 진행)
 
---
 
# 3) 산출물 출력 형식
 
## 3.1 출력 형식
- **단일 HTML 페이지** (탭 UI 없음, 단일 deliverable 페이지)
- 출력 경로: `output/rfp-checklist-{공고번호 또는 사업명-슬러그}.html`
 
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
- 본문: `<section class="page-panel" id="checklist">`
- 표: `<thead>/<tbody>/<th>` 사용
- 근거(출처·위치·원문 인용)는 `<details>` 또는 각주로 포함
 
## 3.4 [필수] 인라인 스크립트 방어 코딩 규칙
 
배경: IIFE 인라인 스크립트의 런타임 에러는 후속 동기 실행을 중단시킴. 실제 ⑥ 체크리스트 30개 항목이 미렌더링된 사례 있음.
 
- **3.4.1** 모든 IIFE 블록은 **try-catch로 격리** (체크리스트 영속화)
- **3.4.2** `getElementById`/`querySelector` 결과는 반드시 **null 체크** 후 사용
- **3.4.3** 동적 렌더링 함수(`renderChecklist` 등)는 **즉시 호출 + DOMContentLoaded 이중 안전망**
- **3.4.4** HTML 본문에 IIFE 블록은 **정확히 1개 필수** — 체크리스트 영속화.
 
## 3.5 [필수] 모든 종류의 근거는 소스의 위치를 명확하게 명시
 
# 4) 산출물 상세 규칙 — ⑥ 구비서류 체크리스트
 
## 4.6.0 체크리스트 작성 핵심 원칙 (필수 준수)
- **1 항목 = 1 서류** (§ 4.6.13 Step 3) — 묶음 표현 절대 금지
- **공동수급 시 구성원사별 서류 강제 생성** (§ 4.6.6) — 대표사만 나열 금지
- 각 항목에 근거(`s` 필드: 공고/RFP 위치) 필수
- localStorage 키는 `rfp-checklist-{사업명-슬러그}`로 고유화
 
## 4.6.1 최상단 표기 (필수)
- **원본대조필 필요 여부**: 필요/불필요/원문 미확인 (적용 서류 + 원문 위치)
- **진행률 표시 영역**: 전체 X/Y 완료, 단계별 진행률, 마지막 업데이트 시각, 전체 해제 버튼, 미체크만 보기 토글
 
## 4.6.2 단계(그룹) — 3단계 (필수)
1. **사업참여등록 시** (= 입찰참가등록)
2. **입찰 시** (= 제안서 제출 시)
3. **낙찰 후 계약 시**
 
## 4.6.3 표 컬럼 (필수)
 
| 컬럼 | 비고 |
|---|---|
| 체크박스(준비완료) | localStorage 영속화 |
| 단계 | 1/2/3 그룹 |
| 대표서류명 | 유사표현 통합 후 |
| 원문 표현 | 원문 그대로 보존 |
| 제출 형태 | 원본/사본/스캔/PDF |
| 발급·취득 경로 | [발급위치] 원문 그대로 |
| **근거 조항** | RFP 원문 조항 위치(페이지/조항번호) + 인용 (없으면 "근거 조항 미확인") |
| 링크 | |
| 마감·유효기간 | |
| **수행실적 요건** | 실적 서류인 경우 구체 요건 (예: "100G 회선 1건 이상", "최근 5년 100억 이상 무선 1건 이상") |
| 상태 | **마지막 컬럼 필수** — `<span class="status-badge status-todo">🔘 준비 중</span>`, 체크 시 JS가 "✅ 완료"로 자동 전환 (§ 4.6.10 참조) |
 
**"담당" 컬럼 포함 금지** (영업이 담당이므로 불필요).
 
## 4.6.4 매핑 리스트 우선 적용 (필수)
- 본 문서 하단의 **[유사표현그룹]** / **[발급위치]** 블록을 **최우선 반영**
- 발급위치는 원문 그대로 (임의 수정/축약 금지)
- 매핑 리스트에 없는 서류는 "발급위치 원문에 없음(확인 필요)"
 
## 4.6.5 인감증명서 처리 (필수)
"인감증명서" 요구 시 **법인인감증명서**와 **사용인감증명서**를 **둘 다 별도 항목**으로 추가. 발급위치는 [발급위치] 원문 그대로.
 
## 4.6.6 협력업체 및 공동수급체 구성원 수령 서류 (필수)
 
배경: RFP/공고에 "공동수급" 허용 문구가 있고, § 2.2의 참여 형태가 미정인 경우, 체크리스트는 **대표사 서류만 나열하는 것을 금지**한다. 구성원사(파트너사)별로 동일 서류를 별도 항목으로 강제 생성해야 한다.
 
또한 RFP에서 요구될 가능성이 높은 다음 서류를 누락 없이 식별:
- 제안 장비/솔루션의 **기술지원확약서(확약서)**
- **보증서** (제품/서비스 보증)
- **CC인증서** (Common Criteria)
- **보안기능확인서**
- 기타 제안 솔루션/장비/제품 관련 인증서·확인서류
 
각 제안 솔루션/장비별 **별도 항목 분리**, 발급/취득 경로 "협력업체 수령". 불명확/Optional도 반드시 포함.
 
### 4.6.6.1 트리거 조건 (디폴트 역전 — 명시적 불허만 비활성)
 
> **변경 배경**: 기존 키워드 매칭 방식("공동수급 단어 등장 시 활성")은 RFP에 단어가 누락되거나 표현이 달라지면 비활성되어 per-member 서류가 누락되는 사례 다발. **디폴트를 역전**시켜 "명시적 불허 키워드"가 발견되지 않는 한 **컨소시엄 가정으로 강제 활성화**한다 (비대칭 페널티 원칙 — Type II 누락 비용 > Type I 과잉 비용).
 
**활성화 조건 (디폴트 = ON)**:
- 다음 **비활성화 조건**에 해당하지 않으면 **무조건 활성** (DEFAULT ON)
 
**비활성화 조건 (아래 중 하나라도 충족 시에만 OFF)**:
1. **RFP/공고에 명시적 불허 키워드 존재** — grep으로 검증:
   ```
   grep -nE '(공동수급|공동도급|공동계약|컨소시엄)[^。]{0,30}(불가|불허|제한|금지|배제|미허용)' [RFP 본문]
   grep -nE '(단독입찰|단독수급|단독계약)[^。]{0,20}(만|한정|원칙)' [RFP 본문]
   ```
   → 명시적 불허가 1건 이상이면 비활성화
2. **§ 2.2 Q4 값 = "단독 입찰"** (현재 고정 값에는 해당하지 않음)
3. **참가자격의 "공동수급/컨소시엄"이 "불가"로 판정**된 경우
 
**위 1~3에 해당하지 않으면 무조건 활성** — "공동수급 단어가 없다"는 비활성 사유가 아님.
 
**§ 2.2 Q4 = "미정 — 검토 중"인 경우**: 비활성 조건 1·3을 검사 → 명시 불허가 없으면 **컨소시엄 가정으로 활성** (안전 측 디폴트).
 
### 4.6.6.2 구성원사별 강제 생성 항목 (각 구성원사마다 1줄씩 분리 생성)
 
| # | 서류명 | 단계 | 근거 키워드 |
|---|--------|------|------------|
| 1 | 구성원사 경쟁입찰참가자격등록증 (나라장터 출력본) | 사업참여등록 / 입찰 | "참가자격등록증", "G2B 등록" |
| 2 | 구성원사 법인등기사항전부증명서 (3개월 이내) | 입찰 | "법인등기", "등기부등본" |
| 3 | 구성원사 사업자등록증 사본 | 입찰 | "사업자등록증" |
| 4 | 구성원사 신용평가등급확인서 (유효기간 내) | 입찰 | "신용평가", "신용등급" |
| 5 | 구성원사 최근 3년 결산 재무제표 | 입찰 | "재무제표", "결산서" |
| 6 | 구성원사 국세·지방세 납세증명서 | 입찰 / 낙찰후계약 | "납세증명" |
| 7 | 구성원사 4대보험 가입증명서 | 낙찰후계약 | "4대보험", "사회보험" |
| 8 | 구성원사 보안서약서 / 신원조사 동의서 | 낙찰후계약 | "보안서약", "신원조사" |
| 9 | 공동수급협정서 (대표사·구성원사 인감 날인) | 사업참여등록 | "공동수급협정서" |
| 10 | 공동이행/분담이행 비율 명시서 | 사업참여등록 | "지분율", "분담비율" |
 
생성 시 항목 텍스트 형식:
- `"[구성원사명 또는 '구성원사 ①'] 경쟁입찰참가자격등록증 (나라장터 출력본)"`
- 구성원사명을 모를 경우 `[구성원사 ①]`, `[구성원사 ②]` 로 자리표시자(placeholder) 사용
 
- 단독입찰이 확정되면 본문에 "단독입찰 전제 — 공동수급 시 추가 서류 N건 별도 발생" 경고를 표시한다.
 
## 4.6.7 수행실적 요건 명시 (필수)
- "수행실적/유사실적/이행실적" 요구 시 **구체 요건 그대로 명시**
- 예: "100G 회선 사업 1건 이상", "최근 5년 내 공공기관 100억 이상 무선통신망 구축 1건 이상", "AICC 구축 3건 이상"
- ⑤ 유사사업 리스트와 자동 매핑 (⑤ 산출물 ⭐ 배지 연결)
- 최대한 자세하게 기술. 특히 사업 요건을 위한 실적증빙 서류들에 대해 명확하게 정리 필요.
 
## 4.6.8 발표자 관련 서류 분리
발표자의 **재직증명서**와 **4대보험** 서류가 모두 필요하면 서로 다른 항목으로 분리.
 
## 4.6.9 구비서류 참고 자료
- 사용자가 제공한 증빙서류총괄표, 입찰 관련 서류 목록, 유사 사업 자료의 링크를 확인하여 표시한다.
- 제공되지 않은 자료는 링크를 추정하지 않고 "참고 자료 확인 필요"로 표시한다.
 
## 4.6.10 체크박스 + localStorage 영속화 (필수, 강제력 강화)
 
 
> 체크박스를 누르면 "완료" 상태가 시각적으로 명확히 보여야 함. 단순 취소선/투명도만으로는 부족. 아래 5요건 모두 만족.
 
**A. 필수 시각화 요건**
1. **상태 배지 자동 전환**: 상태 컬럼 배지 — 미체크 "🔘 준비 중" (회색), 체크 "✅ 완료" (초록). **텍스트가 실제로 바뀌어야 함** (배경색만 X)
2. **행 좌측 그린 마커**: 체크 시 좌측 4px 초록 보더(`#10B981`)
3. **취소선 + 옅은 그린 배경**: 텍스트 취소선 + opacity 0.55 + `#ECFDF5`
4. **행 전체 클릭 영역**: 행 어디든 클릭하면 토글 (단, `<a>`/`<button>`/다른 `<input>`/`<label>` 클릭은 제외)
5. **상단 진행률 즉시 반영**: "전체 X/Y 완료 (XX%)" 카운터/바 즉시 갱신
 
**B. HTML 구조 — 각 행 (필수)**
```html
<tr data-row data-doc-id="docId-slug">
<td><input type="checkbox" class="doc-check" data-doc-id="docId-slug" id="chk-rfp{slug}-docId-slug"></td>
<td>1단계</td>
<td>법인등기부등본</td>
<!-- ... 나머지 컬럼 ... -->
<td><span class="status-badge status-todo">🔘 준비 중</span></td>
</tr>
```
- 체크박스 ID: `chk-rfp{공고번호-슬러그}-{대표서류명-슬러그}`
- 행 식별자: `data-row`(필터링), `data-doc-id`(저장 키)
- 표 헤더 마지막 컬럼은 반드시 "상태"
 
**C. 구현 스니펫 (그대로 사용 권장)**
 
> **§ 3.4 정합 주석**: 본 IIFE는 **HTML 본문의 유일한 인라인 스크립트 블록**이다 (본 문서는 단일 페이지). § 3.4.1에 의거 **try-catch 격리 필수**, § 3.4.2에 의거 모든 DOM 조회는 null 체크.
 
```html
<div id="checklist-progress" class="alert-box">
<div>전체 <b><span id="done-count">0</span> / <span id="total-count">0</span></b> 완료 (<span id="done-pct">0</span>%)</div>
<progress id="progress-bar" value="0" max="100" style="width:100%;accent-color:var(--accent);"></progress>
<div style="margin-top:8px;">마지막 업데이트: <span id="last-updated">-</span></div>
<button onclick="resetChecklist()" style="background:var(--accent);color:#fff;border:none;padding:6px 12px;border-radius:6px;cursor:pointer;">전체 체크 해제</button>
<label style="margin-left:12px;"><input type="checkbox" id="filter-unchecked" onchange="filterUnchecked()"> 미체크만 보기</label>
</div>
<script>
(function(){try{
const RFP_KEY="rfp-checklist-{공고번호-슬러그}";
function setRowState(cb){const tr=cb.closest("tr");if(!tr)return;tr.classList.toggle("checked",cb.checked);const b=tr.querySelector(".status-badge");if(b){b.textContent=cb.checked?"✅ 완료":"🔘 준비 중";b.classList.toggle("status-done",cb.checked);b.classList.toggle("status-todo",!cb.checked);}}
function loadState(){const s=JSON.parse(localStorage.getItem(RFP_KEY)||"{}");document.querySelectorAll(".doc-check").forEach(cb=>{cb.checked=!!s[cb.dataset.docId];setRowState(cb);});updateProgress();if(s.__updatedAt){const el=document.getElementById("last-updated");if(el)el.textContent=s.__updatedAt;}}
function saveState(){const st={};document.querySelectorAll(".doc-check").forEach(cb=>{st[cb.dataset.docId]=cb.checked;});st.__updatedAt=new Date().toLocaleString("ko-KR",{timeZone:"Asia/Seoul"});localStorage.setItem(RFP_KEY,JSON.stringify(st));const el=document.getElementById("last-updated");if(el)el.textContent=st.__updatedAt;}
function updateProgress(){const all=document.querySelectorAll(".doc-check"),done=document.querySelectorAll(".doc-check:checked");const dc=document.getElementById("done-count"),tc=document.getElementById("total-count"),dp=document.getElementById("done-pct"),pb=document.getElementById("progress-bar");if(dc)dc.textContent=done.length;if(tc)tc.textContent=all.length;const p=all.length?Math.round(done.length/all.length*100):0;if(dp)dp.textContent=p;if(pb)pb.value=p;}
window.resetChecklist=function(){if(!confirm("모든 체크를 해제하시겠습니까?"))return;document.querySelectorAll(".doc-check").forEach(cb=>{cb.checked=false;setRowState(cb);});saveState();updateProgress();};
window.filterUnchecked=function(){const only=document.getElementById("filter-unchecked").checked;document.querySelectorAll("tr[data-row]").forEach(tr=>{const cb=tr.querySelector(".doc-check");tr.style.display=(only&&cb&&cb.checked)?"none":"";});};
function init(){
  document.querySelectorAll(".doc-check").forEach(cb=>cb.addEventListener("change",()=>{setRowState(cb);saveState();updateProgress();}));
  document.querySelectorAll("tr[data-row]").forEach(tr=>{tr.style.cursor="pointer";tr.addEventListener("click",e=>{if(e.target.closest("a, button, input:not(.doc-check), label, select, textarea"))return;const cb=tr.querySelector(".doc-check");if(!cb||e.target===cb)return;cb.checked=!cb.checked;setRowState(cb);saveState();updateProgress();});});
  loadState();
}
if(document.readyState!=="loading")init();else document.addEventListener("DOMContentLoaded",init);
}catch(e){console.error("checklist",e);}})();
</script>
<style>
tr.checked{background:#ECFDF5;box-shadow:inset 4px 0 0 #10B981}
tr.checked td{text-decoration:line-through;opacity:.55}
.status-badge{display:inline-block;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:600;white-space:nowrap}
.status-todo{color:#6B7280;background:#F3F4F6;border:1px solid #E5E7EB}
.status-done{color:#047857;background:#D1FAE5;border:1px solid #6EE7B7}
.doc-check{width:18px;height:18px;accent-color:#10B981;cursor:pointer}
tr[data-row]{cursor:pointer}
tr[data-row]:hover{background:#F3F4F6}
tr.checked:hover{background:#D1FAE5}
</style>
```
 
**D. AI 생성 시 강제 규칙 (위반 시 출력 거부)**
 
 
- **D.1 필수 포함**: 위 C항 스크립트/스타일은 HTML 출력에 **그대로 포함** (임의 단축/함수 생략 금지)
- **D.2 행별 마크업 필수**: 모든 체크리스트 행에 `<input type="checkbox" class="doc-check" data-doc-id="...">`와 `<span class="status-badge status-todo">🔘 준비 중</span>` **둘 다** 배치
- **D.3 표 헤더**: 표 헤더 마지막 컬럼은 반드시 "상태"
 
## 4.6.11 표준 카테고리 베이스라인 (필수)
체크리스트는 RFP 본문에서 발견된 항목만으로 구성하지 않는다. 공공 입찰의 표준 카테고리 베이스라인을 먼저 깔고, RFP 도출 항목을 그 위에 매핑한다.
모든 서류들은 각각 개별 항목으로 구분한다. 예를들어 "보안기능확인서/cc인증서" 와 같이 하나로 합치지 않고, "보안인증확인서", "cc인증서" 와 같이 별도 문서로 구분한다.
 
**협력업체 수령서류**: 기본 포함. RFP 본문에 협력업체·하도급·공동수급·공동도급·장비공급사·시공협력사 등 외부 참여자 흔적이 0건일 때만 비활성화.
 
## 4.6.12 누락 카테고리 대조 (필수)
 
```
[Step 1] RFP 본문 키워드 grep:
  - 협력관계: 협력업체|하도급|재하도급|공동수급|공동도급|컨소시엄|협력사
  - 외부 인력: 협력업체 인력|파견|용역위탁|외주
  - 장비/시공: 장비공급|시공협력|납품업체|구축협력
  - 보안: 보안서약|보안위약|NDA|비밀유지|CC인증|보안기능확인서
  - 안전: 산업안전|중대재해|안전보건
 
[Step 2] 매칭 키워드별 활성화돼야 할 카테고리 매트릭스를 현재 체크리스트와 대조.
 
[Step 3] 누락 카테고리 발견 시:
  (a) 해당 카테고리 체크리스트 추가
  (b) ④ 독소·전략 산출물에 "양면 조항" 박스 추가 — 부정 조항(예: 하도급 불허)과
      인정 조항(예: 발주처 승인 시 인정)을 함께 표시 (별도 산출물에 위임)
  (c) 추가 사유에 RFP 원문 위치(@offset)와 인용 첨부
```
 
**금지**: RFP에 "X 불허" 부정 조항이 등장했다는 이유로 X 관련 카테고리 전체 삭제 금지. 부정 조항은 양면 조항의 한쪽 면으로 간주하고, 반대편(승인 시 인정·예외 허용)을 본문에서 재검색.
 
## 4.6.13 체크리스트 작성 절차 (STRICT, 위반 시 출력 금지)
 
체크리스트는 아래 단계를 **순서대로 분리 실행**하라. 머릿속에서 합치지 말 것.
 
### Step 1 — 표준 베이스라인 선언 (RFP 열기 전)
RFP 내용을 보기 전, 아래 공공 입찰 표준 베이스라인을 먼저 나열한다.
각 단계별 최소 항목 수: 입찰(20+) / 협상(5+) / 계약(10+) / 이행(10+) = 총 45개 이상.
 
- **법인 일반 서류**: 사업자등록증 사본 / 법인등기부등본 / 법인인감증명서 /
  사용인감계 / 위임장 / 국세 납세증명서 / 지방세 납세증명서
- **자격·면허**: 기간통신사업자 등록증 / 정보통신공사업 면허 / 전기공사업 면허 /
  부가통신사업자 신고증 (사업별 해당분만 활성, 나머지는 "해당없음" 상태)
- **재무·신용**: 신용평가등급 확인서 / 재무제표 / 경영상태확인서
- **서약·확약**: 청렴이행서약서 / 공정거래 자율준수 서약서 /
  하도급대금 직불 확약서 / 입찰참가자격 서약서
- **입찰 행정**: 전자입찰서(제안서) / 전자입찰서(가격) / 입찰보증금 지급각서 /
  공동수급협정서 (해당시)
- **제안 문서**: 기술 제안서 / 제안 요약서 / 발표 자료 / 평가조견표
- **인력 증빙**: PM 재직증명서 / PM 경력증명서 / PM 4대보험 가입확인서 /
  핵심인력별 동일 3종 (인력 수 × 3건 개별 항목으로 생성)
- **장비·기술 증빙**: CC인증서 / 보안기능확인서 / KCMVP 인증서 /
  TTA 시험성적서 / 제조사 공급확약서 (장비별 개별)
- **보안 행정**: 보안서약서(열람용) / 보안서약서(이행용, 인원별) /
  신원조사 동의서 / 보안교육 이수증
- **이행 단계**: 사업착수보고서 / 사업수행계획서 / 정보보안 계획서 /
  품질보증계획서 / 위험관리계획서 / SLA 월간 보고서 / 장애 보고서 /
  검사·검수 요청서 / 산출물 인수인계서 / 하자보수 계획서
 
### Step 2 — RFP 도출 항목 매핑
Step 1 베이스라인 각 항목 옆에 **RFP 원문 출처(쪽수·조항)를 주석으로 표시**.
RFP에서 추가 요구된 항목은 베이스라인 하단에 별도 추가.
 
### Step 3 — 원자성(Atomicity) 검증 및 문서 그룹화 금지
 
배경: 한 체크리스트 항목에 여러 서류를 묶으면 사용자가 개별 진행 상황을 추적할 수 없고, localStorage 체크 상태도 부정확해진다. 특히 "제안서(정성적 1식 + 정량적 1식 + 발표자료 1식 + 기타서류 1식)" 같은 4종 묶음은 4개의 독립된 산출물이므로 각각 별도 항목으로 분해해야 한다.
 
- 분리 트리거 문자: `/`  `·`  `,`  `및`  `또는`  `등`  `+`  `&`
- 예시 위반 → 정상:
  - ❌ "CC인증/보안기능확인서" → ✅ "CC인증서", "보안기능확인서"
  - ❌ "재직·경력·4대보험 증빙" → ✅ "재직증명서", "경력증명서", "4대보험 가입확인서"
  - ❌ "제안서 및 가격입찰서" → ✅ "전자입찰서(제안서)", "전자입찰서(가격)"
- 예외(분리 금지): 고유명사 안의 `/`·`·` (예: "OO/XX 시스템"이 RFP에 그대로 명시된 경우)
 
---
 
# 5) 근거 기반 분석 원칙
 
- **근거 우선**: 중요한 추출 값은 원천/위치/원문 인용/confidence/review status 포함
- **사실/분석/확인 필요 분리**: 원문 사실과 해석 혼동 금지
- **법률 단정 금지**: "위법" 단정 대신 "독소 조항 의심/경쟁 제한 가능성/질의 권장/법무 검토 필요"
 
---
 
# 6) 분석 절차
 
1. **분석 파라미터 적용** (§ 2.2): 메인 문서의 고정 값을 사용한다.
2. **표준 베이스라인 선언** (§ 4.6.13 Step 1): RFP 열기 전 45+ 항목 깔기
3. **RFP 도출 항목 매핑** (§ 4.6.13 Step 2): 베이스라인 위에 RFP 출처 주석
4. **per-member 분해 적용** (§ 4.6.6): 고정된 Q4 값 기반, 디폴트 ON
5. **원자성 검증** (§ 4.6.13 Step 3): 분리 트리거 0건 확인
6. **누락 카테고리 대조** (§ 4.6.12): 누락 카테고리 재추가
7. **산출물 HTML 출력**: `output/rfp-checklist-{공고번호 또는 사업명-슬러그}.html`
 
---
 
# 8) [유사표현그룹] — 표현이 달라도 같은 서류로 통합
# 형식: 대표서류명 | 유사표현1, 유사표현2, ...
 
[유사표현그룹]
4대보험 완납증명서 | 4대 보험 완납 증명서, 4대보험완납증명서, 사대보험완납증명서, 사대 보험 완납 증명서, 사대보험 완납증명서
국세 완납증명서 | 국세 완납증명서, 국세 납세증명서, 국세납세증명서, 국세완납증명서
사업실적증명서 | 실적, 수행실적, 수행이력, 유사실적, 프로젝트 실적, 유사 수행이력, 이행실적
사용인감증명서 | 사용인감계, 사용인감증명서, 사용인감
신용평가등급확인서 | 신용도, 신용평가, 신용등급, 신용평가등급
재무제표 | 회계감사보고서, 감사보고서, 재무현황, 재정상태
정보통신공사사업자 등록증 | 정보통신공사, 정보 통신 공사, 정보통신공사업자
지방세 완납증명서 | 지방세 완납증명서, 지방세 납세증명서, 지방세납세증명서, 지방세완납증명서
회사소개서 | 기업소개서, 사업자현황, 회사현황
인감증명서 | 인감증명, 인감, 인감증명서
 
---
 
# 9) [발급위치] — 서류명별 발급처/방법
# 형식: 서류명 | 발급처 및 방법
 
[발급위치]
4대보험 완납증명서 | 사내 담당 부서 또는 발급 경로 확인 필요
국세납세증명서 | 사내 담당 부서 또는 발급 경로 확인 필요
기간통신사업자 등록증 | 사내 담당 부서 또는 발급 경로 확인 필요
납세증명서 | 사내 담당 부서 또는 발급 경로 확인 필요
법인등기부등본 | 대법원 인터넷등기소 (www.iros.go.kr) 통해 직접 발급
법인인감증명서 | 사내 담당 부서 또는 발급 경로 확인 필요
사업실적증명서 | [정부기관] 나라장터 발급, [민간기관] 고객사 실물날인(AM)
사업자등록증 사본 | 사내 담당 부서 또는 발급 경로 확인 필요
사용인감증명서 | 사내 담당 부서 또는 발급 경로 확인 필요
신용평가등급확인서 | 사내 담당 부서 또는 발급 경로 확인 필요
입찰참가자격 확인서 | 나라장터 (www.g2b.go.kr) → 업체정보 → 자격확인서 출력
재무제표 | 사내 담당 부서 또는 발급 경로 확인 필요
정보통신공사사업자 등록증 | 사내 담당 부서 또는 발급 경로 확인 필요
지방세납세증명서 | 사내 담당 부서 또는 발급 경로 확인 필요
회사소개서 | 사내 담당 부서 또는 발급 경로 확인 필요
기술지원확약서 | 협력업체 수령
보증서 | 협력업체 수령
CC인증서 | 협력업체 수령
보안기능확인서 | 협력업체 수령

