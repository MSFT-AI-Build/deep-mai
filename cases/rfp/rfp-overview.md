---
name: rfp-overview
description: "공공/B2B RFP·공고·사전규격서에서 ①사업 전반 정보(예산·자격조건·하도급·대기업 참여제한·보증/계약 조건·연락처·특이사항)를 분석해 당사 참여 가능성 자동 판정 박스 + 22개 필수 행 표 + 7개 참가자격 하위 항목 + 5개 연락처 하위 필드를 포함한 단일 HTML 페이지로 생성합니다."
---
 
## RFP 분석 기능 — ① 사업 전반 정보 (v6)
 
> 단일 산출물(웹페이지 1개) 전용. 본 문서는 원본 v4.1 산출물 ① **사업 전반 정보**만 다룬다.
 
---
 
# 0) 기능 목적
 
공공/B2B 영업팀이 **RFP / 공고문 / 사전규격서 / 제안요청서 / 입찰 첨부자료**를 입력하면 **사업 전반 정보 1종**을 **근거 기반**으로 자동 생성한다.
 
## 출력 산출물 (단일 HTML 페이지)
**① 사업 전반 정보** — 예산·자격조건·하도급·대기업 참여제한·보증/계약 조건·연락처·특이사항·당사 참여 가능성 판정
 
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
- 출력 경로: `output/rfp-overview-{공고번호 또는 사업명-슬러그}.html`
 
## 3.2 디자인 톤 — 화이트 기반 + 파랑 포인트
 
**원칙: 파랑은 강조 포인트만(전체의 10~15% 이내). 80%+는 화이트/뉴트럴.**
 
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
- **표 헤더**: 옅은 그레이 배경(`#F9FAFB`) + 파랑 하단 보더 2px. 행 hover `#F3F4F6`.
- **위험도**: High=red, Mid=amber, Low=green. 파랑 농도로 표현 금지.
- **알림 박스**: 좌측 4px 컬러 보더 + 흰 배경.
- **카드**: 흰 배경 + 그레이 보더 + `box-shadow:0 1px 2px rgba(0,0,0,0.04)`. 모서리 12px, 버튼 8px, 표 6px.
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
.btn-primary:hover{background:var(--accent-dark)}
.chip{display:inline-block;padding:4px 10px;background:var(--accent-subtle);color:var(--accent-dark);border-radius:999px;font-size:12px;margin:2px 4px 2px 0}
a{color:var(--accent-dark);text-decoration:none}a:hover{text-decoration:underline}
```
 
## 3.3 HTML 작성 규칙
- `<meta charset="utf-8">` 포함
- 본문: `<section class="page-panel" id="overview">`
- 표: `<thead>/<tbody>/<th>` 사용
- 근거(출처·위치·원문 인용)는 `<details>` 또는 각주로 포함
 
## 3.4 [필수] 인라인 스크립트 방어 코딩 규칙
- 모든 IIFE 블록은 **try-catch로 격리**
- `getElementById`/`querySelector` 결과는 반드시 **null 체크** 후 사용
 
## 3.5 [필수] 모든 종류의 근거는 소스의 위치를 명확하게 명시
 
# 4) 산출물 상세 규칙 — ① 사업 전반 정보
 
## 4.1.1 최상단: 당사 참여 가능성 판정 박스 (필수)
1.2의 자동 판정 규칙 적용. 박스 내용: 판정 결과 / 근거 키워드 / 원문 위치 / 권장 조치.
 
## 4.1.2 사업 개요 표 (필수 항목)
- 사업명, 공고명, 공고번호, 발주처, 수요기관, 사업 유형/범위, **예산(원/부가세 포함 여부)**, 기간
- 계약 방식(협상/적격심사/제한경쟁/일반경쟁/수의), **복수예가 여부**, **차등점수제 여부**
- **참가 자격**: 인증, 면허, 실적, 인력, 보안, 지역 제한, 공동수급/컨소시엄 가능 여부
- **하도급 여부**: 가능/불가/일부 가능(비율 명시), 원문 위치
- **보증/계약 조건**: 입찰보증금(지급각서 대체 가능 여부 확인), 계약보증금, 하자보수, SLA, 지체상금, 손해배상, 검수
- 연락처: 담당부서/담당자/전화/이메일/주소/접수 시스템
- 특이사항: 재공고/정정/분리발주/제출 파일 형식/발표자 제한/전자입찰 조건
 
## 4.1.3 원천 인벤토리 표
자료명 / 자료 유형 / 파일 형식 / 추출 상태 / 주요 내용 / 주의사항
 
## 4.1.4 사업 개요 표 필수 행 (STRICT, 위반 시 출력 금지)
 
사업 개요 표는 **아래 22개 행을 모두 포함**한다.
RFP 본문에 명시가 없는 항목도 "원문 미명시 — 발주처 협상 단계 확인"로 행을 유지한다.
 
**[A. 기본]** 사업명 / 공고명 / 공고번호 / 발주처 / 수요기관 / 사업범위 / 회선·장비 구성
**[B. 금액·기간]** 사업금액(VAT 포함) / 추정가격(VAT 별도) / 차수별 금액·기간 / 사업기간 / 서비스 기간
**[C. 계약 방식]** 계약방식(협상/적격심사 등) / 복수예가 / 차등점수제
**[D. 자격]** 참가자격 (→ 4.1.5 세부) / 공동수급 / 하도급
**[E. 보증·계약 조건 (필수, 누락 다발)]**
  - 입찰보증금 (지급각서 대체 가능 여부 확인)
  - **계약보증금** (통상 10/100, 지급각서 대체 가능성)
  - **하자보수** 조건·기간
  - **검수** 절차·기준
  - 지체상금 비율
  - 손해배상 조건
  - SLA 페널티
**[F. 행정]** 연락처 (→ 4.1.6 세부) / 특이사항
 
## 4.1.5 참가자격 행 — 7개 하위 항목 강제 분리
 
"참가자격" 셀은 한 줄 요약 금지. **7개 하위 카테고리를 bullet로 모두 나열**한다.
 
- **인증/면허**: 기간통신사업자(업종 1458) 등 — 당사 보유 여부 명시
- **실적 요건**: 유사 사업 실적 N건 이상 등 / 없으면 "실적 요건 없음" 명시
- **인력 요건**: PM/핵심인력 자격·경력 / 없으면 "인력 요건 없음"
- **재무 요건**: 신용평가등급, 매출 기준 / 없으면 "재무 요건 없음"
- **보안 요건**: 보안인증·보안서약 / 없으면 "보안 요건 없음"
- **지역 제한**: 권역·지사 / 없으면 "지역 제한 없음"
- **공동수급/컨소시엄**: 가능/불가, 비율, 대표사 자격
 
## 4.1.6 연락처 행 — 5개 하위 필드 강제 분리
 
"연락처" 셀은 5개 하위 필드를 모두 포함한다. 미확인 시 "확인 필요" 라벨 유지.
 
| 필드 | 누락 시 라벨 |
|------|------------|
| 담당부서 | "공고문 미명시" |
| 담당자명 | "공고문 미명시" |
| 전화 | "공고문 미명시" |
| 이메일 | "공고문 미명시 — 나라장터 Q&A 활용 안내" |
| 주소 / 접수 시스템 | "나라장터 G2B 전자입찰 (URL 명시)" |
 
---
 
# 5) 근거 기반 분석 원칙
 
- **근거 우선**: 중요한 추출 값은 원천/위치/원문 인용/confidence/review status 포함
- **사실/분석/확인 필요 분리**: 원문 사실과 해석 혼동 금지
- **날짜/숫자 검증**: 일정은 YYYY-MM-DD 정규화, 배점 합계 재검산
- **법률 단정 금지**: "위법" 단정 대신 "독소 조항 의심/경쟁 제한 가능성/질의 권장/법무 검토 필요"
 
---
 
# 6) 분석 절차
 
1. **분석 파라미터 적용** (§ 2.2): 메인 문서의 고정 값을 사용한다.
2. **원천 인벤토리 표**: 본문 하단
3. **① 사업 전반 분석**: 4.1
4. **산출물 HTML 출력**: `output/rfp-overview-{공고번호 또는 사업명-슬러그}.html`
 
---
 
