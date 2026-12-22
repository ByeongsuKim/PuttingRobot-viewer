// 평행 팔 골퍼 페이지: 공통 화면(proto/viewer.js)에 Jolt Physics 와 이 로봇을 넣습니다.
import * as S from './sim.js';
import { makeGolfer } from '../proto/golfer.js';
import { start } from '../proto/viewer.js';

const URL_JOLT = 'https://cdn.jsdelivr.net/npm/jolt-physics@1.1.2/dist/jolt-physics.wasm-compat.js';
const f2 = x => x.toFixed(2);

start({
  page: 'jolt.html', engine: 'Jolt', title: '평행 팔 골퍼', storeKey: 'parallelgolfer',
  lede: '사람처럼 서서 두 팔로 칩니다. 같은 길이 두 팔이 어깨와 손 가로대 사이에서 평행사변형을 이뤄, 퍼터가 기울지 않고 평행 이동합니다. 물리는 브라우저 안에서 Jolt Physics 가 매번 새로 계산합니다. 끌어서 돌리고, 부품을 클릭해 보세요. 폰에서는 한 손가락으로 돌리고, 두 손가락으로 확대·이동하거나 오른쪽 아래 버튼을 쓰세요.',
  S, robot: makeGolfer('parallel', S),
  load: async () => (await import(URL_JOLT)).default(),
  card: {
    badge: '평행사변형',
    summary: '두 어깨 축에 같은 길이 팔 두 개가 매달리고, 두 손이 퍼터 가로대에 물려 평행사변형을 이룹니다. 오른쪽 어깨 모터가 팔을 흔들면 퍼터는 기울지 않고 원호를 따라 평행 이동해, 스윙 내내 헤드 면이 타깃을 똑바로 봅니다. 공 3 mm 앞에서 모터 힘을 빼 팔·퍼터 관성만으로 칩니다. 조준은 공 둘레 원호 레일 위에서 로봇 전체가 돌아서 맞춥니다.',
    pros: ['헤드 면이 늘 직각이라 치는 순간이 조금 어긋나도 방향이 틀어지지 않음', '퍼터 뭉치의 무게 추만 바꿔 헤드 무게(유효 질량)를 쉽게 바꿈', '두 팔이 삼각형을 유지하며 흔드는 사람 퍼팅 자세와 닮음'],
    cons: ['축이 네 개라 두 팔 길이와 두 어깨 높이를 정확히 맞춰야 함', '닫힌 고리라 축이 서로 버티면 뻑뻑해짐 (왼손은 유격을 둠)', '팔이 0.5 m 로 짧아 헤드가 높낮이가 큰 원호를 그림'],
    facts: `퍼터 뭉치 <b>${f2(S.M_PUTTER)} kg</b> + 팔 두 개 ${f2(S.M_LINK)} kg씩, 팔 길이 <b>${f2(S.L)} m</b> → 헤드 유효 질량 <b>${Math.round(S.M_EFF * 1000)} g</b>, 어깨 모터 최대 ${S.TAU} N·m (NEMA23 + 10:1 감속기)`,
  },
  note: () => `물리: Jolt Physics 1.1.2 (WebAssembly, jolt-physics), 1/480 s 간격, 속도 반복 40회, 설정을 바꿀 때마다 브라우저에서 새로 계산합니다. 그린은 홀이 뚫린 삼각 메시입니다. 두 팔은 어깨에 경첩 관절로, 오른손은 경첩, 왼손은 점 관절로 퍼터 가로대에 이어 닫힌 고리를 만들고, 오른쪽 어깨 경첩의 속도 모터(최대 ${S.TAU} N·m)로 돌립니다. Jolt 기본값 가운데 반발이 시작되는 속도(1 m/s)와 최대 회전 속도(47 rad/s)는 퍼팅에 맞지 않아 0.01 m/s, 2000 rad/s 로 바꿨습니다. 반발 계수 ${S.FACE_E}. Jolt 에는 굴림 저항이 없어서, 공이 굴러갈 때 스팀프 값에서 구한 저항력을 따로 겁니다. 경사는 중력 방향을 기울여 넣었고, 치기 전의 공과 거의 멈춘 공은 잔디에 붙잡혀 있다고 보고 속도를 0으로 둡니다. 깃대는 거리 측정 장면에만 보이고 물리에는 없습니다. 구입 표 가격은 2026-12-21 에 조사한 대략 값이고(일부 어림), 부품 정보의 구입처는 쇼핑몰 검색 결과 링크입니다.`,
});
