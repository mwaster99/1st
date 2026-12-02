# 자율 개발 v1 — SEL814G 첫 검증

2026-12-02. 제조사 목표를 받아 운영·수집·검토·재개할 문서와 checkpoint를 마련했다. SEL814G의 공식 근거 수집, DeepSeek 추출, 기존 파이프라인의 격리 승인·적용·재적용까지 검증했다. **실제 production은 추천이 어안 프레이밍을 잘못 해석하는 재현 결과 때문에 승인 전에 보류했다.**

Clean `main`에서 시작했고 HEAD, 로컬 tracking ref, GitHub main은 `a21b1628576dcc101c76d398ba03f0576f238834`로 일치했다. Canonical 165 바디 / 99 렌즈 / 264개와 SHA-256 `7123f9c84f001269e292d9f4269623ce8fdadf083b6f50e55f631869c3bc6da5`가 직전 감사 및 Pilot 008 sealed after와 일치했다. 기존 9개 제조사 바디 및 Sony 69개 렌즈의 감사 기록을 기준으로 삼았다. [기존 감사](OBJECTIVE_DB_SONY_LENS_COVERAGE_AUDIT.md)

## 검증 결과

- **공식 범위** — 2026-12-02T03:17:03.929Z Sony Korea 렌더링 갤러리 73카드를 이전 감사와 대조했다. 코드 집합·상태 분류가 같아 현행 단품 70개, TC 2개, SEL28702 단품 출시 미확인 1개다. 공식 제품 선택 SKU와 동일 모델 Sony Store 구매 페이지가 SEL814G 현행을 뒷받침한다. 신규 후보 ID는 `sony-fe-8-14-f35-fisheye-g`이며 기존 canonical/map에 중복이 없다. [갤러리](https://www.sony.co.kr/lenses/gallery) · [Sony Store](https://store.sony.co.kr/product-view/136690815)
- **사양** — Sony E, 풀프레임, 줌, 실제 8–14mm, 최대 F3.5 양 끝, 최소 F22, 렌즈 OSS 없음, 0.15m 및 0.22×, 314g 및 직경×길이 63.1×82.8mm. AF/MF·줌 위치별 최소거리와 후드·캡 포함 무게는 자료에 명시되지 않았다. 전면 필터 숫자는 null이고 후면 시트 필터/템플릿은 provenance에 보존했다. TC 1.4×/2×는 공식 비호환이다. [제품 설명](https://www.sony.co.kr/electronics/e-mount-lenses/sel814g?sku=sel814gb.syx) · [공식 사양](https://www.sony.co.kr/electronics/e-mount-lenses/sel814g/specifications)
- **어안 투영** — 풀프레임 8mm 원형과 14mm 대각선 어안 양 끝의 공식 표기 화각은 180°다. APS-C 호환 바디 조건의 공식 화각 180°–116°와 별도 12–21mm 환산 표기는 metadata에 분리했다. 기존 canonical의 focal은 실제 mm만 담고, projection과 공식 각도는 raw claim에 남긴다.
- **중단 근거** — 현재 카탈로그는 같은 마운트의 렌즈를 후보로 넣는다. A7 IV에서 `compareLens`가 직선 투영 SEL14F18GM → 제안 SEL814G를 ‘화각 개선’으로 표시한다. 14mm 양 끝만 비교하면 두 제품을 같은 화각으로 판정한다. 공식 설명의 SEL814G 14mm 대각선 어안 180°와 SEL14F18GM 114°는 결과와 다르다. 현 schema에 어안 투영 필드가 없고 비교기가 원문 조건을 읽지 않는다. 사용자 지시의 의미 왜곡 중단 조건에 해당해, 실제 승인이나 적용 전에 멈췄다. [직선 투영 렌즈 사양](https://www.sony.co.kr/lenses/products/sel14f18gm/spec)
- **격리 검증** — 새 프로세스에서 저장 raw 2개와 proposed mapping을 복원해 `status → normalize → validate → diff`를 실행했다. 사람용 diff는 신규 1개/사양 경로 10개/공식 source 2개/충돌 0개이며, 이 중 알려진 leaf 9개와 전면 필터 UNKNOWN 1개다. 기존 승인 없이는 apply가 거부됐다. 테스트용 승인으로 적용하면 165/100/265, 실제 no-op 재적용은 `already-canonicalized / canonicalMatches:true`다. 검증은 임시 사본에서 수행했다. 다음 세션은 [checkpoint](../src/data/ingestion/sony-e-lenses-sel814g-preflight-009.json)의 source ID/digest, mapping, 단계, worker 결과 및 검토 digest에서 이어갈 수 있다.

## 최종 보고 25항목

| 항목 | 결과 |
| --- | --- |
| 1. 기존 자동화 | 제품별 추출, raw helper, 정규화/검증 CLI, diff, 승인, atomic lock/journal, recovery/replay, 테스트는 이미 있었다. 제조사 목표의 흐름과 예산·재개 판단은 작업별 프롬프트에 의존했다. |
| 2. 재사용 | v0.4 계획·설계·contracts·progress, catalog-scope, identity-map/vocab, Sony readiness·batch·audit, 현재 DeepSeek adapter와 CLI 및 테스트. |
| 3. 영구 지침 | 제품 목적, DB 분리, 공식 출처/UNKNOWN, identity, pipeline과 artifact, 권한·Git 기준을 [AGENTS.md](../AGENTS.md)에 추가했다. 기존 공유 worker 지침을 보존했다. |
| 4. Playbook | 공식 지역 범위부터 batch 편성, 검토, 적용, 재개 및 coverage audit까지 기존 명령에 연결했다. [실행 절차](DB_INGESTION_PLAYBOOK.md) |
| 5. Quality gates | Identity·출처·의미·비용·무결성·검증과 실제 소비 오류 판정을 정의했다. |
| 6. 자율 판단 | 승인된 범위의 조사·편성·worker·UNKNOWN·검증·routine 승격 및 다음 batch 판단. 실제 검토자와 이유를 기록한다. |
| 7. 사용자 승인 | 기존 정책 또는 목표가 요구하는 실제 승인, 범위/계약 확대, 비용 상향, 외부 권한, commit/push를 별도로 확인한다. |
| 8. 중단 | 충돌·잘못된 의미·무결성·검증 실패·사용자 변경·예산 한도·재개 불가에서 해당 범위를 멈춘다. 이번에는 의미 게이트에서 멈췄다. |
| 9. 비용 | 실제 1회, 653 input / 735 output / 1,388 total tokens, retry·timeout·실패 0회. 금액 및 단가 근거 미반환. 임시 공개 파일 삭제. 향후 제조사별 호출·비용 상한은 목표 승인에서 지정한다. |
| 10. 재개 | 기준 해시와 inventory, 실제 worker 사용량, raw·mapping·검토 digest 및 보류 상태를 checkpoint에 기록했다. 새 프로세스로 재현했다. |
| 11. Git | 별도 배치 단위로 검토한다. 권한이 주어졌을 때만 local commit과 기존 trailer를 사용한다. |
| 12. Goals | 현재 Goal 도구의 조회가 성공했고 활성 목표는 없다. 지속 목표 생성은 명시 요청에 따르며, 앱 종료 중 실행은 검증 범위 밖이다. |
| 13. Orchestrator | 현재 사용 사례는 기존 CLI·checkpoint·Git으로 처리할 수 있다. |
| 14. 실제 구현 | 실전 운영 문서와 재사용 가능한 checkpoint, 격리 재개/승격 회귀 2개를 추가했다. 별도 자동화 런타임은 도입하지 않았다. |
| 15. SEL814G | 공식 자료 2개에 대한 raw·정규화·strict validation·diff 및 격리 승인/apply/replay 성공. 실제 production 승인 전 보류. |
| 16. Sony coverage | **69/70**, 미처리 SEL814G 1개. 1차 완료 선언 보류. SEL28702 별도. |
| 17. Canonical | 실제 165/99/264 전후 동일. 격리 후보 165/100/265. |
| 18. 검증 | 전체 535/535, Objective 508/508, Sony lens 153/153, body/brand 248/248. Canonical, build, node syntax, Git diff 통과. Build는 기존 chunk 크기 경고. 기존 src/scripts/tests 1,137개 해시 동일. |
| 19. Backlog | STF/시네 투과광량, APS-C crop, OSS 보강 2개 및 나머지 UNKNOWN 15개, 기존 schema 과제를 유지했다. 어안 투영 소비를 추가했다. |
| 20. Git status | `main`, 기존 파일 3개 수정, 신규 5개. Commit/push 없음. |
| 21. 자동화되지 않은 작업 | 지역별 현행 판정, 제조사 원문 의미·조건, 특수 광학 소비 검토, 약정된 승인과 비용 판단은 여전히 직접 확인한다. |
| 22. 사용자 개입 | 이번에는 scope상 추천 로직을 변경할 수 없었다. SEL814G 승격을 재개하려면 어안 투영 비교 또는 추천 후보 격리의 별도 범위가 필요하다. |
| 23. 재사용 목표 템플릿 | 제조사, 마운트/제품군, 지역, 수집 범위, worker 한도, 승인, 완료 조건. [템플릿](AUTONOMOUS_DEVELOPMENT.md#제조사-수집-목표-템플릿) |
| 24. 최소 조작 | 이후 목표 하나에 위 범위와 한도를 주면 된다. 새 세션에서는 해당 checkpoint에서 재개를 지시하고 범위 밖 판단에만 응답한다. |
| 25. 다음 제조사 | Canon RF/RF-S 순정을 권장한다. 공식 Canon 바디 수집 경험과 기존 호환 계약을 활용할 수 있다. Sigma/Tamron은 공통 광학 제품과 마운트 variant의 표현부터 검증한다. |

[운영 문서](AUTONOMOUS_DEVELOPMENT.md) · [Playbook](DB_INGESTION_PLAYBOOK.md) · [재개 회귀](../tests/sonyLensSel814gPreflight.test.js)
