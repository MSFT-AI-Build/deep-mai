# 모델 벤치마크 프로젝트

이 프로젝트는 모델 기반 에이전트가 동일한 업무 케이스를 수행한 결과를 비교하기 위한 벤치마크다. 케이스별 요구사항과 입력을 제공하고, 모델별 산출물과 작업 데이터를 별도로 보존한 뒤 독립 평가자가 품질을 검토한다.

## 아키텍처와 흐름

```text
cases\                         benchmark\                 benchmark_gateway\
  케이스별 기획·입력             model_benchmark.md           quality_benchmark.md
        |                        |                         quality_gateway\
        +----> 모델 에이전트 <----+                           <케이스명>\quality_gateway.md
                    |                                               |
                    +----> output\<timestamp>_<케이스명>\    산출물 |
                    +----> report\<timestamp>_<케이스명>.md 작업 리포트
                                                                    |
                                                            독립 평가자
                                                                    |
          benchmark_gateway\report\<timestamp>_<케이스명>_quality_<평가시각>.md
```

1. **작업 수행**: 에이전트는 `benchmark\model_benchmark.md`의 실행 절차를 따르고, 작업 기획과 요구사항은 `cases`의 해당 케이스 자료만 참고한다.
2. **결과 기록**: 각 케이스 실행은 고유한 출력 폴더와 작업 리포트를 갖는다. 리포트에는 진행 내용, 총 소요 시간과 확인 가능한 토큰 사용량을 기록한다.
3. **독립 평가**: 평가자는 `benchmark_gateway\quality_benchmark.md`와 케이스별 품질 게이트를 따라 산출물을 직접 검토하고 별도의 평가 리포트를 작성한다. 품질 게이트가 없으면 케이스 지침을 기준으로 평가한다.
4. **비교**: 같은 케이스의 모델별 작업 리포트와 독립 평가 결과를 비교한다. 확인할 수 없는 지표는 추정하지 않는다.

실행별 timestamp는 현지 시각의 `yyyyMMddHHmmssfff` 형식이다. 출력 폴더와 작업 리포트는 동일한 timestamp와 케이스명을 사용한다. 상세 절차와 판정 기준은 각 벤치마크 지침을 따른다.

## 디렉터리 구성

```text
cases\
  billing\                     거래 대사 애플리케이션 기획, 데이터와 규칙
  rfp\                         RFP 분석 지침, 원문과 공통 자산
benchmark\
  model_benchmark.md           모델 에이전트 실행 지침
  output\                      실행별 산출물
  report\                      에이전트 작업 리포트
benchmark_gateway\
  quality_benchmark.md         독립 평가 지침
  quality_gateway\             케이스별 수용 기준과 검증 방법
  report\                      독립 품질 평가 리포트
```

현재 케이스는 가맹점 거래 대사 애플리케이션을 구현하는 `billing`과 제공된 RFP의 다섯 분석 영역을 수행하는 `rfp`다. 각 케이스의 시작점은 `cases\<케이스명>\plan.md`다.

## 품질 평가

독립 평가자는 케이스별 실행 프롬프트와 그 참조 지침·입력에 명시된 요구사항만 검증한다. **프롬프트에 없는 별도의 산출물 요구사항은 평가하지 않는다.** 품질 게이트의 검증 시나리오는 해당 요구사항을 확인하기 위한 것이다.

결과는 100점 만점의 종합 점수와 검증 커버리지로 기록한다. 미확인 항목은 0점으로 반영하고 커버리지에서 구분하며, 평가 리포트는 `benchmark_gateway\report\`에 저장한다.

## 테스트 시나리오

| 케이스 | 시나리오 | 주요 산출물 |
|---|---|---|
| `billing` | 세 가맹점의 거래 CSV와 서비스 거래를 대사하고, Knowledge Base 규칙에 따라 불일치를 교정하거나 리포트하는 로컬 애플리케이션을 구현한다. | 프런트엔드, 백엔드, 실행에 필요한 파일 |
| `rfp` | 제공된 제안요청서를 분석하여 사업 개요, 일정, 평가·배점, 참여 전략, 구비서류를 정리한다. | 분석 영역별 HTML 5개, 평가·배점 스프레드시트 |

## 테스트 대상 모델

다음 각 모델에 대해 `billing`과 `rfp` 케이스를 각각 수행할 계획이다.

| 모델 | billing | rfp |
|---|---|---|
| GPT-6.2 Sol | 수행 예정 | 수행 예정 |
| Gemini-4 Neon | 수행 예정 | 수행 예정 |
| Claude Opus 5.5 | 수행 예정 | 수행 예정 |
| MAI Code 2 | 수행 예정 | 수행 예정 |
| Claude Sonnet 5.5 | 수행 예정 | 수행 예정 |
| GPT-6 Luna | 수행 예정 | 수행 예정 |
| MAI Code 2 Flash | 수행 예정 | 수행 예정 |

## 시작하기

모델을 실행하려면 `benchmark\model_benchmark.md`를 에이전트에 제공한다. 특정 케이스를 지정하지 않으면 `cases` 바로 아래의 모든 케이스를 수행한다. 작업 완료 후 평가자는 대상 실행을 선택해 `benchmark_gateway\quality_benchmark.md`에 따라 평가한다. 이 저장소의 문서는 실행 및 평가 절차를 정의하며, 자동 실행이나 자동 채점을 전제로 하지 않는다.
