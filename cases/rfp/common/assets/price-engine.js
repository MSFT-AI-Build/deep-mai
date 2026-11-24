/* =============================================================================
* common/assets/price-engine.js  (Category B — 순수 계산 엔진 #1)
* RFP ③ 평가·배점 — 기재부 회계예규 제7조 가격평가 산식
* -----------------------------------------------------------------------------
* 이 파일은 rfp-evaluation 스킬이 § 4.3.5 에서 인라인으로 주입하던 IIFE를
* "한 곳에서 관리"하기 위한 결정적(Deterministic) 공유 자산이다.
* 매 실행마다 LLM이 산식을 재생성하지 않도록, 산식 본체는 여기에 고정한다.
*
* [사용법]  rfp-evaluation HTML 산출물 본문에 아래 마크업을 깐 뒤,
*           이 파일 내용을 <script> 안에 "그대로" 붙여넣는다.
*           (별도 빌드/설치 없음 — vanilla JS, 의존성 0)
*
*   <div id="sim-constants"
*        data-est-price="1000000000"   ← 추정가격(원), RFP 실제값으로 교체
*        data-price-weight="20"        ← 가격평가 배점한도(점)
*        data-threshold-upper="0.80"   ← 상한(80%) — RFP 명시 시 그 값
*        data-threshold-lower="0.70">  ← 하한(70%)
*   </div>
*   <input id="sim-ratio-slider" type="range" min="50" max="110" step="0.1" value="88.0">
*   <input id="sim-ratio-num"    type="number" min="50" max="110" step="0.1" value="88.0">
*   <b id="sim-est-display"></b> <b id="sim-weight-display"></b>
*   <b id="r-ratio"></b> <b id="r-bid"></b> <span id="r-branch"></span>
*   <b id="r-score"></b> <span id="r-limit"></span> <span id="r-penalty"></span>
*
* [Gate 정합 — rfp-evaluation § 3.6]
*   - Gate-1: data-est-price / data-price-weight / data-threshold-upper / -lower 4종 노출
*   - Gate-3: 본 파일은 IIFE 정확히 1개 (가격 시뮬)
*
* [표기 규칙 — 절대 준수]
*   - "똥통" 단어 사용 절대 금지 → "저가입찰 패널티 구간" / "점수 급락 구간" 사용
*   - 적용 산식 라벨(2순위, 표준) 문구 — 축약 금지, 아래 문자열 그대로:
*       "기획재정부 회계예규 「협상에 의한 계약체결기준」 제7조 ('12.1.1 개정) — RFP 미명시로 표준 산식 적용"
*     RFP에 가격평가 산식이 명시된 경우에는 RFP 원문 산식/위치를 1순위로 라벨링.
*
* [산식 — 기재부 회계예규 제7조]
*   가) 입찰가 ≥ 추정가 × 80% :  평점 = 배점한도 × (최저입찰가 / 해당입찰가)
*   나) 입찰가 < 추정가 × 80% :  평점 = 배점한도 × [ (최저입찰가 / 80%가격)
*                                  − 2 × ((80%가격 − 해당입찰가)/(80%가격 − 70%가격)) ]
*   - 최저입찰가 미상 → "내 투찰가 = 최저가" 보수 가정 (당사 최저가 시 만점)
*   - 평점 < 0 → 0점, 배점한도 초과 → 배점한도로 캡
* ========================================================================== */
 
/* ---------------------------------------------------------------------------
* [표준 산식 라벨] — 2순위(표준) 적용 시 HTML에 그대로 노출 (축약 금지)
* RFP 명시 시에는 이 상수 대신 "RFP 본문 OO쪽 OO조" 라벨을 사용.
* ------------------------------------------------------------------------- */
const PRICE_FORMULA_LABEL_STANDARD =
  "기획재정부 회계예규 「협상에 의한 계약체결기준」 제7조 ('12.1.1 개정) — RFP 미명시로 표준 산식 적용";
 
/* ---------------------------------------------------------------------------
* [구간표 헬퍼] buildPriceTable(est,limit,thrU,thrL)
* 권장 구간(상한선 ±1% 경계 포함)에 대해 가격평가점수를 일괄 계산해 배열 반환.
* 반환: [{ratio, bid, score, penalty}, ...]  (투찰률 내림차순)
* ------------------------------------------------------------------------- */
function buildPriceTable(est, limit, thrU, thrL) {
  const u = Math.round(thrU * 100), l = Math.round(thrL * 100);
  const ratios = [...new Set([100, 95, 90, 85, u + 1, u, u - 1, u - 2, u - 5, l + 2, l, l - 2])]
    .filter(r => r > 0).sort((a, b) => b - a);
  const pU = est * thrU, pL = est * thrL;
  return ratios.map(r => {
    const bid = est * r / 100, lowest = bid;
    let score = bid >= pU
      ? limit * (lowest / bid)
      : limit * ((lowest / pU) - 2 * ((pU - bid) / (pU - pL)));
    score = Math.max(0, Math.min(limit, score));
    return { ratio: r, bid, score, penalty: bid < pU };
  });
}
 
/* ---------------------------------------------------------------------------
* [인터랙티브 가격 시뮬레이션] — IIFE 1개 (Gate-3)
* 사용자 입력은 "예가 대비 투찰률(%)" 단 하나. 환산 투찰가(원)는 출력 전용.
* § 3.4 방어 코딩: try-catch 격리 + 모든 DOM 조회 null 체크.
* ------------------------------------------------------------------------- */
(function () {
  try {
    const constEl = document.getElementById("sim-constants");
    if (!constEl) return;
    const C = constEl.dataset;
    const est = +C.estPrice, limit = +C.priceWeight, thrU = +C.thresholdUpper, thrL = +C.thresholdLower;
 
    const estDisp = document.getElementById("sim-est-display");
    const wtDisp = document.getElementById("sim-weight-display");
    const rLimit = document.getElementById("r-limit");
    if (estDisp) estDisp.textContent = est.toLocaleString("ko-KR");
    if (wtDisp) wtDisp.textContent = limit;
    if (rLimit) rLimit.textContent = limit;
 
    const slider = document.getElementById("sim-ratio-slider");
    const num = document.getElementById("sim-ratio-num");
    if (!slider || !num) return;
 
    function calc(p) {
      const r = p / 100, myBid = est * r, lowest = myBid, pU = est * thrU, pL = est * thrL;
      let score, branch, penalty;
      if (myBid >= pU) {
        score = limit * (lowest / myBid);
        branch = `가) ${(thrU * 100).toFixed(0)}% 이상 구간`;
        penalty = false;
      } else {
        score = limit * ((lowest / pU) - 2 * ((pU - myBid) / (pU - pL)));
        branch = `나) ${(thrU * 100).toFixed(0)}% 미만 구간 (저가입찰 패널티)`;
        penalty = true;
      }
      score = Math.max(0, Math.min(limit, score));
      const elRatio = document.getElementById("r-ratio");
      const elBid = document.getElementById("r-bid");
      const elBranch = document.getElementById("r-branch");
      const elScore = document.getElementById("r-score");
      const elPenalty = document.getElementById("r-penalty");
      if (elRatio) elRatio.textContent = p.toFixed(2) + " %";
      if (elBid) elBid.textContent = Math.round(myBid).toLocaleString("ko-KR");
      if (elBranch) elBranch.textContent = branch;
      if (elScore) elScore.textContent = score.toFixed(3);
      if (elPenalty) elPenalty.innerHTML = penalty
        ? '<span class="risk-high">⚠️ 저가입찰 패널티 — 점수 급락</span>'
        : '<span class="risk-low">패널티 아님</span>';
    }
    function sync(s) { const v = +s.value; if (s === slider) num.value = v.toFixed(1); else slider.value = v; calc(v); }
    slider.addEventListener("input", () => sync(slider));
    num.addEventListener("input", () => sync(num));
    calc(+num.value);
  } catch (e) { console.error("price-sim", e); }
})();
 
/* ---------------------------------------------------------------------------
* [엑셀 Sheet2 핵심 수식 — 참조용]
* 변수: est(추정가격), wt(배점한도), thrU(상한), thrL(하한), ratio(투찰률%)
*       myBid = est*ratio/100,  lowest = myBid
*
* =MAX(0,MIN(wt,IF(myBid>=est*thrU,
*            wt*(lowest/myBid),
*            wt*((lowest/(est*thrU))-2*(((est*thrU)-myBid)/((est*thrU)-(est*thrL)))))))
*
* 색상: 헤더 옅은 그레이+파랑 하단보더 / 입력 노란색 / 상수 회색 / 산출 파란색.
* "똥통" 단어 금지 — "저가입찰 패널티 구간" / "점수 급락 구간" 사용.
* ------------------------------------------------------------------------- */