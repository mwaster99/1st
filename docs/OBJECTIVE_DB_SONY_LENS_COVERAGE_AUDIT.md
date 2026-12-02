# Sony E-Mount 순정 렌즈 Objective DB Coverage Audit

**2026-12-02 한국 공식 단품 카탈로그 기준 70개 중 69개가 production에 등록됐다. SEL814G 1개가 새로 현행으로 확인되어 1차 coverage 완료 선언을 보류한다.** 기존 69개는 identity, 공식 provenance, 승인 이력 및 sealed transaction을 검증했다. 추천의 밝기와 APS-C 커버리지 해석 결함도 재현했다. [Sony Korea 갤러리](https://www.sony.co.kr/lenses/gallery) · [SEL814G Sony Store](https://store.sony.co.kr/product-view/136690815)

Clean `main`의 HEAD, 로컬 `origin/main`, 실제 GitHub main 모두 `86a6411cf31f544924059f00102fb93b40c74918`였다. 기존 inventory와 readiness, field contracts §8, identity-map/vocab, Batch 001~007 및 Pilot 008 보고·checkpoint, STF backlog, ingestion 및 regression을 확인했다. 제품별 이름, 세대 표기, family, canonical ID, transaction ID, 객관 사양 및 이슈는 [날짜가 포함된 감사 snapshot](../src/data/ingestion/sony-e-lenses-coverage-audit-2026-12-02.json)에 기록했다.

## 48항목 결과

| 항목 | 감사 결과 |
| --- | --- |
| 1. 기준일 | 2026-12-02 (KST). 렌더링된 전체 갤러리 캡처는 2026-12-02T00:23:31.685Z. |
| 2. 공식 primary source | [Sony Korea 렌즈 갤러리](https://www.sony.co.kr/lenses/gallery), 선택 SKU와 Sony Store로 예외 모델 재확인. |
| 3. 최신 분모 | 공식 갤러리의 광학 렌즈 단품 기준 출시·현행 70개. 73카드 중 단품 출시 미확인 1개, TC 2개를 별도 분류했다. |
| 4. 이전 69개와 차이 | 카드 모델 코드 집합은 동일하다. SEL814G만 출시 예정에서 현행으로 전환됐다. 기존 현행 제외 0개. |
| 5. Current 전체 identity | Snapshot `products` 70행에 모델 코드, 공식 카드명, family, 세대, canonical ID, production batch, source status를 수록했다. |
| 6. Canonical 매칭 | 69/70. 매칭된 69개는 각각 단일 ID. |
| 7. Production provenance | 69/70. 등록된 69개 모두 exact-model identity evidence 및 production transaction 보유. |
| 8. Missing 제품 | SEL814G · FE 8–14mm F3.5 어안 G 1개. |
| 9. Duplicate identity | 0건. 렌즈 model code, canonical ID, 현행 identity-map을 대조. |
| 10. Wrong identity | 0건. 구형/II 및 GM/G/ZA, 실제 화각·조리개가 다른 제품 모두 독립 처리. 명시적 model null-fill 6개는 모두 원래 ID 유지. |
| 11. 기존 canonical 수량 | 총 264개(바디 165, 렌즈 99). 렌즈 중 Sony 69개와 기타 30개. |
| 12. Known objective leaf | 등록 모델 69개의 10개 지원 사양 경로 기준 **673개**. Identity·가격·schema 밖의 값은 별도. |
| 13. Verified objective leaf | **673개** 모두 보관된 Sony 원문 발췌·정규화 claim·승인·fieldEvidence가 일치한다. 최신 페이지를 다시 연 검사는 표본 및 갤러리에서 직접 확인 가능한 항목으로 한정했다. |
| 14. Evidence 부족 | 기존 known leaf 연결 누락·불일치 0개. 공식 발췌에 포착되지 않은 조건과 실시간 원문 검증 범위는 아래에 명시했다. |
| 15. Source/value conflict | 승격 값 충돌 0건. 공식 원문 미해결 충돌 **1건**, SEL400F28GM 무게 2,895/2,897g. 출시 상태의 표시 차이는 사양 충돌과 별도다. |
| 16. CRITICAL | **1건**, SEL814G 누락. 등록 69개의 중대한 사양/identity/artifact 오류는 발견하지 못했다. |
| 17. SHOULD-FIX | **2개 leaf**, SEL35F14Z 및 SEL2470GM의 OSS null. Sony Electronics의 명시적인 미지원 근거로 후속 승인 가능. |
| 18. ACCEPTABLE UNKNOWN | **15개 leaf**. 지원 사양의 UNKNOWN 17개에서 해결 근거가 확보된 OSS 2개를 뺀 수다. |
| 19. 제품별 UNKNOWN | OSS 9개, 전면 필터 7개, 무게 1개. 아래 목록과 snapshot에 구분했다. |
| 20. Focal/aperture | 단렌즈 36/줌 33. 69개 실제 mm endpoint와 단위, 숫자 max F 및 W/T 순서 정상. 갤러리 이름으로 focal 69개와 max F 67개를 독립 대조했다. SELC1635G와 SEL100400GM의 max F는 공식 사양 발췌를 확인했다. F1.4 표기 문제는 exact-model 공식 대체 근거로 대조했다. |
| 21. FE/APS-C | full-frame 58, APS-C 11. 모두 물리 Sony E. APS-C 환산값 승격 0건. 엔진에 커버리지는 전달되나 후보·화각 계산에 쓰이지 않는다. |
| 22. OSS | true 26 / false 34 / UNKNOWN 9. false는 바디 보정 표기 또는 렌즈 보정 미지원 근거를 확인했다. 이름에서 OSS가 생략됐다는 이유로 false를 채운 사례를 발견하지 못했다. |
| 23. Macro/focus | AF/MF·W/T·selector 조건을 검토했다. SEL100M28GM 1.4× 원본·SEL20TC 2.8×, 한국 사양의 1.4k는 오기 기록. 1,400× 승격 없음. |
| 24. Filter | 후면·슬롯인·기계 외경을 전면 나사산으로 승격한 사례를 발견하지 못했다. SEL100400MC는 전면 95mm, 드롭인 40.5mm를 구분한다. |
| 25. Weight | SEL200600G 2,115g의 탈착 마운트 포함 여부는 미확인. SEL400F28GM null 유지. 후드·캡·구성품 무게는 공식 근거가 있을 때만 조건으로 사용했다. |
| 26. Teleconverter | 공식 모델/바디 조합 및 제한을 claim에서 확인. SEL14TC/SEL20TC는 별도 장비. 배율/조리개 변화는 해당 조합에만 적용. |
| 27. STF F/T | SEL100F28GM F2.8은 canonical. 최대 T5.6, 최소 F20/T22와 STF/APD, 정상·근접 포커스 조건은 공식 provenance에 있다. |
| 28. Cinema F/T | SELC1635G F2.8은 canonical. T3.1과 최소 F22/T25, 시네/PZ 정보는 provenance에 있다. |
| 29. STF 밝기 오류 | 재현됨. A7 IV에서 SEL2470GM2 → SEL100F28GM의 비교는 ‘렌즈 밝기 유지’. F2.8로 같게 보이지만 실제 투과광량 동등성을 판단할 수 없다. |
| 30. Downstream defects | 밝기 지표의 F/T 혼용, 풀프레임 바디에서 APS-C 렌즈의 crop/커버리지 누락. 상세 위험과 우선순위는 아래에 기록했다. |
| 31. Artifact 총수 | **296개**. Raw 155, staging 69, manifest 8, diff 8, approval 16, transaction 32, checkpoint 8. 공용 identity-map/vocab 2개는 별도 확인. |
| 32. Artifact 누락 | 0개. 고아 staging 0개. |
| 33. Digest mismatch | 0건. 각 승인 시점의 config는 해당 sealed 값으로 다시 확인했다. |
| 34. Sealed integrity | 8/8. journal·evidence·before/after·승인·raw/staging/diff digest·live manifest 검사, batch chain 연속성 및 마지막 after=live 검증. |
| 35. Idempotency | 8/8 격리 재현. 각 거래 당시 config와 이미 적용된 after 이미지를 복사해 기존 apply의 no-op 결과 `already-canonicalized / canonicalMatches:true` 확인. before→after와 after→after 순수 replay도 8/8. 실제 저장소의 production apply는 0건. |
| 36. Canonical count/hash | 전후 165/99/264 및 SHA-256 `7123f9c84f001269e292d9f4269623ce8fdadf083b6f50e55f631869c3bc6da5` 동일. |
| 37. 전체 tests | `pnpm test` **533/533**. 신규 감사 회귀 3개 포함. |
| 38. Objective tests | **506/506**. 카탈로그·coverage·ingestion·production, 추천 엔진 두 suite 제외. |
| 39. Sony lens tests | **151/151**. Sony lens production/readiness/coverage 및 lens contracts. |
| 40. 기존 body/brand tests | **248/248**. Sony body 감사 2개와 나머지 브랜드 회귀 246개. |
| 41. Canonical validation | 정식 `validateCanonical` 통과. Batch 001~008의 sealed after도 당시 vocab으로 검증했다. |
| 42. Build/node/diff | `pnpm build`, 신규 JS `node --check`, `git diff --check` 통과. Vite의 기존 500kB chunk 크기 경고는 남았다. |
| 43. Git 상태 | `main`에서 진행 문서 수정 1개 및 보고서·snapshot·회귀 신규 3개. 미커밋, push 없음. |
| 44. Corrective batch | 필요. SEL814G의 별도 신규 production과 소수 OSS provenance 보강을 독립 승인으로 처리한다. |
| 45. 최종 판정 | **감사 수행 완료, 1차 coverage 완료 선언 보류**. 출시 현행 누락 1건이 완료 조건을 막는다. |
| 46. Data 품질 backlog | SEL814G, OSS 확정 2건, SEL28702 한국 키트/단품 범위, 400mm 무게 기준, 조건 있는 사양의 소비 구조. |
| 47. 추천 엔진 우선순위 | P1 밝기 F/T 구분 및 APS-C 커버리지와 실제 촬영 영역 비교. 포커스·무게 조건 표시는 후속. |
| 48. 다음 제조사 | 인벤토리와 계약 사전 검토를 시작할 수 있다. Sony 1차 완료를 전제로 다음 브랜드 production에 넘기려면 SEL814G 별도 적용과 현행 재대조가 필요하다. |

## 분모 판정과 출처

- **SEL814G**는 라이브 갤러리와 선택 SKU에 정식 판매가가 표시됐고, 공식 스토어의 동일 모델 상품에 배송과 구매 조작이 노출됐다. 일부 검색 인덱스의 이전 ‘곧 공개’ 표기와 달리 현재 공식 판매 목록에서 확인됐다. 재고량이나 출시일은 추정하지 않았다. [선택 SKU](https://www.sony.co.kr/electronics/e-mount-lenses/sel814g?sku=sel814gb.syx) · [Sony Store](https://store.sony.co.kr/product-view/136690815)
- **SEL28702**는 라이브 한국 갤러리와 선택 SKU 가격 미정, 공식 사양 페이지의 단품 출시 예정 표기를 확인했다. Sony Korea 지원에는 α7 V `ILCE-7M5M`의 키트 구성품으로 명시되고 국가별 구성 차이가 안내된다. 이번 공식 단품 렌즈 분모에서 보류한다. 키트 구성까지 포함하는 범위라면 후보는 71개이며 현행으로 확인 가능한 독립 판매와 별도 추적한다. 실제 물리 마운트는 Sony E이며 제품 페이지 URL의 `a-mount-lenses` 분류와 다르다. [선택 SKU](https://www.sony.co.kr/electronics/a-mount-lenses/sel28702?sku=sel28702.amea) · [공식 렌즈 사양](https://www.sony.co.kr/electronics/a-mount-lenses/sel28702/specifications) · [Sony Korea 키트 사양](https://www.sony.co.kr/electronics/support/e-mount-body-ilce-7-series/ilce-7m5m/specifications)
- 갤러리의 SEL14TC·SEL20TC는 광학 배율을 바꾸는 어댑터 범주이며 렌즈 분모 밖이다. 갤러리에서 추가 adapter, 서드파티, A-mount, 명시적 단종/아카이브 카드는 확인되지 않았다. 이 판정의 지역과 채널은 한국 공식 렌즈 카탈로그다. [마운트 어댑터](https://www.sony.co.kr/lenses/mount-adaptors)

## 증거 범위와 사양 판정

전수 검사는 각 모델의 보존된 공식 source 155개(KR 141, US 10, GB 2, CA 1, AP 1), 정확한 모델 귀속과 실제 UTC accessedAt, raw evidenceRef 및 행, 정규화 claim 741개(known 722, UNKNOWN 19), 승인 및 canonical fieldEvidence를 연결했다. 제품별 recorded maximum magnification, D×L, 최소 조리개, 해당 AF/MF·W/T·TC, 필터·무게 측정 조건은 claim metadata로 검사했다. 배율·치수·최소 조리개의 독립 canonical leaf는 현재 계약에서 지원하지 않으므로 673개 집계 밖이다. 현재 Sony 원문은 분모와 카드로 검증 가능한 항목을 전수 확인하고, 개별 사양 페이지는 미해결 OSS·특수 렌즈·표기 차이 중심으로 표본 대조했다. 접속이 실패한 일부 한국 사양은 sealed 공식 발췌 및 접근 가능한 Sony 공식 교차 자료를 사용했다.

| 대상 | 주요 판정 |
| --- | --- |
| OSS 9개 UNKNOWN | SEL35F14Z·SEL2470GM은 공식 명시 근거를 찾았으므로 SHOULD-FIX. SEL55F18Z, SEL28F20, SEL50F18F, SEL85F14GM, SEL35F28Z, SEL20F28, SEL24F18Z는 확인한 공식 사양에서 미지원/지원 근거가 충분하지 않아 보류. [35mm ZA](https://electronics.sony.com/imaging/lenses/full-frame-e-mount/p/sel35f14z) · [24–70mm GM](https://electronics.sony.com/imaging/lenses/all-e-mount/p/sel2470gm) |
| 초광각 필터 | SEL14F18GM 및 SEL1224GM은 후면 필터 조건을 보존한다. SEL1224G는 수치화 가능한 전면 구경 미확인. 세 모델의 전면 leaf는 null. [Sony 14mm 사양](https://www.sony.co.kr/lenses/products/sel14f18gm/spec) · [Sony 12–24mm GM](https://www.sony.co.kr/lenses/products/sel1224gm) |
| 특수 필터 | SEL300F28GM·SEL400F28GM·SEL600F40GM의 40.5mm는 슬롯인/드롭인, SELC1635G의 114mm는 기계 외경으로 전면 filterMm은 null. SEL100400MC의 공식 전면 95mm와 별도 드롭인 40.5mm는 유지. [Sony Pro 시네 사양](https://pro.sony/en_GB/products/camera-lenses/selc1635g) |
| 무게 | SEL400F28GM 2,895g(현행 사양)과 2,897g(2018 한국 출시 자료)은 동일한 구성인지 확인되지 않아 null. SEL200600G는 2,115g 공표값과 탈착 마운트 존재까지만 확인. SEL300F28GM 1,470g 마운트 제외, SEL600F40GM 3,040g 마운트 포함, SEL100400MC 1,840g 발 포함, SEL400F45GM 994g 및 SEL600F63GM 995g 발 제외 조건을 보존했다. [400mm 공식 사양](https://www.sony.com/en-bh/electronics/camera-lenses/sel400f28gm/specifications) · [2018 발표](https://www.sony.co.kr/handler/DisplayNewsList-Detail?BBSTYPESEQ=112&noticeNo=29875) · [200–600mm 공식 자료](https://electronics.sony.com/imaging/lenses/all-e-mount/p/sel200600g) |
| 근접·매크로 | SEL100400 최단 1.13m W / 0.86m T, SEL100M28GM 0.26m·1.4×(SEL20TC 2.8×), SEL30M35 센서면 기준 0.095m와 렌즈 앞 작동거리 0.024m를 구분한다. 30mm·50mm·90mm의 1:1은 1×이다. [100–400mm 사양](https://www.sony.co.kr/electronics/e-mount-lenses/sel100400/specifications) · [100mm Macro 사양](https://www.sony.com/electronics/support/lenses-e-mount-lenses/sel100m28gm/specifications) |
| STF 및 시네 조리개 | SEL100F28GM 일반 범위 0.85m/0.14×, 근접 0.57m/0.25×. F2.8은 광학적 구경이며 T5.6은 투과 기준이다. SELC1635G의 T3.1도 F2.8과 별개로 보존된다. [STF 사양](https://www.sony.com/electronics/support/e-mount-body-sel-lenses/sel100f28gm/specifications) · [시네 사양](https://www.sony.com/electronics/support/lenses-e-mount-lenses/selc1635g/specifications) |

과거 공식 표기 이상도 구분했다. SEL70200G의 한국 표 8.40kg는 동일 모델 미국 840g(삼각대 마운트 제외), SEL24240 혼재 단위는 0.50–0.80m, SEL1625G의 0.79m 본문 표기는 AF 망원 0.79ft(0.24m)와 MF 망원 0.22m로 대조했다. 이 값들은 이미 공식 교차 근거로 처리된 사례라 현재 미해결 무게 충돌 수에 포함하지 않았다. [Batch 005 출처 기록](OBJECTIVE_DB_SONY_LENS_PRODUCTION_005.md) · [Batch 006 출처 기록](OBJECTIVE_DB_SONY_LENS_PRODUCTION_006.md)

## 추천 해석과 후속 작업

1. **P1 밝기와 노출**. A7 IV의 보유 24–70mm GM II에서 STF와 시네 후보 비교를 각각 실행했다. `compareLens`는 F-number가 같아 두 모델 모두 밝기 유지로 반환했다. STF T5.6을 보지 않아 노출에 민감한 렌즈 선택을 오도할 수 있다. `evaluateScenario`의 aperture 저하 감점에도 투과광량 손실이 반영되지 않는다. 저조도 목표 자체는 UNKNOWN이다. 후속 작업에서 기하학적 조리개와 검증된 T-stop 비교를 분리하고 누락값은 UNKNOWN으로 유지한다. [기존 재현·수정 계획](OBJECTIVE_DB_STF_BRIGHTNESS_BACKLOG.md)
2. **P1 촬영 영역**. A7 IV에 APS-C의 SEL1655G가 같은 마운트의 일반 후보로 들어가는 것을 재현했다. `generateLensCandidates`는 mount를 비교하고 `equivalentFocal`은 body sensor crop으로 계산한다. APS-C 촬영 모드나 비네팅 제약을 표시하지 않아 실제 화각과 조합 적합도를 잘못 비교할 수 있다. 광학 데이터는 정확하며, 실제 사용 촬영 영역 판정을 후보·비교에 연결하는 작업이 필요하다.
3. **Corrective batch**. SEL814G는 공식 제품/사양/스토어로 identity를 검증한 뒤 actual 8–14mm, F3.5, E-mount full-frame, 어안 투영 및 필터 구조를 기존 계약에 맞춰 수집한다. 어안의 화각은 일반 직선 투영 렌즈의 mm에서 추정하지 않는다. 기존 69개 재등록 없이 별도 reviewed diff로 승인한다. OSS 확정 2개는 기존 ID 유지와 null-fill 검토를 거친다. 현행 분모와 SEL28702 공식 한국 키트/단품 상태를 재확인한 뒤 최종 coverage를 판정한다. 기존 body·lens, 추천/UI, 가격 및 Experience DB는 감사 범위에서 읽기 전용이었다.
