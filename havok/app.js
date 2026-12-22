// 어깨 진자 골퍼 페이지: 공통 화면(proto/viewer.js)에 Havok 물리와 이 로봇을 넣습니다.
import * as S from './sim.js';
import { makeGolfer } from '../proto/golfer.js';
import { start } from '../proto/viewer.js';

const BASE = 'https://cdn.jsdelivr.net/npm/@babylonjs/havok@1.3.14/lib/esm/';
const f2 = x => x.toFixed(2);

start({
  page: 'havok.html', engine: 'Havok', title: '어깨 진자 골퍼', storeKey: 'pendgolfer',
  lede: '사람처럼 서서 어깨를 시소처럼 흔들어 칩니다. 가슴 축 하나에 어깨·팔·퍼터가 한 덩어리로 매달린 진자이고, 물리는 브라우저 안에서 Havok 이 매번 새로 계산합니다. 끌어서 돌리고, 부품을 클릭해 보세요. 폰에서는 한 손가락으로 돌리고, 두 손가락으로 확대·이동하거나 오른쪽 아래 버튼을 쓰세요.',
  S, robot: makeGolfer('pendulum', S),
  load: async () => (await import(BASE + 'HavokPhysics_es.js')).default({ locateFile: f => BASE + f }),
  card: {
    badge: '진자 1축',
    summary: '사람이 어깨를 시소처럼 움직여 퍼팅하듯, 가슴 높이의 회전축 하나에 어깨 요크·두 팔·퍼터가 한 덩어리로 매달려 흔들립니다. 가슴 모터가 백스윙과 다운스윙을 만들고, 헤드 면이 공 3 mm 앞에 오면 힘을 빼 진자 관성만으로 칩니다. 조준은 공 둘레 원호 레일 위에서 로봇 전체가 돌아서 맞춥니다.',
    pros: ['회전축이 하나라 만들기 쉽고 맞출 곳이 적음', '진자 관성이 커서 헤드 속도가 조금 흔들려도 공 속도가 덜 흔들림', '사람 퍼팅과 같은 진자 리듬이라 동작이 자연스러움'],
    cons: ['헤드 면이 진자와 함께 돌아서, 가장 낮은 곳을 지나기 전후에 치면 공이 비스듬히 나감', '회전축이 1.1 m 높이에 있어 몸통 프레임이 단단해야 함', '헤드가 반지름 1.08 m 원호를 그려 바닥과의 틈을 정확히 맞춰야 함'],
    facts: `진자 <b>${f2(S.M_PEND)} kg</b>, 축 둘레 관성 <b>${f2(S.I_P)} kg·m²</b>, 축~헤드 <b>${f2(S.RH)} m</b> → 헤드 유효 질량 <b>${Math.round(S.M_EFF * 1000)} g</b>, 가슴 모터 최대 ${S.TAU} N·m (NEMA23 + 10:1 감속기)`,
  },
  note: () => `물리: Havok 1.3.14 (WebAssembly, @babylonjs/havok), 1/480 s 간격, 설정을 바꿀 때마다 브라우저에서 새로 계산합니다. 그린은 홀이 뚫린 삼각 메시, 진자는 6자유도 관절에서 회전 하나만 풀고 속도 모터(최대 ${S.TAU} N·m)로 돌립니다. 진자 질량과 관성은 부품별 무게로 계산해 넣었고 충돌 모양은 헤드 상자뿐입니다. 반발 계수 ${S.FACE_E}. Havok 에는 굴림 저항과 힘을 거는 함수가 없어서, 공이 굴러갈 때 스팀프 값에서 구한 저항을 매 걸음 충격량(힘 × 시간)으로 겁니다. 경사는 중력 방향을 기울여 넣었고, 치기 전의 공과 거의 멈춘 공은 잔디에 붙잡혀 있다고 보고 속도를 0으로 둡니다. 깃대는 거리 측정 장면에만 보이고 물리에는 없습니다. 구입 표 가격은 2026-12-21 에 조사한 대략 값이고(일부 어림), 부품 정보의 구입처는 쇼핑몰 검색 결과 링크입니다.`,
});
