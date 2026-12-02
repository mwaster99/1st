# 제조사별 Objective DB ingestion playbook

[상시 지침](../AGENTS.md), [field contracts](OBJECTIVE_DB_V04_FIELD_CONTRACTS.md), [기술 설계](OBJECTIVE_DB_V04_ARCHITECTURE.md)의 실제 동작을 한 배치에 적용하는 순서다.

1. 목표와 호출 한도를 고정한다. Canonical과 identity-map, scope, 동일 제조사의 inventory·checkpoints·audit를 읽는다. 원격과 canonical baseline을 기록한다.
2. 대상 지역의 공식 카탈로그를 동적 로딩·페이지 분할까지 확인한다. 모델 코드/SKU 세대별로 current, announced/upcoming, archive, adjacent를 구분한다. 키트 구성·단품·타지역 판매·일시품절 상태를 각 증거에 맞춰 기록한다. 기존 identity와 **production evidence**를 각각 대조한다.
3. 일반군은 이미 검증한 계약과 출처에 따라 묶는다. 동일 모델군의 검토 가능량, source 수와 정규화 조건, 예산, 독립 적용 가능성이 batch 크기를 정한다. 어안·시네·특수 마운트·복수 마운트처럼 의미나 추천 소비가 달라지는 대상은 별도 preflight/pilot로 검증한다. 부적합 항목을 분리할 경우 안전한 제품의 batch와 보류 상태를 각각 기록한다.
4. 먼저 공식 자료와 조건을 확보하고, 승인 범위 내에서 독립 worker task를 사용한다. Dry-run 후 실제 호출, 필요시 같은 ID로 1회 교정한다. 공개 발췌와 최소 형식만 사용한다. worker 결과를 직접 원문과 대조해 출처/claim/UNKNOWN을 판정한다.
5. `buildRawDocument` 또는 `node scripts/objective/raw-helper.mjs --input <draft>`로 actual UTC timestamp, source/claim locator와 원문 조건을 정리한다. 새 공식 code를 identity-map에 검토된 product ID로 연결한다. manifest의 `collected` 상태에 raw ID와 digest를 기록한다.
6. 아래 도구로 normalize, strict validate, diff를 수행한다. 사람용 summary로 신규/기존 제품, 값 변경/추가 근거, UNKNOWN, source 수, 조건과 예외를 검토한다. 검토가 끝난 digest와 의미 검토 결과를 checkpoint에 남긴다.
7. 허용된 경우 기존 `approve`를 사용한다. 신규 제품에 한해 `--allow-new-products`, 검토한 기존 렌즈 최초 model에 한해 `--allow-model-null-fill`을 붙인다. `--confirm`은 CLI의 확인 기록이고 실제 검토자·결정 근거를 보존한다. 핵심 충돌이 남았으면 승인하지 않는다. Baseline이 바뀌면 새 diff 및 승인으로 돌아간다.
8. 승인 이후 같은 writer에서 atomic apply, canonical validation, 관련/전체 회귀, build 및 재적용을 검증한다. 동일 승인으로 즉시 재적용할 때 `already-canonicalized/canonicalMatches:true`를 확인한다. 과거 배치는 당시 sealed config 및 after 상태의 격리본에서 재현한다.
9. 결과와 worker usage, 최신 coverage/잔여, 다음 gate를 checkpoint와 진행 기록에 남긴다. 범위 내 안전한 다음 batch를 이어간다. 마지막에 최신 분모, 1:1 identity/source, leaf/조건, sealed artifacts, tests를 함께 감사한다. 완료 조건 미달 시 빠진 제품·blocker와 재개 위치를 보고한다.

```sh
node scripts/objective/ingest.mjs status --batch <id>
node scripts/objective/ingest.mjs normalize --batch <id>
node scripts/objective/ingest.mjs validate --batch <id>
node scripts/objective/ingest.mjs diff --batch <id>
node scripts/objective/ingest.mjs approve --batch <id> --confirm --reviewer <reviewer> --reason <reason> --diff-digest <reviewed-digest>
node scripts/objective/ingest.mjs apply --batch <id>
```

## 품질 게이트와 중단 기준

| 게이트 | 통과 조건 / 실패 시 조치 |
| --- | --- |
| 승인 범위·작업 기준 | 제조사, 제품, 지역, 호출 수, Git 기준이 일치한다. 사용자 변경이나 merge 충돌을 발견하면 쓰기 작업을 멈춘다. |
| Identity·출처 | 공식 exact model·mount/variant·alias가 1:1. 판정이 중대하게 엇갈리면 해당 제품을 보류한다. 지역·측정 기준을 구분하며 값이 상충하면 공식 교차 검증한다. |
| 사양의 의미 | 타입·원 단위·조건·fieldEvidence가 공식 원문과 일치한다. 명확히 확인되지 않으면 UNKNOWN/null이다. 핵심 사양을 정확히 표현할 수 없거나 실제 소비 경로가 의미를 왜곡하면 배치를 분리하고 게이트에서 보류한다. |
| 모델/공급자 권한 | 허용된 worker와 제공 범위를 지킨다. 추가 권한, 예산 초과 또는 API 한도는 호출 전에 중단하고 필요한 판단을 기록한다. |
| 승격·무결성 | Diff/approval·baseline·lock·journal·sealed digest 일치. Canonical 및 sealed 무결성 실패, transaction/recovery 실패, 재현 불가, regression 실패는 다음 production을 중단한다. |
| 완료·재개 | Canonical 검증, Objective·대상군·기존 브랜드 및 전체 tests, build, 변경 JS syntax, Git diff, 실제 no-op 또는 격리 replay. 안전한 checkpoint를 남길 수 없으면 추가 쓰기를 중단한다. |

제품별 이슈에는 제품·source·gate·영향·추가 판단을 표시한다. 공용 계약, 원본 무결성, 거래 충돌이면 전체 production을 멈춘다. Schema 의미나 구조 변경은 구체적 재현과 대안을 남겨 별도 승인 범위로 돌린다.

## 체크포인트에서 재개

| 관찰 상태 | 다음 작업 |
| --- | --- |
| inventory / worker 진행 중 | 목표와 공식 source snapshot, 기준 해시 및 같은 task ID의 ledger/저장 결과부터 읽는다. 이미 성공한 호출은 재사용한다. |
| collected / normalized | raw ID/digest와 일치하는 manifest를 복원하고 필요한 다음 gate만 실행한다. |
| validated / diff-reviewed | canonical baseline과 diff digest를 확인하고, 보류 사유와 승인 권한을 해결한 후 승인한다. |
| approved / prepared | 승인·journal과 canonical의 before/after hash를 확인한다. 중단된 intent는 기존 `recover`가 권장하는 경로를 따르고 새 batch를 만들지 않는다. |
| canonicalized | after와 저장된 검증 결과를 확인한다. 미완료 검증만 수행한다. 파일을 다시 생성하거나 새 product apply를 하지 않는다. |
| blocked | 구체적 원인, 영향을 받는 제품, 마지막 안전 단계, 해제 조건을 확인한다. 격리 preflight에는 원본 raw와 승인 전 diff를 보존해 해제 후 같은 근거에서 재개한다. |

`status`의 배치/승격 상태, 실제 파일과 해시, sealed journal이 운영 checkpoint의 서술과 어긋나면 실제 기록을 먼저 확인한다.
