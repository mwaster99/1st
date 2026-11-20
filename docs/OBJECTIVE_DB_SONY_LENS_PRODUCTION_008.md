# Sony E-Mount STF Production Pilot 008

2026-11-20 완료. 대상은 SEL100F28GM 1개이며 기존 production pipeline으로 실제 atomic apply했다. **Objective DB 저장은 검증 완료, 추천의 투과광량 해석은 미해결**이다. Sony 공식 현행 69개에 대한 production 기록은 69/69지만, 최종 coverage 완료 판정은 별도 audit에서 한다. Commit/push는 하지 않았다.

## 시작 조건과 실행 기록

Clean `main`, HEAD와 실제 `origin/main` 모두 `9086715c8d145dbea0aa29e3da7a4f036c20233f`를 확인했다. Canonical 165 bodies / 98 lenses / 263 total, Batch007 sealed after와 live canonical SHA256 `6636ec058062c045169deb3db11a103701a6ea9c4a13cc258f64a2ab1761c166`가 일치했다. Batch001~007, special preflight007, inventory, identity-map, lens contracts, validators, merge/apply 및 regression을 읽고 중복 없는 신규 ID를 확인했다.

공식 자료 → 독립 worker → raw 3개 → normalize → strict validate → diff와 사람용 summary 직접 검토 → explicit approval → atomic apply → canonical validation → 실제 재적용 순서로 실행했다. 승인 전 F/T 구분·초점 조건·추천 소비 경로 검사를 마쳤다. 검토/승인 주체는 이 세션의 Codex이며 별도 사람 검토자가 승인한 것으로 기록하지 않았다.

## 요청한 42항목 결과

1. **실제 처리 제품:** Sony FE 100mm F2.8 STF GM OSS / SEL100F28GM, ID `sony-fe-100-f28-stf-gm-oss` 하나. 다른 렌즈·TC는 처리하지 않았다.

2. **공식 current status:** 2026-11-20 Sony Korea 렌즈 갤러리에서 released/current를 재확인했다. 제품·사양 페이지의 정확한 모델 코드와 대조했으며 지원 페이지 존재만으로 현행을 추정하지 않았다. [공식 갤러리](https://www.sony.co.kr/lenses/gallery) · [공식 제품](https://www.sony.co.kr/electronics/camera-lenses/sel100f28gm)

3. **기존/new canonical:** 신규 1, 기존 보강 0. 기존 lens ID/model/alias와 identity-map을 대조했고 중복이 없다. 기존 identity-map entry는 유지하고 reviewed mapping 한 개만 추가했다.

4. **F-number:** canonical `specs.aperture.wide/tele` 모두 **2.8**이다. 기존 계약의 maximum geometric F-number를 그대로 사용했다. 최소 F20은 maximum leaf에 넣지 않고 claim metadata에 보존했다. [Sony 한국 사양](https://www.sony.co.kr/electronics/camera-lenses/sel100f28gm/specifications)

5. **T-stop:** 최대 개방의 **T5.6**, 최소 개방의 **T22**를 F2.8/F20과 짝지어 aperture claim conditions에 기록했다. T5.6을 canonical F5.6으로 저장하지 않았다. T를 무시한 노출 동등성도 주장하지 않는다. [Sony USA 사양](https://www.sony.com/electronics/support/e-mount-body-sel-lenses/sel100f28gm/specifications)

6. **STF/APD:** APD 광학 요소와 부드러운 보케에 관한 제조사 정성 설명, DDSSM 및 F/T의 의미를 raw·claim metadata에 보존했다. 측정 보케 점수나 실제 노출 점수는 만들지 않았다. [공식 광학 설명](https://www.sony.co.kr/electronics/camera-lenses/sel100f28gm)

7. **현재 schema 표현:** 일반 Sony E `prime`이며 별도 STF category/mount는 없다. 기존 canonical specs에 F-number와 객관 사양, `minFocusConditions`에 초점 범위 조건을 기록했다. T-stop/APD/최소 F/배율/치수는 verified claim → source/evidence 연결로 보존된다. 이 정보가 canonical runtime leaf로 제공되는 것은 아니다.

8. **신규 필드:** 이번 production 저장에 필요하지 않았다. Schema/vocab/validator 변경 0. T-stop을 추천에서 직접 소비할 최소 계약은 후속 검토 대상이며 이번에 추가하지 않았다.

9. **추천 brightness 영향:** 실제 후보 생성에 STF가 포함된다. 일반 F2.8→STF F2.8을 현재 `compareLens`가 '렌즈 밝기 유지', F4→STF F2.8을 '개선'으로 표시한다. F-number 비교로는 맞지만 실제 투과광량 비교로 읽으면 잘못될 수 있다. 현재 T-stop을 무시하므로 이 오류가 해결됐다고 선언하지 않는다.

10. **Read-only inspection:** `src/cameraCatalog.js:25`의 specs flatten → `src/cameraScenarioEngine.js:47` 후보 생성 → `src/cameraComparisons.js:105` F-only 비교 → `src/cameraScenarioEngine.js:167` 평가 경로를 확인했다. Aperture 저하 여부는 tradeoff 및 penalty에 사용되며, T-stop만 바꿔도 점수가 같다. 명시적 lowLight 목표는 UNKNOWN이고 F 기반 직접 저조도 목표 점수식은 확인되지 않았다. `src/firstPurchaseEngine.js:35`의 기본 curated 구성에는 STF가 없으며 인물/배경 흐림을 F값으로 채점하는 식도 없다. 기하학적 구경 저장은 B, 밝기 대리 지표는 C, T 미지원 비교 표현은 D에 해당한다. A(데이터 미사용)는 아니다.

11. **후속 brightness backlog:** [별도 미해결 과제](OBJECTIVE_DB_STF_BRIGHTNESS_BACKLOG.md)에 코드 경로, 재현 결과, 선택적 검증 T-stop 계약 검토 → 구경/노출 비교 분리 → 평가와 표시 검증 순서를 남겼다. 누락된 T를 F에서 추정하지 않는 것이 조건이다. 엔진/UI는 이번에 수정하지 않았다.

12. **Physical focal length:** actual **100–100mm**, mm 단위 claim으로 승격했다. APS-C 환산 150mm를 저장하지 않았다. [공식 사양](https://www.sony.co.kr/electronics/camera-lenses/sel100f28gm/specifications)

13. **Mount:** physical **Sony E**. STF 전용 mount를 만들지 않았다.

14. **Format coverage:** **full-frame**, 기존 coverage enum 사용. Sony E mount와 이미지 범위를 분리했다.

15. **OSS:** lens `specs.stabilization: true`. Body IBIS나 body+lens 통합 보정 단수로 바꾸지 않았다. [공식 OSS 사양](https://www.sony.co.kr/electronics/camera-lenses/sel100f28gm/specifications)

16. **초점 범위별 최단거리:** 일반 0.85m–∞ 위치는 **0.85m**, 근접 0.57m–1.0m 위치는 **0.57m**. Canonical 대표 최단거리 0.57m와 조건 문자열을 함께 저장했고, 양쪽 selector 조건도 metadata에 보존했다. 전 범위에서 항상 0.57m가 가능하다고 표현하지 않았다.

17. **초점 범위별 배율:** 일반 범위 **0.14×**, 근접 범위 **0.25×**. 각각의 초점 범위/최단거리와 짝지은 배열을 claim conditions에 유지했다. 독립 canonical 배율 leaf는 없다. [공식 초점·배율 사양](https://www.sony.co.kr/electronics/camera-lenses/sel100f28gm/specifications)

18. **Filter:** **72mm**, 기존 filterMm에 기록.

19. **Dimensions:** 직경×길이 **85.2×118.1mm**를 provenance에 보존했다. 지원하지 않는 치수 leaf는 추가하지 않았다.

20. **Weight:** **700g**, lens-only 사양으로 기록했다. 후드·캡 포함 여부는 공식 근거가 부족해 unspecified로 보존했으며 재계산하지 않았다. [공식 무게·치수](https://www.sony.co.kr/electronics/camera-lenses/sel100f28gm/specifications)

21. **공식 source:** 3개. Sony KR 제품(primary identity/optics), KR 사양(primary specs), USA 사양(교차 확인). 세 source 모두 최종 제품 provenance에 연결되며 identity source도 count에 포함된다.

22. **Verified fieldEvidence:** 10개 경로 / 22개 source claims. `focal.min/max`, `aperture.wide/tele`, `formatCoverage`, `stabilization`, `filterMm`, `weight`, `minFocusM`, `minFocusConditions`. 전부 verified이며 claimId/sourceId로 원문과 조건을 역추적할 수 있다.

23. **Source/value conflicts:** 실제 입력의 conflict 0, known 10/new-product 10/UNKNOWN leaf 0. 회귀에서는 KR aperture를 T-stop 숫자로 잘못 바꾸면 정상 USA F2.8과 `CONFLICTING_CLAIM_VALUES`로 차단되는 것을 확인했다. `T5.6` 문자열은 `INVALID_LENS_SPEC`, `T-stop` 단위는 `UNSUPPORTED_UNIT`로 차단된다. **단위 없는 숫자 5.6 자체를 모든 상황에서 T-stop이라고 판별하는 기능은 없다.** 두 source가 모두 잘못 추출되면 숫자 타입 검사만으로 의미 오류를 잡을 수 없으므로 공식 원문 대조와 직접 검토가 필요하다.

24. **UNKNOWN:** 가격 신품/중고, accessory 무게 포함 조건, 실측 노출/해상력/AF/보케 점수, 기존 policy role/photo/video 점수. 채택한 객관 10개 leaf는 known이지만 이로써 모든 제품 정보가 완성된 것은 아니다. T-stop/치수/배율은 '근거 없는 UNKNOWN'이 아니라 '공식 근거가 있으나 canonical 독립 leaf 미지원'으로 구분한다.

25. **Worker API/token:** 제품 독립 task `production-sony-e-lenses-008-sel100f28gm`, 실제 DeepSeek 호출 1회. Input **1,448** / output **525** / total **1,973**. Cache hit 0/miss 1,448. 공개 공식 발췌와 최소 schema만 전달했다. 프로젝트 코드/canonical/secret 전송 0, 임시 public fixture는 삭제했다.

26. **Retry/failure:** API 실패 0, retry 0, timeout 0, 미확인 usage 0. Dry-run은 API 횟수에 포함하지 않는다.

27. **직접 판단/교정:** Identity/current/source 범위, F/T 분리, APD 의미, mount/coverage, OSS, 대표 초점거리와 selector 조건, 배율/치수 보존, 무게 UNKNOWN, diff/approval/apply를 Codex가 판단했다. Worker는 F2.8/T5.6/T22와 두 초점 범위를 정확히 분리해 수치 교정은 필요 없었다. 반환 field 이름을 기존 계약에 맞춰 매핑하고 accessory 조건 미확인 경고를 채택했다. 추가 사용자 판단 요청 0. 검토 단위는 제품 1개/공식 source 3개/leaf 10개/claim 22개이며 실제 사람 소요 시간은 측정하지 않았다.

28. **실제 atomic apply:** `production-sony-e-lenses-008` 독립 transaction 1개, 상태 `canonicalized`. Diff digest `117a7976f8f0594ab1435dd4e95eeaaedf1a7de3b8d5cf58b9806960d71acf1e`를 검토하고 `approval-9d70e67a4ff1945a0b92de14973edf6b1cd60455d76a54bc2fe183014742340c`로 명시 승인했다. `cameraProducts.json`은 apply만이 변경했으며 직접 편집하지 않았다. 승인 전 validate errors/warnings 모두 0.

29. **실제 idempotent replay:** 같은 batch/approval로 재실행해 **already-canonicalized / canonicalMatches:true**를 받았다. 회귀에서도 sealed before→after와 after→after replay가 일치한다.

30. **Canonical 전후:** **165/98/263 → 165/99/264** (bodies/lenses/total). 기존165 bodies와98 lenses는 모든 값이 동일하다. After SHA256 `7123f9c84f001269e292d9f4269623ce8fdadf083b6f50e55f631869c3bc6da5`가 live 파일 및 transaction expected digest와 일치한다.

31. **공식 denominator 재확인:** 2026-11-20T03:39:49.590Z에 rendered gallery **73 cards = ordinary released/current69 + upcoming2 + TC2**를 재확인했다. Upcoming SEL814G/SEL28702, TC SEL14TC/SEL20TC 별도. 모델 코드 집합은 Batch007과 동일하며 추가/제외/상태 delta 0이다. 이 관찰 집합에서 별도 discontinued/archive로 재분류된 항목은 없다. 지원 archive 전체나 Sony 글로벌 전체 SKU를 전수 조사했다는 의미는 아니다. [Sony Korea 갤러리](https://www.sony.co.kr/lenses/gallery)

32. **Sony production 완료/잔여:** Batch001~007 artifact의 unique68개에 이번 신규1개를 더해 **69/69 production 기록, 현행 미처리 0**. Upcoming2/TC2는 이 분모 밖이며 production하지 않았다. 기존 snapshot은 역사 기록으로 보존했다.

33. **전체 tests:** `pnpm test` **530/530**, fail/skip 0. 기존523+신규7.

34. **Objective tests:** `node --test`에 tests의 `*.test.js` 중 cameraScenarioEngine/firstPurchaseEngine 두 suite를 제외해 실행, **503/503**. 카탈로그/production/coverage/ingestion 회귀 포함. 각 subset은 전체 suite와 중복되므로 합산하지 않는다.

35. **Sony lens regression:** `sonyLens*.test.js` 및 `objectiveLensContracts.test.js` **148/148**, 신규 STF7 포함. F/T 분리, 잘못된 aperture input, focus/배율 조건, identity/mount/coverage/OSS, runtime 한계 재현, source/fieldEvidence, sealed replay를 검증했다.

36. **기존 body regression:** 기존 브랜드 production/coverage subset **246/246**. 기존 Sony/Canon/Nikon/Fujifilm/Panasonic/OM/Leica/Sigma/Hasselblad 검사를 유지했다.

37. **Canonical validation:** 기존 `validateCanonical(canonical, vocab)` 성공. Product identity 고유성 및 165/99 수량을 함께 확인했다.

38. **Build/node/diff:** `pnpm build`, 신규 테스트 `node --check`, `git diff --check` 성공. 기존 Vite 500kB 초과 chunk 경고는 남아 있으며 build 실패는 아니다. 신규 JSON parse와 untracked 파일 whitespace도 별도 확인했다.

39. **Sealed artifact integrity:** 시작 시 저장한 tracked src/scripts1,070개 중 의도된 canonical/identity-map 두 파일을 제외한 **1,068개 hash가 동일**하다. 기존 production raw/staging/diff/approval/transactions 및 엔진/UI/pipeline 수정 0. 새 transaction의 before hash=시작 baseline, after bytes=live canonical, identity-map 기존 entry prefix 유지/추가1을 확인했다.

40. **Git status:** 기존 파일 수정3개(canonical, identity-map, 진행 문서), 신규16개(raw3, approval2, manifest1, staging1, diff1, transaction4, checkpoint1, regression1, 보고서/brightness backlog2). 합계19개 변경이며 미commit 상태. Probe fixture는 없고 commit/push하지 않았다. 구체적 파일 목록은 아래에 기록한다.

41. **Final coverage audit 준비:** 준비됐다. 다음 세션은 이 변경 검토·commit 후 clean 상태에서 Sony E-Mount Lens Coverage Audit을 수행한다. 기존69개 전체의 identity/source/fieldEvidence/UNKNOWN/conflict/예외 및 latest official denominator를 다시 대조해야 최종 coverage 완료 선언이 가능하다. 이번 worker/raw/apply는 반복하지 않는다.

42. **남은 품질 backlog:** STF/시네 F/T의 runtime 비교 분리와 부족한 T evidence, 독립 치수·배율 표현, selector/AF·MF 조건 소비, accessory weight 기준, Batch007 SEL400F28GM 2,895/2,897g 공식 불일치와 rear filter UNKNOWN을 audit에서 점검한다. 가격/Experience DB는 별도 phase다. 신규 pipeline blocker 0이며 brightness 해석 한계는 해결하지 않았다.

## 파일과 재개 위치

수정: `src/data/cameraProducts.json`, `src/data/ingestion/identity-map.json`, `docs/OBJECTIVE_DB_V04_PROGRESS.md`.

신규:

- `docs/OBJECTIVE_DB_SONY_LENS_PRODUCTION_008.md`
- `docs/OBJECTIVE_DB_STF_BRIGHTNESS_BACKLOG.md`
- `tests/sonyLensProduction008.test.js`
- `src/data/ingestion/sony-e-lenses-production-008.json`
- `src/data/ingestion/batches/production-sony-e-lenses-008.json`
- `src/data/ingestion/staging/production-sony-e-lenses-008/sony-fe-100-f28-stf-gm-oss.json`
- `src/data/ingestion/diffs/production-sony-e-lenses-008.json`
- `src/data/ingestion/approvals/production-sony-e-lenses-008.json`
- `src/data/ingestion/approvals/production-sony-e-lenses-008/approval-9d70e67a4ff1945a0b92de14973edf6b1cd60455d76a54bc2fe183014742340c.json`
- `src/data/ingestion/raw/source-2f331876cefe70a4.json`
- `src/data/ingestion/raw/source-8bf0a91349bdecfd.json`
- `src/data/ingestion/raw/source-34907cff5ee22ffb.json`
- `src/data/ingestion/transactions/production-sony-e-lenses-008/{before,after,evidence,journal}.json` (4개 파일)

[Checkpoint](../src/data/ingestion/sony-e-lenses-production-008.json)은 canonicalized/검증 완료 상태다. 최신 official review 73개 모델 코드, 제품·source·claim 조건, worker 시도별 usage, recommendation inspection, approval/digests 및 테스트 결과를 보존한다. 다음 할 일은 **변경 검토·commit/clean → 별도 coverage audit**이다. 이 보고서는 최종 coverage audit을 대신하지 않는다.
