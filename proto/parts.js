// 부품 목록·구입처·3D 형상을 적는 공통 도우미 (Rapier, Havok, Jolt 탭)

const q = s => encodeURIComponent(s);
// 쇼핑몰 검색 링크. elec: 전자 부품이면 디바이스마트·엘레파츠를 앞에
export function links(kw, en, elec) {
  const out = [];
  if (elec) out.push({ shop: '디바이스마트', url: `https://www.devicemart.co.kr/goods/search?keyword=${q(kw)}` },
    { shop: '엘레파츠', url: `https://www.eleparts.co.kr/goods/search?keyword=${q(kw)}` });
  out.push({ shop: '네이버쇼핑', url: `https://search.shopping.naver.com/search/all?query=${q(kw)}` },
    { shop: '쿠팡', url: `https://www.coupang.com/np/search?q=${q(kw)}` });
  if (en) out.push({ shop: '알리익스프레스', url: `https://www.aliexpress.com/wholesale?SearchText=${q(en)}` });
  return out;
}
// 부품 하나: id, 처음 쓰이는 단계, 종류, 이름, 규격, 치수, 수량, 설명, 검색어(한/영), 전자 부품인지, 형상
export const P = (id, stage, kind, name, spec, size, qty, note, kw, en, elec, geoms = []) =>
  ({ id, stage, kind, name, spec, size, qty, note, buyKeyword: kw || '', buy: kw ? links(kw, en, elec) : [], geoms });
// 모델에 없는 부품 (단계 설명 아래 '구입처 검색')
export const X = (name, kw, en, elec) => ({ name, buy: links(kw, en, elec) });

export const KIND = { F: '프레임', M: '기구 부품', E: '전자 부품', T: '시험 용품', C: '제작 부품', S: '외형 (선택)' };

// 형상: 위치는 조준 0°, 처음 자세일 때의 월드 좌표 (m). grp 는 함께 움직이는 묶음 이름
export const box = (size, pos, color, grp = 'fixed', extra = {}) => ({ t: 'box', size, pos, color, grp, ...extra });
export const cyl = (r, h, pos, axis, color, grp = 'fixed', extra = {}) => ({ t: 'cyl', r, h, pos, axis, color, grp, ...extra });
export const sph = (r, pos, color, grp = 'fixed', extra = {}) => ({ t: 'sph', r, pos, color, grp, ...extra });
// 두 점을 잇는 둥근 막대 (팔, 다리, 샤프트)
export const rod = (a, b, r, color, grp = 'fixed', extra = {}) => ({ t: 'rod', a, b, r, color, grp, pos: a.map((x, i) => (x + b[i]) / 2), ...extra });
// 바닥에 놓인 원호 띠 (각도는 라디안, 원점 기준)
export const arc = (r0, r1, a0, a1, z, color, grp = 'fixed', extra = {}) => ({ t: 'arc', r0, r1, a0, a1, z, pos: [0, 0, z], color, grp, flat: true, ...extra });

export const COLOR = {
  AL: 0xb9c0c7, BLK: 0x2a2d31, DARK: 0x3b4148, PLY: 0xcaa676, RED: 0xe8251a, TEAL: 0x00878f, PCB: 0x1d5c99,
  BRASS: 0xc9a24a, WHITE: 0xf4f4f2, STEEL: 0x8a9096, SHIRT: 0x2f4b7c, PANTS: 0x4a4f57, SKIN: 0xe9e4dc, YEL: 0xf2c230,
};
export const METAL = [0xb9c0c7, 0x9aa1a8, 0x8a9096, 0x70777e, 0x5d646b];

// 형상 설명 (부품 정보의 '모델 형상')
export function geomText(g) {
  const mm = x => Math.round(x * 1000);
  if (g.t === 'box') return `상자 ${g.size.map(mm).join(' × ')} mm`;
  if (g.t === 'cyl') return `원기둥 지름 ${mm(g.r * 2)} mm, 길이 ${mm(g.h)} mm`;
  if (g.t === 'sph') return `구 지름 ${mm(g.r * 2)} mm`;
  if (g.t === 'rod') return `막대 지름 ${mm(g.r * 2)} mm, 길이 ${mm(Math.hypot(...g.a.map((x, i) => x - g.b[i])))} mm`;
  if (g.t === 'ring') return `고리 지름 ${mm(g.r1 * 2)} mm`;
  if (g.t === 'arc') return `원호 반지름 ${mm(g.r0)}~${mm(g.r1)} mm, ${Math.round((g.a1 - g.a0) * 180 / Math.PI)}°`;
  return '';
}
