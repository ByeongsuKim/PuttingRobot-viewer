// 레일 스트라이커 페이지: 공통 화면(proto/viewer.js)에 Rapier 물리와 이 로봇을 넣습니다.
import * as S from './sim.js';
import { parts, stages, BACK, PIN_TABLE } from './robot.js';
import { start } from '../proto/viewer.js';
import { PRICES_RAPIER } from '../proto/prices.js';

const RAPIER_URL = 'https://cdn.jsdelivr.net/npm/@dimforge/rapier3d-compat@0.21.0/dist/rapier.mjs';

const robot = {
  np: 1, local: true, parts, stages, PIN_TABLE, prices: PRICES_RAPIER,
  // 형상 위치는 묶음 기준 좌표: aim 은 공 자리를 지나는 수직축으로 돌고, car 는 레일 방향으로 달림
  groups: { aim: { parent: 'world', at: [0, 0, 0] }, car: { parent: 'aim', at: [-BACK, 0, 0] } },
  pose: (G, v) => { G.car.position.x = -BACK + v[0]; },
  rest: G => { G.car.position.x = -BACK; },
  headX: v => v[0],
  phys: [{ t: 'box', size: [S.FACE_HX * 2, S.FACE_HY * 2, S.FACE_HZ * 2], pos: [0, 0, S.BALL_R], grp: 'car' }],
  axisLines: [[[-BACK - 0.05, 0, S.BALL_R], [0.2, 0, S.BALL_R], 'aim']],
  lidarAt: [0.143, 0, 0.428],
  cams: {
    three: { label: '사선', pos: () => [-0.9, -1.25, 0.85], at: () => [0.15, 0, 0.2] },
    face: { label: '옆', pos: () => [-0.05, -1.5, 0.35], at: () => [-0.05, 0, 0.22] },
    back: { label: '뒤', pos: () => [-1.5, 0.55, 0.8], at: () => [0.3, 0, 0.15] },
    line: { label: '타깃 방향', pos: () => [-1.1, 0, 0.3], at: d => [d, 0, 0] },
    top: { label: '위에서', pos: d => [d / 2, -0.35, Math.max(2.4, d * 1.45 + 0.6)], at: d => [d / 2, 0, 0] },
    follow: { label: '공 따라가기', pos: () => [-0.5, -0.6, 0.35], at: () => [0.1, 0, 0] },
  },
  stageCam: { 3: 'face', 7: 'face', 8: 'back', 9: 'back' },
  looks: [['real', '실물'], ['ghost', '프레임 반투명'], ['phys', '물리 충돌체']],
  sideOf: c => {
    const out = [];
    if (c.x > 0.05) out.push('앞쪽 (홀 쪽)'); else if (c.x < -0.25) out.push('뒤쪽');
    if (c.y > 0.12) out.push('왼쪽'); else if (c.y < -0.12) out.push('오른쪽');
    return out.join(' · ');
  },
  flyDir: c => (c.x < -0.3 ? [-0.8, 0.5, 0.5] : [-0.5, -0.8, 0.5]),
};

start({
  page: 'rapier.html', engine: 'Rapier', title: '레일 스트라이커', storeKey: 'railstriker',
  lede: '목표만 놓고 새로 설계한 로봇입니다. 공 바로 위에서 레일을 돌려 조준하고, 헤드가 일직선으로 달려 공을 칩니다. 물리는 브라우저 안에서 Rapier 가 매번 새로 계산합니다. 폰에서는 한 손가락으로 돌리고, 두 손가락으로 확대·이동하거나 오른쪽 아래 버튼을 쓰세요.',
  S, robot,
  load: async () => { const R = (await import(RAPIER_URL)).default; await R.init(); return R; },
  card: {
    badge: '직선 주행',
    summary: '"골프공을 홀에 넣는다" 는 목표만 놓고 외형을 참고하지 않고 설계했습니다. 공 위 문 모양 프레임 가운데에 회전 조준대가 있고, 그 아래 레일을 캐리지(퍼터 헤드)가 벨트 모터로 일직선으로 달려 공을 칩니다. 조준대가 공을 지나는 수직축으로 돌아 조준을 바꿔도 헤드는 늘 공 중심을 향합니다.',
    pros: ['헤드 면이 늘 레일과 직각이라 방향이 흔들리지 않음', '세기가 모터 속도 하나로 정해져 보정이 단순함', '조준 회전축이 공 바로 위라 조준을 바꿔도 공 자리를 다시 맞출 필요가 없음'],
    cons: ['사람 모습과는 거리가 멂', '프레임이 공을 둘러싸 공을 놓을 때 손이 프레임 안으로 들어가야 함', '헤드 무게(350 g)가 가벼워 캐리지 속도 오차가 공 속도에 그대로 옮겨짐'],
    facts: `캐리지·헤드 <b>${S.HEAD_M * 1000} g</b>, 가속 구간 ${S.STROKE * 1000} mm, 벨트 모터 최대 ${S.MAX_FORCE} N`,
  },
  note: R => `물리: Rapier ${R.version ? R.version() : '0.21'} (WebAssembly), 1/480 s 간격, 설정을 바꿀 때마다 브라우저에서 새로 계산합니다. 그린은 홀이 뚫린 삼각 메시, 헤드는 리니어 관절(최대 힘 ${S.MAX_FORCE} N) 위의 상자, 헤드 질량 ${S.HEAD_M * 1000} g, 반발 계수 ${S.FACE_E}. Rapier 에는 굴림 저항이 없어서, 공이 굴러갈 때 스팀프 값에서 구한 저항력을 따로 겁니다. 경사는 중력 방향을 기울여 넣었습니다. 깃대는 거리 측정 장면에만 보이고 물리에는 없습니다. 구입 표 가격은 2026-12-21 에 조사한 대략 값이고(일부 어림), 부품 정보의 구입처는 쇼핑몰 검색 결과 링크입니다.`,
});
