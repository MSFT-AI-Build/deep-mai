/* =============================================================================
* common/assets/dday.js  (Category B — 순수 계산 엔진 #2)
* RFP ② 일정·D-Day — 제안서 제출 마감 기준 D-Day 역산 (KST)
* -----------------------------------------------------------------------------
* 이 파일은 rfp-schedule 스킬이 § 4.2.2 에서 인라인으로 주입하던 D-Day IIFE를
* "한 곳에서 관리"하기 위한 결정적(Deterministic) 공유 자산이다.
* 매 실행마다 LLM이 날짜 계산 로직을 재생성하지 않도록, 본체는 여기에 고정한다.
*
* [사용법]  rfp-schedule HTML 산출물 본문에 아래 마크업을 깐 뒤,
*           이 파일 내용을 <script> 안에 "그대로" 붙여넣는다.
*           (별도 빌드/설치 없음 — vanilla JS, 의존성 0)
*
*   <div class="alert-box">
*     📅 <b>제안서 제출 마감까지</b> <span id="dday-num">-</span>일
*     (마감일: <span id="dday-date">-</span> KST)
*   </div>
*   <!-- 아래 data-deadline 을 RFP 명시값(ISO8601 +09:00)으로 교체 -->
*   <div id="dday-config" data-deadline="__YYYY-MM-DDTHH:MM:00+09:00__"></div>
*
* [Gate 정합 — rfp-schedule § 3.6]
*   - Gate-2: 본 파일은 D-Day IIFE 정확히 1개
*
* [계산 규칙 — § 4.2.2]
*   - 기준 시각: 오늘(브라우저 로컬 = 사용자 KST 가정)
*   - diff = ceil((deadline − today) / 1일)
*   - diff ≥ 0 → "D-{diff}", diff < 0 → "D+{-diff} (경과)"
*   - 마감일 표시: ko-KR / Asia/Seoul 타임존 고정
*
* [§ 3.4 방어 코딩]
*   - try-catch 격리 + 모든 DOM 조회 null 체크
*   - data-deadline 미설정/파싱 실패 시 조용히 종료 (다른 블록 영향 없음)
* ========================================================================== */
 
(function () {
  try {
    // 마감일 출처: #dday-config[data-deadline] 우선, 없으면 인라인 상수로 교체 사용
    var cfgEl = document.getElementById("dday-config");
    var deadlineStr = (cfgEl && cfgEl.dataset && cfgEl.dataset.deadline)
      ? cfgEl.dataset.deadline
      : "__YYYY-MM-DDTHH:MM:00+09:00__"; // RFP 명시값으로 교체
 
    var deadline = new Date(deadlineStr);
    if (isNaN(deadline.getTime())) return; // 미교체/파싱 실패 → 조용히 종료
 
    var today = new Date();
    var diff = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
 
    var numEl = document.getElementById("dday-num");
    var dateEl = document.getElementById("dday-date");
    if (numEl) numEl.textContent = diff >= 0 ? "D-" + diff : "D+" + (-diff) + " (경과)";
    if (dateEl) dateEl.textContent = deadline.toLocaleString("ko-KR", { timeZone: "Asia/Seoul" });
  } catch (e) { console.error("dday", e); }
})();

 