# STF 투과광량과 추천 비교 후속 과제

상태는 **미해결**이다. Sony SEL100F28GM의 F2.8은 기존 maximum F-number 계약에 맞는다. 제조사가 노출 기준으로 명시한 T5.6은 공식 provenance에 보존했으며, 현 추천 소비 경로는 이 정보를 사용하지 않는다. Pilot 008에서 실제 후보 노출과 비교 결과를 재현했다. [Sony 한국 사양](https://www.sony.co.kr/electronics/camera-lenses/sel100f28gm/specifications) · [Sony 제품의 F/T 설명](https://www.sony.co.kr/electronics/camera-lenses/sel100f28gm)

| 경로 | 현재 동작과 영향 |
| --- | --- |
| [CATALOG_LENSES](/Users/yeogkyoungmin/1st/src/cameraCatalog.js:25) → CAMERA_LENSES | Canonical specs를 펼친다. F-number는 런타임 aperture에 들어가지만 raw claim의 T-stop/APD 조건은 펼치지 않는다. |
| [generateLensCandidates](/Users/yeogkyoungmin/1st/src/cameraScenarioEngine.js:47) | 같은 Sony E 마운트 후보에 STF가 실제 포함된다. 가격 미확인만으로 생성 단계에서 제외되지 않는다. 현재 데이터 미사용이라고 판단할 수 없다. |
| [compareLens](/Users/yeogkyoungmin/1st/src/cameraComparisons.js:105) | F-number 양 끝만 비교한다. 일반 F2.8 → STF F2.8은 '렌즈 밝기 유지', 일반 F4 → STF F2.8은 '개선'이다. F-number 비교 자체와 실제 투과광량 비교의 의미가 다르다. 정상 렌즈의 T-stop을 확보하지 않은 상태에서 정확한 노출 차이를 산정할 수 없다. |
| [evaluateScenario](/Users/yeogkyoungmin/1st/src/cameraScenarioEngine.js:167) | aperture 저하를 tradeoff로 넣고 218행에서 strength에 따른 penalty를 계산한다. 현재 hypothetical STF T-stop만 5.6에서 2.8로 바꿔도 점수가 같다. 전송광량 손해를 반영할 정보가 빠져 있다. |
| [compareCapability](/Users/yeogkyoungmin/1st/src/cameraComparisons.js:42) | 명시적 lowLight 목표는 fallback UNKNOWN이다. F2.8로 이 목표에 저조도 향상 점수를 직접 부여하는 경로는 확인되지 않았다. |
| [rankFirstPurchaseSystems](/Users/yeogkyoungmin/1st/src/firstPurchaseEngine.js:35) | 기본은 curated 5개 구성이며 STF는 기본 렌즈가 아니다. 보유 렌즈 경로는 역할 태그·photo/video 참고점수와 무게를 사용한다. 신규 STF의 roles/photoScore/videoScore는 null이다. F-number 기반 인물·배경 흐림 점수식은 없다. |
| [collectChanges / ChangeGroup](/Users/yeogkyoungmin/1st/src/CameraUpgradeSystemDiagnosis.jsx:75) | 비교 row의 '렌즈 밝기'와 상태·요약을 표시한다. 현재 F2.8 표시는 투과량 동등성으로 읽힐 수 있다. |

판정은 F-number의 광학적 구경 저장에는 **B**, 밝기 대리 지표에는 **C**, T-stop을 무시한 현 비교 표현에는 **D**다. 저조도 목표 점수는 UNKNOWN으로 남아 있으므로 저조도 scoring 전체가 이미 T-stop을 잘못 계산한다고 확장해서 판단하지 않는다. 인물용 적합도나 보케 품질도 F2.8만으로 수치화하지 않는다.

후속 구현은 다음 순서로 제안한다.

1. 최대 F-number와 검증된 최대 T-stop을 런타임에 별도로 전달하는 최소 계약을 검토한다. 필요하다면 선택적 T-stop leaf를 field contract·vocab·공통 validator에 추가하고 ingestion으로 승격한다. 기존 데이터의 missing/null은 UNKNOWN, F-number에서 T-stop 자동 생성은 금지한다. 과거 sealed transaction은 재작성하지 않는다.
2. compareLens에서 기하학적 조리개 비교와 노출/투과 비교를 별개 지표로 만든다. 노출 비교는 양쪽 모두 검증된 T-stop이 있을 때만 가능하다. 한쪽이 누락되면 UNKNOWN이며 F-number로 보충하지 않는다. STF/APD는 공식 정성 설명을 함께 전달한다.
3. evaluateScenario의 저조도 목표 및 tradeoff 계산이 위 지표를 올바르게 사용하는지 검증한다. 노출 정보 UNKNOWN이 개선 가산점이나 근거 없는 저하 penalty로 바뀌지 않게 한다. 기하학적 구경과 노출 수치를 함께 더해 중복 채점하지 않는다.
4. 결과 표시에서 F와 T의 의미를 구분하고 정상·근접 초점 범위의 조건도 보여준다. 시네 SELC1635G의 F2.8/T3.1도 같은 기준으로 확인한다.
5. 일반 렌즈끼리, 일반/STF, 일반/시네, 양쪽 또는 한쪽 T 누락, APD 정성 정보, full-frame/APS-C 및 legacy 입력을 회귀 검증한다. Pilot 008의 '현재 한계 재현' 테스트와 preflight 진단 테스트는 수정된 동작에 맞춰 갱신하되 원본 F/T 및 provenance 검증은 유지한다.

이 문서는 후속 구현 계획이다. Pilot 008은 정확한 Objective DB 저장과 현재 추천 해석의 한계를 각각 기록했다. [Pilot 008 보고서](OBJECTIVE_DB_SONY_LENS_PRODUCTION_008.md)
