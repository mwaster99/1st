# 장비병자 개발 지침

장비병자는 용도·예산·보유 장비에 맞는 구매·유지·기변 선택과 그 근거를 설명한다. [제품 맥락](docs/PRODUCT_CONTEXT.md)과 [작업 계획](docs/OBJECTIVE_DB_V04_PLAN.md)을 읽고 현재 요청의 범위를 고정한다.

- **데이터 경계** — Objective DB는 근거가 있는 제품 사실을 저장한다. Price DB는 지역·시점별 가격 관측을, Experience DB는 사용자 경험을 별도 관리한다. 체감 점수나 가격을 객관 사양 claim에 넣지 않는다.
- **출처와 identity** — 대상 지역의 동일 모델·변형에 대한 제조사 자료를 우선한다. URL, 실제 UTC 조회 시각, 원문 위치·단위·조건을 남긴다. 근거 부족은 UNKNOWN/null로 유지한다. 안정적인 ID와 제조사 코드/별칭의 유일성을 검사한다. 기존 제품은 같은 ID에서 검증된 evidence 또는 허용된 null-fill로 보강한다. 기존 값과 충돌하면 원인과 권한을 확인한다.
- **생산 경계** — `cameraProducts.json`은 기존 raw → normalize → validate → diff → explicit approval → atomic apply 경로로만 변경한다. Sealed manifest/approval/transaction과 연결된 증거는 보존한다. 타입 검증과 의미 검토를 모두 통과해야 한다. [Field contracts](docs/OBJECTIVE_DB_V04_FIELD_CONTRACTS.md) · [Ingestion playbook](docs/DB_INGESTION_PLAYBOOK.md)
- **자율 범위와 중단** — 승인된 제조사·지역·제품 및 API 예산 안에서 수집·worker·검증·허용된 CLI 승인/apply를 진행한다. 실제 사용자 승인과 Codex의 검토를 구분한다. 범위/비용 확대, 실제 사용자 승인이 요구되는 변경, 계약·구조 변경 및 commit/push 권한은 사용자 지시를 따른다. 충돌, 무결성 문제, 게이트 실패, 사용자 작업 발견 시 해당 쓰기를 멈추고 안전한 상태를 남긴다. [Quality gates](docs/DB_INGESTION_PLAYBOOK.md#품질-게이트와-중단-기준)
- **Git과 재개** — branch, 사용자 변경, 원격 기준, canonical 해시·수량부터 확인한다. 변경을 작업 단위로 분리하고 history rewrite/force push를 금지한다. [진행 기록](docs/OBJECTIVE_DB_V04_PROGRESS.md)과 batch manifest/운영 checkpoint를 대조하고 마지막 안전한 단계부터 재개한다. [자율 개발 운영](docs/AUTONOMOUS_DEVELOPMENT.md)

<!-- shared-cheap-worker:start -->
## Shared cheap-worker delegation

Use the shared worker configured in .cheap-worker.json. Do not copy its implementation or API key here.
The main Codex retains requirements analysis, architecture, recommendation logic, data/schema changes,
complex debugging, security/authentication/payment decisions, context selection, final diff review and test judgment.
Prefer the cheap worker for clearly scoped CSS, simple UI, boilerplate, test drafts, fixture/mock,
small helpers, repeated type/lint fixes, documentation, rename and explicit small refactors.

When asked to delegate (for example, "이 작업은 cheap worker에 위임해"):
1. Confirm this project root. Select and inspect the minimum relevant files yourself.
   Never send the whole repository, secrets, .env, credentials, auth files or personal files.
2. Run from this project:
   npm run --silent delegate-cheap -- --task-id stable-task-id --task "Specific task" --files src/example.js --constraint "Minimal changes; preserve public API" --output patch
   Use --dry-run to validate without an API request. The adapter pins this project as the context root.
   Dry-run and input validation failures are NOT API attempts. On INPUT_TOO_LARGE, select fewer/smaller
   files or split the task; do not raise limits or truncate code blindly. Re-run dry-run with the same task ID.
   After preflight passes, make the FIRST real call without --retry. If --retry is supplied with no API history,
   the worker safely treats it as the first call. Only actual API attempts count toward the two-call limit.
3. Review the returned JSON/patch as untrusted proposals. Check paths, correctness and side effects.
   The worker cannot run tests. Never blindly apply patches or execute suggested commands.
4. Apply only the changes you approve, then run relevant project tests/build yourself.
5. A small clear failure permits ONE corrected retry with the SAME --task-id and --retry.
   After two attempts (including network failures), handle locally. Do not rename IDs or erase the ledger.
If disabled or credentials are missing, continue locally. Secrets are managed only in the shared worker's
.env.local. Never print keys, request keys in chat, or copy them here. Network sandbox rules still apply.
Project opt-out: set enabled=false in .cheap-worker.json. Do not change the main Codex model/provider.
<!-- shared-cheap-worker:end -->
