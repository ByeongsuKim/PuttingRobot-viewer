// 새 로봇 세 대(Rapier·Havok·Jolt)의 구입 하드웨어 대략 가격. 원, VAT 포함, 2026-12-21 조회.
// 부품 id → { item: 고른 상품, price: 단가, shop, url, approx: 어림값인지, note }
// 쇼핑몰 순서는 나무 퍼팅 로봇과 같음: 디바이스마트 우선 → 아이씨뱅큐 → 엘레파츠.
// 디바이스마트에 없는 기구 부품(알루미늄 프로파일, 리니어 가이드, 베어링 등)은 국내 쇼핑몰 시세로 어림하고 네이버쇼핑 검색으로 잇습니다.
// 알루미늄 프로파일은 절단 주문 기준 2020 약 7원/mm, 2040 약 12원/mm 로 어림했습니다.
// 해외 상품은 1달러 약 1,450원으로 바꾸고 배송비를 조금 더했습니다.

const DM = no => ['디바이스마트', `https://www.devicemart.co.kr/goods/view?no=${no}`];
const IC = c => ['아이씨뱅큐', `https://www.icbanq.com/${c}`];
const NV = kw => ['네이버쇼핑 검색', `https://search.shopping.naver.com/search/all?query=${encodeURIComponent(kw)}`];
const H = (item, price, [shop, url], approx = false, note = '') => ({ item, price, shop, url, approx, note });
const MM2020 = 7, MM2040 = 12;
const prof = (kind, mm, extra = '') => H(`알루미늄 프로파일 ${kind} ${mm} mm 절단${extra}`, Math.round(mm * (kind === '2040' ? MM2040 : MM2020) / 10) * 10,
  NV(`알루미늄 프로파일 ${kind} 절단`), true, '절단 길이별 시세로 어림');

// 세 로봇이 같이 쓰는 전원·제어 부품 (나무 퍼팅 로봇에서 조사한 상품과 같음)
const COMMON = {
  powerbank: H('Coms PD PPS 100W 보조배터리 20000mAh [UB459]', 80080, DM(15815126), false, '20V 출력 확인. 더 싸게: 아이씨뱅큐 엑티몬 PD65W 49,940원'),
  pd_trigger: H('USB C PD 트리거 모듈 20V [HPRO-0010]', 3520, DM(14993956), false, '디바이스마트 품절, 입고 확인'),
  buck: H('XL4015 강하형 DC-DC 5A 가변 [SZH-PWSD-009]', 1650, DM(1321141)),
  estop: H('(PP-B275) 보호커버박스 일체형 비상정지스위치 (2B)', 36960, IC('P019041521'), false, '반품 불가 상품'),
  wires_power: H('USB-C PD 100W 케이블 6,050원 + 18AWG 전원 케이블 키트 17,600원 + 퓨즈 홀더·퓨즈 약 3,000원', 26650, DM(15816280), true, '세 가지를 합친 값'),
  mcu: H('Arduino UNO R4 WiFi (정품)', 42130, DM(15088648), false, '재고 확인. 호환 보드 [CMODULE-37] 20,900원'),
  lidar: H('TF Luna (UART·I2C 겸용)', 41836, IC('P013974134'), false, '디바이스마트는 176,000원 (구매대행)'),
  ball_sensor: H('GY-530 VL53L0X 레이저 거리 센서 모듈 [VLT-DPX001]', 4620, DM(15960779)),
  wires_signal: H('점퍼 케이블 40pcs 3,080원 + 4심 실드 케이블 1 m 2,860원 + 스파이럴 튜브 약 2,000원', 7940, IC('P007324313'), true, '세 가지를 합친 값'),
  aim_encoder: H('Adafruit AS5600 Magnetic Angle Sensor [ada-6357] + 6 mm 자석', 11880, DM(15818966), false, '자석이 들어 있는지 확인'),
  angle_sensor: H('Adafruit AS5600 Magnetic Angle Sensor [ada-6357] + 6 mm 자석', 11880, DM(15818966), false, '자석이 들어 있는지 확인'),
  brackets: H('2020·2040 L 브래킷 20개 + M5 T 너트·볼트 세트', 15000, NV('2020 코너 브래킷 T너트 세트'), true),
};

export const PRICES_RAPIER = {
  ...COMMON,
  base_rail: prof('2020', 620),
  base_cross: prof('2020', 460),
  feet: H('수평 조절 발 M6 (고무 바닥)', 1000, NV('수평조절발 M6'), true),
  uprights: prof('2020', 420),
  top_frame: H('알루미늄 프로파일 2020 620 mm 2개 + 460 mm 2개 (한 개 평균)', 3780, NV('알루미늄 프로파일 2020 절단'), true, '절단 길이별 시세로 어림'),
  center_beam: prof('2040', 460),
  turntable: H('레이지수잔 베어링 150 mm', 5000, NV('레이지수잔 베어링 150mm'), true),
  aim_pulley: H('GT2 120T 풀리 (구멍 12 mm)', 15000, NV('GT2 풀리 120T'), true),
  striker_beam: prof('2040', 460),
  linear_rail: H('MGN12 레일 400 mm + MGN12H 블록', 30000, NV('MGN12H 400mm'), true),
  drive_motor: H('Makerbase SERVO42D CAN MT 스텝 모터 드라이버', 69300, DM(15775533), false, '모터가 들어 있는 구성인지 확인 (MB 51,700원은 보드만일 수 있음)'),
  belt: H('GT2 6 mm 벨트 1 m + 40T 풀리 + 40T 아이들러 + 벨트 클램프', 15000, NV('GT2 40T 풀리 아이들러'), true),
  home_switch: H('마이크로 스위치 롤러 레버', 1000, NV('마이크로 스위치 롤러 레버'), true),
  aim_motor: H('NEMA17 스텝모터 34 mm + GT2 20T 풀리', 13000, NV('NEMA17 34mm 스텝모터'), true),
  aim_belt: H('GT2 6 mm 닫힌 벨트 400 mm', 3000, NV('GT2 폐쇄형 벨트 400mm'), true),
};

export function golferPrices(par) {
  const P = {
    ...COMMON,
    arc_rack: H('휘어지는 나일론 기어 랙 모듈 1, 약 340 mm', 8000, NV('플렉시블 기어랙 모듈1'), true),
    rail_pads: H('고무 패드 지름 40 mm', 500, NV('고무발 40mm'), true),
    v_wheels: H('V 홈 베어링 바퀴 623 + 편심 너트', 2000, NV('V휠 623 편심너트'), true),
    aim_motor: H('NEMA17 스텝모터 40 mm + 모듈 1 피니언 20T', 15000, NV('NEMA17 40mm 스텝모터'), true),
    aim_home: H('마이크로 스위치 롤러 레버', 1000, NV('마이크로 스위치 롤러 레버'), true),
    spine: prof('2040', 800),
    torso_beam: prof('2020', par ? 460 : 420),
    putter_shaft: H('스틸 퍼터 샤프트', 15000, NV('퍼터 샤프트'), true),
    weights: H('황동 원판 추', 5000, NV('황동 무게추'), true),
    swing_motor: H('StepperOnline 23HS30-2904S-MG10 (NEMA23 1.89 N·m + 10:1 유성 감속기)', 70000, ['StepperOnline (해외)', 'https://www.omc-stepperonline.com/nema-23-stepper-motor-l-76mm-gear-ratio-10-1-mg-series-planetary-gearbox-23hs30-2904s-mg10'], true,
      '40.05 달러 + 배송비. 감속기 출력축 14 mm (커플링 구멍 확인)'),
    coupling: H('조 커플링 14 mm ↔ ' + (par ? '10' : '12') + ' mm', 8000, NV('조 커플링 14mm'), true),
    swing_driver: H('DM542T 스텝 드라이버 (18~50V, 4.5A)', 50000, NV('DM542T'), true, '해외 약 30~45 달러. 디바이스마트 없음'),
    neck: H('알루미늄 프로파일 2020 160 mm + L 브래킷', 2200, NV('알루미늄 프로파일 2020 절단'), true),
    aim_driver: H('Adafruit TMC2209 Stepper Motor Driver Breakout Board [ada-6121]', 17930, DM(15630369), false, '확장 보드는 따로 (이 보드는 그대로 꽂아 씀)'),
  };
  if (par) Object.assign(P, {
    shoulder_bar: prof('2040', 420),
    shoulder_bearings: H('플랜지 베어링 KFL000 (축 10 mm)', 3000, NV('KFL000'), true),
    shoulder_shafts: H('연마봉 10 mm 70 mm', 3000, NV('연마봉 10mm'), true),
    arms: H('알루미늄 각관 20 × 20 × 1.5, 약 560 mm + 허브', 5000, NV('알루미늄 각파이프 20mm'), true),
    hand_bearings: H('플랜지 베어링 KFL000 + 연마봉 10 mm', 4500, NV('KFL000'), true),
    hand_bar: H('알루미늄 각관 20 × 20 × 1.5, 380 mm', 3000, NV('알루미늄 각파이프 20mm'), true),
  });
  else Object.assign(P, {
    pivot_bearings: H('플랜지 베어링 KFL001 (축 12 mm)', 3500, NV('KFL001'), true),
    pivot_shaft: H('연마봉 12 mm 150 mm', 5000, NV('연마봉 12mm'), true),
    yoke: H('알루미늄 프로파일 2020 400 mm + 세움판 5T', 8000, NV('알루미늄 프로파일 2020 절단'), true, '세움판 가공은 따로'),
    arms: H('알루미늄 평철 20 × 5, 520 mm', 3000, NV('알루미늄 평철 20x5'), true),
  });
  return P;
}
