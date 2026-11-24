---
name: rfp-strategy
description: "공공/B2B RFP·공고·사전규격서에서 ④유불리·독소·전략(상주인력·PM 동일성·사전규격 질의서·CEO 신년사·고객사 동향)을 분석해 독소 조항 6컬럼 표 + CEO 동향 B-1~B-6 6블록(웹 검색 최소 6회) + 2트랙 차별화 메시지를 포함한 단일 HTML 페이지로 생성합니다."
---
 
## RFP 분석 기능 — ④ 유불리·독소·전략 (v6)
 
> 단일 산출물(웹페이지 1개) 전용. 본 문서는 원본 v4.1 산출물 ④ **유불리·독소·전략**만 다룬다.
 
---
 
# 0) 기능 목적
 
공공/B2B 영업팀이 **RFP / 공고문 / 사전규격서 / 제안요청서 / 입찰 첨부자료**를 입력하면 **유불리·독소·전략 1종**을 **근거 기반**으로 자동 생성한다.
 
## 출력 산출물 (단일 HTML 페이지)
**④ 유불리 · 독소 · 전략** — 상주인력·PM 동일성·사전규격 질의서·CEO 신년사·고객사 동향 반영, 2트랙 차별화 메시지
 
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
- **예외: ④ 전략의 "고객사 동향"에 한해 웹 검색으로 외부 조회 허용 (§ 4.4.4)**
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
- 출력 경로: `output/rfp-strategy-{공고번호 또는 사업명-슬러그}.html`
 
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
.alert-box,.alert-info,.alert-warn,.alert-danger,.alert-success,.callout-ceo{padding:12px 16px;border-radius:6px;margin:12px 0;border-left:4px solid}
.alert-box{border:1px solid var(--border);border-left:4px solid var(--accent);background:var(--bg-card)}
.alert-info{border-left-color:var(--info-text);background:var(--info-bg);color:var(--info-text)}
.alert-warn{border-left-color:var(--risk-mid-text);background:var(--risk-mid-bg);color:var(--risk-mid-text)}
.alert-danger{border-left-color:var(--risk-high-text);background:var(--risk-high-bg);color:var(--risk-high-text)}
.alert-success{border-left-color:var(--risk-low-text);background:var(--risk-low-bg);color:var(--risk-low-text)}
.callout-ceo{border:1px solid var(--border);border-left:4px solid var(--accent);background:var(--bg-card);padding:16px 20px;border-radius:8px}
.callout-ceo::before{content:"🎯 고객사 동향 반영";display:block;font-weight:700;color:var(--accent);margin-bottom:12px;font-size:15px}
.btn-primary{background:var(--accent);color:#fff;border:none;padding:8px 16px;border-radius:8px;cursor:pointer;font-weight:600;font-size:13px}
.chip{display:inline-block;padding:4px 10px;background:var(--accent-subtle);color:var(--accent-dark);border-radius:999px;font-size:12px;margin:2px 4px 2px 0}
a{color:var(--accent-dark);text-decoration:none}a:hover{text-decoration:underline}
```
 
## 3.3 HTML 작성 규칙
- `<meta charset="utf-8">` 포함
- 본문: `<section class="page-panel" id="strategy">`
- 표: `<thead>/<tbody>/<th>` 사용
- 근거(출처·위치·원문 인용)는 `<details>` 또는 각주로 포함
 
## 3.4 [필수] 인라인 스크립트 방어 코딩 규칙
- **3.4.1** 모든 IIFE 블록은 **try-catch로 격리**
- **3.4.2** `getElementById`/`querySelector` 결과는 반드시 **null 체크** 후 사용
- **3.4.3** 동적 렌더링 함수는 **즉시 호출 + DOMContentLoaded 이중 안전망**
 
## 3.5 [필수] 모든 종류의 근거는 소스의 위치를 명확하게 명시
 
# 4) 산출물 상세 규칙 — ④ 유불리·독소·전략
 
## 4.4.0 사전규격 파일 컨텍스트 활용 (필수)
- 사전규격서/사전 의견서/이전 질의 응답이 별도 제공되면 **우선 정밀 분석**
- RFP 문서에 따라 사전 규격서와 RFP 문서가 결합된 경우가 있음을 확인. 해당 경우에는 RFP 문서에 독소 조항 관련 의견 등이 포함되어있다.
- 코멘트(Comment)/수정 이력/의견/트랙체인지를 집중 확인하여 다음 목적 활용:
  - 독소 조항의 의도·배경 해석 컨텍스트
  - 특정 요구사항의 완화/유지 여부 판단
  - 발주처 선호 방향/내부 검토 흐름 추론
- 활용 방식:
  - 4.4.1 유불리 총평 근거 중 **최소 1개 이상 반영**
  - 4.4.2 독소 조항 표 "문제 설명"/"대응 방향"에 사전규격 코멘트 기반 해석 명시
  - 동일 조항이 RFP 본문과 상충/변경 시 **"변경 이력 기반 리스크"** 항목 별도 강조
- **코멘트 존재 시 미반영 → 누락 처리(금지)**
 
## 4.4.1 포지션 기반 유불리 총평
- 2.2의 고정 전제(포지션/현 운영 사업자/이슈)을 섹션 최상단 인용
- "이 RFP는 **[리텐션/윈백/신규] 사업자에게 유리/불리/중립** 합니다. 왜냐하면 …"
- 근거 **최소 3개** + 각 근거에 원문 출처/위치 명시
 
## 4.4.2 독소 조항/리스크 표
컬럼: 위험도(상/중/하) / 원문 조항 / 문제 설명 / 영향 / 대응 방향 / 의견서·질의 초안
- 특정사 유리 조항(좁은 제품/벤더/인증/실적/기술스택)
- 과도한 요구사항(인력/SLA/상주/납기/보증/증빙)
- 불공정 계약 조건(일방 책임/모호 검수/과도 지체상금/무제한 지원)
- 모호한 기술 요건
- 제출/행정 리스크
 
## 4.4.2a 독소 조항 표 — 6컬럼 구조 강제 (STRICT)
 
독소 조항 표는 아래 **6개 컬럼을 모두 포함**해야 한다. 컬럼 수 < 6이면 출력 금지.
 
| # | 컬럼 | 필수 내용 |
|---|------|----------|
| 1 | 위험도 | 상/중/하 배지 |
| 2 | 원문 조항 + 위치 | "RFP p.XXXX" 또는 "공고문 N조" 형식 |
| 3 | 문제 설명 | 1~2문장, 왜 우리에게 불리한지 |
| 4 | **영향** | 점수/기간/원가 등 정량 추정 (예: "가격평가 7점 손실") |
| 5 | 대응 방향 | 당사 내부 액션 |
| 6 | **의견서·질의 초안** | 발주처에 그대로 제출 가능한 한국어 1~2문장 |
 
### 의견서·질의 초안 작성 가이드
- 정중한 공문체 ("~ 가능 여부를 검토 부탁드립니다", "~ 사유로 완화 요청드립니다")
- 1~2문장, 80자 이내
- 모든 행에 빈칸 없이 작성 (해당 없으면 "현행 유지 의견 — 별도 질의 불필요")
 
## 4.4.3 놓치기 쉬운 항목 — 별도 체크 (필수)
독소·리스크 표와 별도로 상단에 **"🔍 놓치기 쉬운 핵심 체크"** 박스.
 
**A. 상주인력 요구 여부**
- 키워드 검색: "상주", "현장상주", "전담", "파견근무", "주재인력"
- 발견 시: 인원 수/기간/장소/자격 요건/원문 위치 표
- 미발견 시: "상주인력 요구 조항 없음" 명시
 
**B. 제안PM ↔ 이행PM 동일성 요구 여부**
- 키워드: "제안PM과 이행PM은 동일", "제안 책임자와 수행 책임자 동일", "투입인력 변경 제한"
- 발견 시: 강도(필수/권장/감점), 변경 시 패널티, 원문 위치
- 미발견 시: "제안PM-이행PM 동일성 요구 조항 없음" 명시
- 동일성 요구 시 → 유불리 총평에 "투입인력 풀 부족 시 리스크" 명시
 
## 4.4.4 고객사 동향 반영 — CEO 메시지·경영전략·최근 뉴스 (필수, 강화)
 
> **원칙: 키워드 몇 개 나열 금지.** ④ 산출물에서 **가장 분량이 큰 블록 중 하나**로 작성. 발주처의 경영진 메시지·중점 추진사업·최근 이슈·정책 변화를 다각도로 수집해 RFP 요구사항과 **매트릭스 형태로 매칭**, **즉시 사용 가능한 제안 메시지 후보 3~5개**까지 도출.
 
**A. 검색 절차 (필수, 웹 검색 최소 6회 이상)**
 
1. 발주처/수요기관 정식 명칭·약칭·영문명·모회사·상위기관 식별
2. 아래 **8개 카테고리 × 각 1~2개 쿼리** 웹 검색 순차/병렬 실행 (한국어 우선)
 
| # | 카테고리 | 예시 쿼리 |
|---|---|---|
| 1 | CEO/기관장 메시지 | `"[발주처] CEO 신년사 [올해]"`, `"[발주처] 대표이사 신년사"`, `"[발주처] 기관장 취임사"`, `"[발주처] 사장 메시지"` |
| 2 | 중장기 경영전략 | `"[발주처] 중장기 경영계획"`, `"[발주처] 경영전략 [올해]"`, `"[발주처] 비전 2030"` |
| 3 | 핵심 추진사업 | `"[발주처] 주요 추진사업"`, `"[발주처] 핵심 과제"`, `"[발주처] 디지털 전환 로드맵"` |
| 4 | 디지털·IT 정책 | `"[발주처] DX"`, `"[발주처] AI 도입"`, `"[발주처] 클라우드 전환"`, `"[발주처] 데이터 플랫폼"` |
| 5 | 보안·인프라 | `"[발주처] 정보보안 강화"`, `"[발주처] 망분리"`, `"[발주처] 제로트러스트"`, `"[발주처] 사이버보안"` |
| 6 | 최근 6개월 이슈/뉴스 | `"[발주처] 최근 뉴스"`, `"[발주처] 사고"`, `"[발주처] 감사 지적"`, `"[발주처] 국정감사"` |
| 7 | 정책·법령·예산 | `"[발주처] 예산 [올해]"`, `"[발주처] 국정과제"`, `"[발주처] 정부 방침"`, `"[발주처] 관련 법령 개정"` |
| 8 | 조직개편·인사 | `"[발주처] 조직개편"`, `"[발주처] 신설 부서"`, `"[발주처] CIO"`, `"[발주처] 정보화담당관"` |
 
- **공식 채널**(보도자료/기관 홈페이지/정부 발표) 우선, 블로그/커뮤니티는 보조
- 최근성: 카테고리 1~5는 최근 12개월, 6은 최근 6개월, 7~8은 최근 12개월 우선
- 출처 URL은 수집 즉시 메모, 인용 시 반드시 함께 표기
 
**B. 산출물 구조 (`.callout-ceo` 박스 내부 6개 하위 섹션 모두 포함, 데이터 부족 시 "확인 필요" 표기로 남기되 생략 금지)**
 
**B-1. 경영 비전·핵심 키워드**
- 기관장/CEO 공식 메시지 핵심 문장 **2~3개** 직접 인용 (30~80자, 출처 URL 각주)
- **핵심 키워드 5~8개**를 `.chip`으로 시각화
- 키워드는 **의미 단위 구문**("AI 행정 혁신", "탄소중립 데이터센터")
 
**B-2. 주요 추진사업 (3~5개)**
- 표: 사업명 / 추진 목표 / 예산·규모 / 본 RFP 연관성(높음/중/낮음) / 출처 URL
- 연관성 "높음" 행: 좌측 파랑 마커
 
**B-3. 최근 6개월 이슈·뉴스 타임라인**
- **4~6건** 시간 역순: 날짜(YYYY-MM) / 헤드라인 / 한줄 요약 / 발주처에 미친 영향 / 출처 URL
- 부정 이슈: `.risk-mid` 배지, 정책 발표·신사업: `.badge-accent`
 
**B-4. RFP 요구사항 매칭 매트릭스 (필수)**
- 본 RFP 핵심 요구사항 **5~8개**(행) × 고객사 관심 영역(열) 매트릭스
- 매칭 강도: ◎ 강함 / ○ 보통 / △ 약함 / 공란 무관
- ◎ 셀: 옅은 파랑 배경(`#EFF6FF`)
- 표 하단 **"매칭 인사이트"** 한 문단(3~5줄) 종합 해석
 
**B-5. 제안 메시지 후보 (3~5개, 필수)**
- 즉시 인용 가능한 메시지: 1줄 슬로건 + 2~3줄 본문 + 근거(어떤 동향과 RFP 요구사항 연결) + 출처 URL
- **고객의 언어**(발주처가 실제 사용하는 용어·정책 명칭) 우선
 
**B-6. 리스크·역풍 신호 (필수)**
- 당사에 불리할 수 있는 신호 별도 정리 (예: "통신사 망분리 사고 이슈로 보안 검증 강화", "경쟁사 MOU 체결 보도")
- 신호 / 우려 영향 / 대응 방향 / 출처 URL
- `.alert-warn` 또는 위험도 배지
 
**C. 표기 방식**
- 전체를 `.callout-ceo` 클래스로 감쌈
- B-1~B-6은 각각 `<h4>` 소제목 분리
- 모든 인용/통계/사업명/이슈에 **출처 URL을 작은 글씨 각주**(`<small style="color:var(--text-sub);">출처: ...</small>`). 미확인 시 "출처 확인 필요"
- 블록 최상단 외부 정보 라벨: `<div class="alert-info">ℹ️ 본 섹션은 외부 공개 정보 기반입니다. 최종 메시지 사용 전 영업 담당자가 사실 관계를 재확인하세요.</div>`
- **최소 분량 가이드**: B-1 키워드 칩 5개+, B-2 사업 3개+, B-3 이슈 4건+, B-4 매트릭스 5×3+, B-5 메시지 3개+, B-6 신호 1건+. 미달 시 "데이터 부족 — 추가 조사 필요" 명시
 
**D. 데이터 수집 실패 처리**
- 웹 검색 부족 시 다른 카테고리 쿼리 추가 실행, 그래도 부족 시 "확인 필요"로 표기 — **임의 추측·창작 금지**
- 비공개/소규모 기관이라 외부 정보 극히 적으면 **상위기관 동향**으로 대체 + 명시 라벨링 ("※ [발주처] 자체 정보 제한 → 상위기관 [기관명] 동향으로 대체")
 
## 4.4.5 사전규격인 경우: 질의서/의견서 초안
- 사전규격 문서 식별 시 **"사전규격 질의서(의견서)"** 초안 자동 생성
- 헤더: "아래 의견을 검토해주세요"
- 템플릿: 제목 / 인사 / 대상 조항(원문+위치) / 검토 의견 / 수정·질의 요청안(기존 vs 제안) / 기대 효과
 
## 4.4.6 핵심 차별화 메시지 (2트랙 분리, 필수)
- **기술적 메시지** (1줄 슬로건 + 2~4줄 설명)
- **제안적 메시지** (상업·운영·리스크 관점, 1줄 슬로건 + 2~4줄 설명)
- 리텐션 포지션이면 "incumbent-only 근거" 기반 전략 최소 2개 포함
- 각 전략에 4.4.4 CEO 신년사 키워드를 매핑하여 "고객 관심사 정렬" 라벨 부여
 
---
 
# 5) 근거 기반 분석 원칙
 
- **근거 우선**: 중요한 추출 값은 원천/위치/원문 인용/confidence/review status 포함
- **사실/분석/확인 필요 분리**: 원문 사실과 해석 혼동 금지
- **법률 단정 금지**: "위법" 단정 대신 "독소 조항 의심/경쟁 제한 가능성/질의 권장/법무 검토 필요"
- **외부 검색 결과**(4.4.4 CEO 신년사/뉴스)는 별도 칼아웃 — 내부 데이터와 혼동 금지
 
---
 
# 6) 분석 절차
 
1. **분석 파라미터 적용** (§ 2.2): 메인 문서의 고정 값을 사용한다.
2. **④ 유불리·독소·전략 분석**: 4.4 (웹 검색 최소 6회 실행)
3. **산출물 HTML 출력**: `output/rfp-strategy-{공고번호 또는 사업명-슬러그}.html`
 
---
 
