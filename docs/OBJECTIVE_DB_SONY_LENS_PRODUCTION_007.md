# Sony E-Mount 렌즈 Production Batch 007

승인된 특수 렌즈 10개를 단일 atomic transaction으로 신규 등록했다. Canonical은 **165 바디 / 98 렌즈 / 263 전체**, Sony Korea 현행은 **68/69 완료**다. STF SEL100F28GM 1개가 후속 pilot 대상으로 남았다.

1. 실제 대상 — SEL100400MC, SEL100M28GM, SEL300F28GM, SELC1635G, SEL600F40GM, SEL400F28GM, SEL30M35, SEL50M28, SEL400F45GM, SEL600F63GM.
2. 신규 10개, 기존 보강 0개. Fresh canonical 및 identity-map에 동일 ID·모델·이름/별칭 충돌이 없음을 확인했다.
3. 적용 보류 — 대상 10개 모두 처리. SEL100F28GM은 사전 확정된 별도 STF pilot이다.
4. Canonical 바디/렌즈/전체 — 165/88/253 → 165/98/263.
5. Sony 현행 완료/미처리 — 58/69, 잔여 11 → 68/69, 잔여 1.
6. 제품별 실제 focal mm와 최대 F-number — 아래 표. Prime 양 끝은 동일하며 TC/APS-C 환산값을 넣지 않았다.
7. F/T — SELC1635G는 최대 T3.1(F2.8), 최소 T25(F22). Canonical 양 끝에 F2.8을 저장하고 T3.1·T25·최소 F22 및 transmission 의미는 claim conditions에 보존했다. 현재 밝기 비교가 T-stop을 소비하지 않는 한계는 후속 품질 개선 항목이다. [Sony 시네 사양](https://www.sony.co.kr/electronics/support/lenses-e-mount-lenses/selc1635g/specifications)
8. Coverage — SEL30M35는 APS-C, 나머지 9개는 full-frame. 물리 마운트는 모두 Sony E.
9. OSS — 있음 7개, 없음 3개(시네, 30mm Macro, 50mm Macro). 30mm의 한국 표 누락은 Sony Electronics의 명시적 부재로 교차 검증했다. Body IBIS와 조합 성능을 렌즈 수치로 추가하지 않았다. [Sony 30mm Macro](https://electronics.sony.com/imaging/lenses/aps-c-e-mount/p/sel30m35)
10. Macro — SEL100M28GM은 원본 1.4×, SEL30M35·SEL50M28은 1:1=1×. 배율은 현재 canonical leaf가 없어 원문·조건에 보존했다. 1:2=0.5×라는 비율 의미를 함께 기록했다.
11. 1.4k — 한국 spec의 오기는 파싱하지 않았다. 제품 본문, Sony USA 및 Asia 공식 표의 ratio (X)=1.4와 교차 확인했다. SEL20TC의 2.8×는 구성 조건에만 보존했다. [Sony USA](https://www.sony.com/electronics/support/lenses-e-mount-lenses/sel100m28gm/specifications) · [Sony Asia](https://www.sony-asia.com/electronics/camera-lenses/sel100m28gm/specifications)
12. 최소거리 — 아래 표와 각 minFocusConditions 참조. SEL100400MC는 0.64–1.5m 범위의 하한 0.64m를 범위와 함께 저장했다. 30mm Macro의 0.095m 초점거리와 전면 기준 0.024m 작동거리를 구분했다. AF/MF별 미공개 조건은 추정하지 않았다.
13. TC — 공식 1.4×·2× 모두 지원 7개. 시네는 사양표 대시이며 목록 미등재. 30/50mm Macro는 개별 TC 행이 없어 UNKNOWN. 400mm F2.8의 TC 최대 F4/F5.6, 600mm F4의 F5.6/F8 및 100mm Macro 2.8×는 원본 사양과 구분했다. 600mm F6.3+ILCE-9+SEL20TC의 위상차 AF는 바디 5.00 이상, 400mm F4.5+ILCE-6300+SEL20TC의 F64 초과 가이드 표시 제한, 100mm Macro+ILCE-5100의 AF-C/EXIF 제한을 개별 source 조건에 남겼다. [Sony 1.4× 목록](https://support.d-imaging.sony.co.jp/www/cscs/accessories/compatibility.php?area=us&cat=8&lang=en&mdl=SEL14TC) · [Sony 2× 목록](https://support.d-imaging.sony.co.jp/www/cscs/accessories/compatibility.php?area=us&cat=8&lang=en&mdl=SEL20TC)
14. 필터 — SEL100400MC의 전면 95mm와 드롭인 40.5mm를 구분했다. 300mm F2.8, 600mm F4, 400mm F2.8은 rear/slot-in 40.5mm만 문서화되어 숫자 front 후보를 UNKNOWN으로 두었다. 시네 필터도 UNKNOWN이며 114mm 기계 외경을 thread 값으로 옮기지 않았다. [Sony 100–400 사양](https://www.sony.co.kr/electronics/support/lenses-e-mount-lenses/sel100400mc/specifications) · [Sony Pro 시네](https://pro.sony/en_GB/products/camera-lenses/selc1635g)
15. 크기·무게 — 아래 표. 100400MC 1840g은 발 포함, 300F28 1470g은 마운트 제외, 600F40 3040g은 마운트 포함, 신형 400F45 994g·600F63 995g은 발 제외다. 시네 1390g은 Sony Korea 공표값이며 서보·후드 포함 조건은 미공개다. Sony Pro의 TBD는 값 미정이며 KR 값과 숫자 충돌로 처리하지 않았다. D×L은 지역별 원문과 함께 조건에 보존했다.
16. SEL400F28GM 무게 — 현재 KR·US 2895g, 2018-09-05 KR 출시 자료 2897g. 측정 구성·개정 원인에 대한 공식 설명을 찾지 못해 UNKNOWN으로 유지했다. 현재 공표값 우선만으로 차이를 해소했다고 보지 않았으며 두 숫자·출처·문서 날짜를 raw 조건에 모두 남겼다. [현재 사양](https://www.sony.co.kr/electronics/support/lenses-e-mount-lenses/sel400f28gm/specifications) · [2018년 보도자료](https://www.sony.co.kr/handler/DisplayNewsList-Detail?BBSTYPESEQ=112&noticeNo=29875)
17. UNKNOWN — 고유 경로 5개(후면 전용/미공개 필터 4, 무게 1). 무게의 공식 source 차이 1건이 unresolved다. Known claim 값 충돌은 0건이며 미해결 무게를 숫자로 승격하면 CONFLICTING_CLAIM_VALUES가 발생하는 회귀도 통과했다.
18. 공식 source — raw 30개, 제품별 2–5개. 전부 각 제품 canonical sources에 연결됐다. 공유 TC 목록 2개는 별도 참조 근거로 기록했다.
19. Verified fieldEvidence — 95개 고유 leaf. 전체 claim 126개에 multi-source 중복 및 UNKNOWN 관찰이 포함된다. Macro 배율·T-stop·치수는 새로운 leaf로 추가하지 않고 해당 claim conditions에 보존했다.
20. Worker — 제품별 task 10개, 실제 API 11회, 성공 응답 10개.
21. 제품별 input/output/total token — 아래 표. 채택 시도와 실패 기록도 체크포인트에 보존했다.
22. Worker 확인된 합계 — 입력 11,489 / 출력 5,172 / 합계 16,661. Timeout 1건의 usage가 반환되지 않아 실제 전체 합계는 미확인이다. 0으로 계산하거나 추정하지 않았다.
23. Retry/failure — SEL400F45GM 첫 호출 TIMEOUT 1건을 공용 ledger에서 확인했다. 동일 task ID의 2차 호출이 성공했다. 재시도 1회이며 다른 제품은 1회씩 성공했다.
24. 직접 판단·보정 — Worker가 1840g과 1,840g(발 포함)을 충돌로 본 오류, 고정 F4.5의 tele 값을 null로 둔 오류, 300mm의 슬롯인 40.5mm를 front 후보로 낸 응답을 교정했다. 배율·AF/MF·TC·F/T·무게 기준 경고는 공식 원문과 대조해 채택했다. 소스 범위와 100개 leaf를 직접 검토했으며 사용자 추가 판단 0회다.
25. Normalization — 새 실패 없음. 1.4k, T/F 혼합 문자열, front/rear 필터, 2895/2897g은 main이 공식 의미를 검토해 raw number/UNKNOWN 및 조건으로 구조화했다. 기존 normalizer에 새로운 추정 변환을 넣지 않았다.
26. 신규 schema blocker — 없음. Macro·PZ·TC·필터 방식·T-stop의 소비 표현은 후속 backlog다.
27. 실제 UTC accessedAt — 2026-11-20T03:16:23.551Z ~ 2026-11-20T03:17:15.775Z. raw-helper에 실제 조회 timestamp를 명시하고 그대로 보존했다.
28. Atomic transaction — 10개를 한 번에 canonicalized. 승인 diff digest 5b4938f18949c64642b0f3c0e19389ad57008c9e57e5d4c277c4c9d9688c3de6.
29. 실제 재적용 — already-canonicalized / canonicalMatches: true. After SHA-256 6636ec058062c045169deb3db11a103701a6ea9c4a13cc258f64a2ab1761c166.
30. Sealed 무결성 — baseline ae11bbcfe1245bc0ba75477af14641ffdffd3a99의 기존 데이터·ingestion·계약 및 관련 코드 1,011개 파일이 해시 일치. Identity-map은 기존 entries 뒤에 10개만 append. 거래 before는 baseline canonical 해시, after는 현재 canonical 바이트와 일치. 기존 165개 바디와 88개 렌즈·가격은 모두 동일하다.
31. 전체 테스트 — 523/523.
32. Objective/production/catalog/coverage — 496/496.
33. Sony 렌즈 및 계약 회귀 — 141/141 (Batch 007 신규 7개 포함).
34. 기존 바디/브랜드 — 246/246.
35. Canonical validation — 통과. 수량 165/98/263.
36. pnpm build, 변경 JS node --check, git diff --check 통과. 기존 번들 크기 경고가 표시됐다.
37. Git — main, 기존 파일 3개 수정(canonical, identity-map, 진행 문서), 신규 Batch 007 보고/체크포인트/증거/회귀 파일 51개 미추적. commit/push 0회. Worker 입력 임시 파일 10개 삭제.
38. STF — SEL100F28GM 별도 pilot 준비. F2.8/T5.6과 정상·근접 focus 범위의 소비 의미를 확인한 뒤 승인할 단계다. 현 소비 경로가 투과율을 반영하지 못하면 aperture UNKNOWN 후보를 먼저 검토한다.
39. 최신 분모 — 2026-11-20 Sony Korea 73카드에서 upcoming SEL814G·SEL28702와 TC SEL14TC·SEL20TC를 제외한 69개. 사전 검토 대비 모델·상태 증감 0개. 카탈로그 현행 기준이다. [Sony 공식 갤러리](https://www.sony.co.kr/lenses/gallery)
40. 100% coverage까지 — Batch 007 변경을 검토·커밋한 clean tree에서 STF pilot, 이후 Sony 렌즈 전체 fresh inventory/provenance coverage audit. 가격·미지원 feature 표현은 별도 후속 단계다.

## 제품별 사양

| 모델 | 실제 mm | 최대 F W/T | coverage | OSS | 최단거리 m | 원본 배율 | front 필터 mm | D×L mm | 무게 g | source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [SEL100400MC](https://www.sony.co.kr/electronics/camera-lenses/sel100400mc) | 100–400 | F4.5 / F4.5 | full-frame | 있음 | 0.64 | 0.25× | 95 | 119.8 × 328 | 1840 | 3 |
| [SEL100M28GM](https://www.sony.co.kr/electronics/camera-lenses/sel100m28gm) | 100 | F2.8 / F2.8 | full-frame | 있음 | 0.26 | 1.4× | 67 | 81.4 × 147.9 | 646 | 5 |
| [SEL300F28GM](https://www.sony.co.kr/lenses/products/sel300f28gm) | 300 | F2.8 / F2.8 | full-frame | 있음 | 2 | 0.16× | UNKNOWN | 124 × 265 | 1470 | 2 |
| [SELC1635G](https://www.sony.co.kr/electronics/camera-lenses/selc1635g) | 16–35 | F2.8 / F2.8 | full-frame | 없음 | 0.28 | 0.19× | UNKNOWN | 118.5 × 147 | 1390 | 3 |
| [SEL600F40GM](https://www.sony.co.kr/electronics/camera-lenses/sel600f40gm) | 600 | F4 / F4 | full-frame | 있음 | 4.5 | 0.14× | UNKNOWN | 163.6 × 449 | 3040 | 2 |
| [SEL400F28GM](https://www.sony.co.kr/electronics/camera-lenses/sel400f28gm) | 400 | F2.8 / F2.8 | full-frame | 있음 | 2.7 | 0.16× | UNKNOWN | 158.1 × 359 | UNKNOWN | 4 |
| [SEL30M35](https://www.sony.co.kr/electronics/camera-lenses/sel30m35) | 30 | F3.5 / F3.5 | APS-C | 없음 | 0.095 | 1× | 49 | 62 × 55.5 | 138 | 3 |
| [SEL50M28](https://www.sony.co.kr/electronics/camera-lenses/sel50m28) | 50 | F2.8 / F2.8 | full-frame | 없음 | 0.16 | 1× | 55 | 70.8 × 71 | 236 | 2 |
| [SEL400F45GM](https://www.sony.co.kr/electronics/e-mount-lenses/sel400f45gm) | 400 | F4.5 / F4.5 | full-frame | 있음 | 2.5 | 0.18× | 95 | 108 × 242 | 994 | 3 |
| [SEL600F63GM](https://www.sony.co.kr/electronics/e-mount-lenses/sel600f63gm) | 600 | F6.3 / F6.3 | full-frame | 있음 | 2.5 | 0.25× | 95 | 108 × 263 | 995 | 3 |

## Worker 사용량

| 모델 | API 횟수 | 입력 | 출력 | 합계 | 채택 시도 |
| --- | ---: | ---: | ---: | ---: | ---: |
| SEL100400MC | 1 | 1154 | 559 | 1713 | 1 |
| SEL100M28GM | 1 | 1416 | 526 | 1942 | 1 |
| SEL300F28GM | 1 | 1011 | 579 | 1590 | 1 |
| SELC1635G | 1 | 1155 | 589 | 1744 | 1 |
| SEL600F40GM | 1 | 1056 | 518 | 1574 | 1 |
| SEL400F28GM | 1 | 1295 | 515 | 1810 | 1 |
| SEL30M35 | 1 | 1070 | 437 | 1507 | 1 |
| SEL50M28 | 1 | 974 | 366 | 1340 | 1 |
| SEL400F45GM | 2 | 1173 + 미확인 | 597 + 미확인 | 1770 + 미확인 | 2 |
| SEL600F63GM | 1 | 1185 | 486 | 1671 | 1 |

재개 위치와 제품별 모든 출처 및 worker 결과는 [Batch 007 체크포인트](../src/data/ingestion/sony-e-lenses-production-007.json)에 기록했다.
