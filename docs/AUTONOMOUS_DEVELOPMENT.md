# 자율 개발 운영 v1

장비병자의 반복 수집은 승인된 제조사 목표 하나와 저장소의 운영 자료를 바탕으로 진행한다. Codex는 목록 조사부터 배치 편성, 사람용 diff 검토, 검증 결과 기록까지 책임진다. 승인된 범위에서 완료 조건에 도달하거나 확인된 중단 조건에 걸리면 종료한다.

| 역할 | 기준 문서 |
| --- | --- |
| 상시 작업 지침 | [AGENTS.md](../AGENTS.md) |
| 제품 목표·순서 | [제품 컨텍스트](PRODUCT_CONTEXT.md), [Objective DB 계획](OBJECTIVE_DB_V04_PLAN.md) |
| 데이터 계약·구조 | [기술 설계](OBJECTIVE_DB_V04_ARCHITECTURE.md), [Field contracts](OBJECTIVE_DB_V04_FIELD_CONTRACTS.md), [catalog-scope](../src/data/ingestion/catalog-scope.json), [vocab](../src/data/ingestion/vocab.json) |
| 실행·품질 판정 | [Ingestion playbook](DB_INGESTION_PLAYBOOK.md) 및 현재 CLI와 회귀 테스트 |
| 현재 상태·재개 | [진행 기록](OBJECTIVE_DB_V04_PROGRESS.md), batch manifest·운영 checkpoint·sealed journal |
| 품질 이슈 | [Sony coverage audit](OBJECTIVE_DB_SONY_LENS_COVERAGE_AUDIT.md), [STF 밝기](OBJECTIVE_DB_STF_BRIGHTNESS_BACKLOG.md), [현행 우선순위](OBJECTIVE_DB_V04_PLAN.md#8-현행-우선순위) |

사용자의 현재 지시가 작업 권한을 정한다. AGENTS.md가 분야 공통 원칙을, field contracts와 validators가 사양의 표현·검증을 정한다. Playbook은 실제 실행 순서를 보완한다. 과거 수치나 예시는 해당 시점의 기록이다. 현재 상태는 현재 canonical, sealed journal, 공식 현행 재조회로 확인한다.

## 작업 권한과 비용

지역·제품 범위와 예산 승인이 주어지면 공식 출처 선정, identity 대조, batch 편성, 제품별 독립 DeepSeek task, 검증 및 기록은 Codex가 진행한다. 사용자가 이미 routine promotion을 위임했고 품질 게이트가 모두 통과하면 기존 CLI explicit approval에 실제 검토자인 Codex와 이유, 정확한 diff digest를 기록한다. 실제 사용자 승인 요구, 핵심 값 교체 승인, scope/계약 변경, 예산 연장, 별도 외부 권한, commit/push는 범위를 확인한다. 사용자 승인이 필요할 때에는 현재 diff와 영향을 먼저 준비한다.

목표 시작 시 제품별 호출 상한, 전체 호출 수와 통화별 비용 상한을 지정한다. 비용 상한을 임의로 정하지 않는다. 상한 미지정 목표는 공식 자료 확인과 배치 계획까지 진행하고, 허용된 호출 수가 따로 주어진 pilot은 그 범위만 사용한다. 실행 전 dry-run으로 파일과 토큰 상한을 확인한다. 공유 worker의 실제 단가와 예상 최대 토큰으로 여유를 산정할 수 있을 때만 금액 예산을 차감한다. 남은 한도를 확정할 수 없으면 다음 유료 호출을 보류한다. Timeout의 미반환 사용량은 UNKNOWN이고 예산 여유로 간주하지 않는다.

Checkpoint에는 사람이 쓰는 task ID, 제품 코드, 실제 API 시도별 input/output/total, cache usage, retry/timeout/failure, 확인된 비용 또는 추정 비용의 근거, 미확인 사용량을 분리해 기록한다. 기본상 한 제품에 한 번의 task, 검토 가능한 실패의 경우 같은 task ID로 교정 재시도 최대 1회다. 프로젝트 전체·canonical 전체·credential·개인정보를 제외하고 해당 모델의 공개 자료와 최소 형식만 전달한다. 워커는 추출 제안을 제공하며 승인·적용 판단은 Codex가 한다.

## 재개와 Git

각 독립 배치를 검토 단위로 관리한다. 처음에는 branch, 사용자 변경, GitHub 기준과 로컬 HEAD, canonical 수량·SHA-256, 직전 sealed after를 비교한다. 다시 시작할 때는 clean 여부와 별개로 기존 진행 파일을 누가·어떤 목표에서 작성했는지 대조한다. 현재 범위의 기록된 checkpoint만 재개하고 관계없는 사용자 변경이 있으면 production 쓰기를 멈춘다.

운영 checkpoint에는 목표·허용 범위·공식 inventory 참조/조회 시각·완료/대기 모델·열린 batch·마지막 안전 단계·raw/staging/diff ID·approval/transaction 상태·검증 내역·worker 시도·기준 Git/DB 해시·다음 작업을 기록한다. 실제 호출 전 task ID와 시도 예정 상태를 남기고 반환 직후 usage를 저장한다. 중간 종료 시 동일 worker ledger와 artifact부터 조회한다. API 재호출이나 canonical apply는 현재 상태가 필요성을 증명할 때만 진행한다.

각 gate의 상세 재개 표는 [playbook](DB_INGESTION_PLAYBOOK.md#체크포인트에서-재개)과 [기존 작업 계획](OBJECTIVE_DB_V04_PLAN.md#4-중단재개-시나리오)을 따른다. 사용자가 local commit을 위임한 경우 검증된 배치를 해당 artifact와 함께 한 커밋으로 묶고 계획의 `Objective-Batch` 트레일러를 사용한다. 푸시는 별도 허용 범위에 따른다.

## Codex Goals와 종료 조건

현재 세션에 Goal 생성·조회·상태 갱신 도구가 있으며, 읽기 조회에서 활성 Goal이 없음을 확인했다. 사용자가 지속 목표 생성을 명시하면 아래 템플릿을 그대로 목표로 부여한다. 세션이나 모델이 바뀌면 기능을 다시 확인한다. Goal의 상태는 업무 추적에 쓰고, 실제 재개 판단은 저장소의 manifest·checkpoint·journal·검증 결과를 따른다. 앱 종료 중 상시 실행은 이번에 검증하지 않았다. 기존 CLI와 Git만으로 재개 가능하므로 별도 서버나 orchestrator 의존성은 필요 없다.

## 제조사 수집 목표 템플릿

```text
제조사:
대상 마운트 및 제품군:
공식 inventory 기준 지역:
수집 범위: 포함/제외, released/current 판단, 키트 및 액세서리 처리
Worker 한도: 제품별 호출/교정 재시도, 전체 호출 수, 비용 상한과 통화
사용자 승인 범위: routine promotion, 금지 또는 별도 승인 항목, local commit/push
완료 조건: 공식 현행 대조, 중복/critical 0, provenance, 회귀, replay, checkpoint
```

다음 제조사 후보는 Canon RF/RF-S 순정이다. Canon 바디의 공식 수집 경로와 RF 호환 정의를 재사용할 수 있고 순정 한 시스템으로 identity 범위를 좁힐 수 있다. RF와 RF-S의 물리 마운트 및 이미지 커버리지를 분리하고 익스텐더·키트·시네 렌즈는 종류별로 사전 확인한다. Sigma/Tamron을 선택할 경우 공통 광학 모델과 실제 mount variant, 코드·별칭 및 variant별 제원을 충돌 없이 저장할 수 있는지 먼저 검증한다. 템플릿이 승인된 후에 실제 수집을 시작한다.
