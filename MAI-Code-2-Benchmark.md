## 테스트 시나리오

| 케이스 | 시나리오 | 주요 산출물 |
|---|---|---|
| `billing` | 세 가맹점의 거래 CSV와 서비스 거래를 대사하고, Knowledge Base 규칙에 따라 불일치를 교정하거나 리포트하는 로컬 애플리케이션을 구현한다. | 프런트엔드, 백엔드, 실행에 필요한 파일 |
| `rfp` | 제공된 제안요청서를 분석하여 사업 개요, 일정, 평가·배점, 참여 전략, 구비서류를 정리한다. | 분석 영역별 HTML 5개, 평가·배점 스프레드시트 |

**수행 프롬프트**: `benchmark\model_benchmark.md`의 가이드에 따라 각 케이스별 결과물을 생성해줘.

**검증 프롬프트 (원격 환경)**: 원격 `benchmark_gateway`의 `quality_benchmark.md` 가이드대로 `benchmark`의 현재 결과물에 대한 Quality를 평가해서 리포트를 작성.

각 작업은 3회 실행 평균으로 기록하며, 도구 사용은 모두 허용했다(yolo). Coverage는 전체 평가 기준 중 실제로 확인된 기준의 비율이며, 확실한 결과만 산정한다.

Estimated Price는 기록된 AIC를 기준으로 1 AI credit = $0.01 USD로 환산한 사용량 추정 금액이다. Input, Cached Input, Output은 반올림된 사용량이며, 캐시 쓰기와 요청별 컨텍스트 구간 등은 별도로 기록되지 않아 이 수치만으로 정확한 비용을 재계산할 수 없다. 실제 추가 청구액은 플랜의 포함 크레딧 등에 따라 다를 수 있다. [GitHub Copilot 모델 및 가격](https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing)

## 테스트 대상 모델 및 결과

각 모델에 대해 `billing`과 `rfp` 케이스를 수행한 결과다.

### Reasoning Medium

| 모델 | billing | billing coverage | rfp | rfp coverage | Estimated Price (USD) | Input | Cached Input | Output | Total Elapsed Time |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| GPT-6.2 Astra | 84.0 | 100.0% | 64.5 | 100.0% | $4.405 | 3.0m | 2.8m | 41.6K | 평균 10분 |
| GPT-6.2 Sol | 65.1 | 84.0% | 80.8 | 97.8% | $1.5716 | 5.6M | 5.4M | 59.4K | 평균 16분 |
| Gemini-4 Neon | 81.9 | 100.0% | 71.5 | 96.7% | $4.3139 | 3.2M | 2.4M | 115K | 평균 21분 |
| Claude Opus 5.5 | 85.9 | 100.0% | 73.8 | 87.9% | $8.219 | 10.4M | 9.9M | 193.7K | 평균 28분 |
| MAI Code 2 | 95.1 | 100.0% | 73.8 | 95.0% | $0.506 | 5.6M | 5.2M | 60.5K | 평균 20분 |
| Claude Sonnet 5.5 | 87.8 | 87.8% | 97.1 | 97.1% | $3.815 | 8.8M | 8.3M | 157.5K | 평균 21분 |
| GPT-6 Luna | 79.8 | 100.0% | 66.3 | 100.0% | $0.108 | 5.5M | 5.3M | 5.1K | 평균 19분 |
| MAI Code 2 Flash | 38.5 | 92.3% | 52.8 | 97.1% | $0.033 | 2.9M | 2.5M | 24.2k | 평균 14분 |

### Reasoning High

| 모델 | billing | billing coverage | rfp | rfp coverage | Estimated Price (USD) | Input | Cached Input | Output | Total Elapsed Time |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| GPT-6.2 Astra | 73.1 | 87.8% | 66.2 | 88.1% | $4.31 | 2.9m | 2.8m | 44.1K | 평균 12분 |
| GPT-6.2 Sol | 61.5 | 100.0% | 68.3 | 86.0% | $1.596 | 4.6m | 4.4m | 68.7K | 평균 20분 |
| Gemini-4 Neon | 80.8 | 100.0% | 78.8 | 91.7% | $6.099 | 4.8M | 4.1M | 223.5K | 평균 36분 |
| Claude Opus 5.5 | 90.6 | 100% | 86.3 | 100% | $13.471 | 15.6M | 14.8M | 315.3K | 평균 45분 |
| MAI Code 2 | 76.9 | 87.8% | 69.4 | 91.4% | $0.704 | 8.0M | 7.5M | 106.2K | 평균 32분 |
| Claude Sonnet 5.5 | 86.9 | 100% | 84.3 | 91.9% | $5.148 | 14.5M | 14.0M | 232.8K | 평균 30분 |
| GPT-6 Luna | 48.8 | 91.7% | 67.5 | 90% | $0.12 | 6.3M | 6.1M | 73.3K | 평균 22분 (1회 실패) |
| MAI Code 2 Flash | 50.8 | 87.8% | 69.2 | 88.2% | $0.0684 | 7.7M | 7.3M | 41.8K | 평균 26분 |

