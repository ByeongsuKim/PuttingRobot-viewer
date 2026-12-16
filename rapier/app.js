// 레일 스트라이커 웹 뷰어: three.js 로 그리고, Rapier 로 퍼팅을 그 자리에서 계산합니다.
import * as S from './sim.js';
import { parts, stages, BACK } from './robot.js';

const RAPIER_URL = 'https://cdn.jsdelivr.net/npm/@dimforge/rapier3d-compat@0.21.0/dist/rapier.mjs';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (x, d) => Number(x).toFixed(d);
const deg = r => r * 180 / Math.PI, rad = d => d * Math.PI / 180;

let R;
try {
  if (!window.THREE) throw new Error('3D 라이브러리를 불러오지 못했습니다. 인터넷 연결을 확인하세요.');
  const mod = await import(RAPIER_URL);
  R = mod.default;
  await R.init();
} catch (e) {
  $('load').textContent = e.message.startsWith('3D') ? e.message : 'Rapier 물리 엔진을 불러오지 못했습니다. 인터넷 연결을 확인하세요.';
  throw e;
}
$('load').remove();

const PART = Object.fromEntries(parts.map(p => [p.id, p]));
const NST = stages.length;
const DISTS = [1, 2, 3, 4, 5], STIMPS = [8, 10, 12];
const MEAS = 0.8, AIM = 0.9, TAIL = 0.8;

let saved = {};
try { saved = JSON.parse(localStorage.getItem('railstriker') || '{}'); } catch (e) {}
const st = Object.assign({ mode: 'auto', dist: 3, stimp: 10, sy: 0, sx: 0, speed: 1.6, aimDeg: 0, look: 'real', cam: 'three', pspeed: 1, stage: 1 }, saved);
st.view = location.hash === '#build' ? 'build' : 'putt';
if (!DISTS.includes(st.dist)) st.dist = 3;
if (!STIMPS.includes(st.stimp)) st.stimp = 10;
if (!(st.stage >= 1 && st.stage <= NST)) st.stage = 1;
const save = () => { try { const { view, ...rest } = st; localStorage.setItem('railstriker', JSON.stringify(rest)); } catch (e) {} };

// ---------- 장면 ----------
const cv = $('cv'), view = $('view');
const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xa9cfee);
scene.fog = new THREE.Fog(0xa9cfee, 10, 30);
const camera = new THREE.PerspectiveCamera(40, 1, 0.01, 100);
camera.up.set(0, 0, 1);
const controls = new THREE.OrbitControls(camera, cv);
controls.enableDamping = true;
controls.maxPolarAngle = Math.PI * 0.495;
controls.minDistance = 0.2; controls.maxDistance = 16;

scene.add(new THREE.HemisphereLight(0xeaf4ff, 0x2f5a33, 0.75));
const sun = new THREE.DirectionalLight(0xffffff, 0.85);
sun.position.set(1.5, -2.5, 6); sun.target.position.set(1.5, 0, 0);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 15 });
sun.shadow.bias = -0.0004;
scene.add(sun, sun.target);

// 경사는 물리에서는 중력 방향으로 넣고, 화면에서는 그린과 로봇을 함께 기울여 보여 줌
const world = new THREE.Group();
scene.add(world);

const tc = document.createElement('canvas'); tc.width = tc.height = 128;
const g2 = tc.getContext('2d');
g2.fillStyle = 'rgb(43,128,61)'; g2.fillRect(0, 0, 128, 128);
g2.fillStyle = 'rgb(38,115,54)'; g2.fillRect(0, 0, 64, 64); g2.fillRect(64, 64, 64, 64);
const tex = new THREE.CanvasTexture(tc);
tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.encoding = THREE.sRGBEncoding;
tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
const greenMat = new THREE.MeshLambertMaterial({ map: tex });
let green = null, cupG = null;
const flag = new THREE.Group();
{
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 1.2, 12), new THREE.MeshStandardMaterial({ color: 0xf4f4f2 }));
  pole.rotation.x = Math.PI / 2; pole.position.z = 0.6 - S.CUP_D; pole.castShadow = true;
  const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.3, -0.09); sh.lineTo(0, -0.18); sh.lineTo(0, 0);
  const fl = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshStandardMaterial({ color: 0xe8251a, side: THREE.DoubleSide }));
  fl.rotation.x = Math.PI / 2; fl.position.set(0.006, 0, 1.1 - S.CUP_D); fl.castShadow = true;
  flag.add(pole, fl);
}
world.add(flag);
function buildGreen() {
  if (green) { green.geometry.dispose(); world.remove(green); }
  if (cupG) { cupG.traverse(o => { if (o.isMesh) o.geometry.dispose(); }); world.remove(cupG); }
  const sh = new THREE.Shape();
  sh.moveTo(-6, -7); sh.lineTo(12, -7); sh.lineTo(12, 7); sh.lineTo(-6, 7); sh.lineTo(-6, -7);
  const hole = new THREE.Path(); hole.absarc(st.dist, 0, S.CUP_R, 0, Math.PI * 2, true);
  sh.holes.push(hole);
  green = new THREE.Mesh(new THREE.ShapeGeometry(sh, 64), greenMat);
  green.receiveShadow = true;
  world.add(green);
  cupG = new THREE.Group();
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(S.CUP_R, S.CUP_R, S.CUP_D, 48, 1, true), new THREE.MeshStandardMaterial({ color: 0xe9ecef, side: THREE.BackSide }));
  wall.rotation.x = Math.PI / 2; wall.position.z = -S.CUP_D / 2;
  const bot = new THREE.Mesh(new THREE.CircleGeometry(S.CUP_R, 48), new THREE.MeshStandardMaterial({ color: 0x5b4a3a }));
  bot.position.z = -S.CUP_D;
  cupG.add(wall, bot); cupG.position.set(st.dist, 0, 0);
  world.add(cupG);
  flag.position.set(st.dist, 0, 0);
}

// 경사 화살표 (공이 흘러내리는 방향)
const fall = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(), 0.6, 0xffd400, 0.12, 0.07);
world.add(fall);
function placeSlope() {
  world.rotation.set(Math.atan(st.sy / 100), -Math.atan(st.sx / 100), 0, 'XYZ');
  const dx = -st.sx, dy = -st.sy;
  fall.visible = dx !== 0 || dy !== 0;
  if (fall.visible) {
    fall.setDirection(new THREE.Vector3(dx, dy, 0).normalize());
    fall.position.set(st.dist * 0.5, -0.55, 0.01);
  }
}

const trailGeo = new THREE.BufferGeometry();
const trailPts = new Float32Array(3 * 4000);
trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPts, 3));
const trail = new THREE.Line(trailGeo, new THREE.LineBasicMaterial({ color: 0xe8251a }));
world.add(trail);

const laserGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(1, 0, 0)]);
const laser = new THREE.Line(laserGeo, new THREE.LineBasicMaterial({ color: 0xff2a2a }));
laser.visible = false;
world.add(laser);

// ---------- 로봇 ----------
const fixedG = new THREE.Group(), aimG = new THREE.Group(), carG = new THREE.Group(), ballG = new THREE.Group();
aimG.add(carG); world.add(fixedG, aimG, ballG);
carG.position.x = -BACK;
const GROUPS = { fixed: fixedG, aim: aimG, car: carG, ball: ballG };
const meshes = [];
const metal = c => [0xb9c0c7, 0x9aa1a8, 0x8a9096, 0x70777e, 0x5d646b].includes(c);
for (const p of parts) {
  for (const g of p.geoms) {
    let geo;
    if (g.t === 'box') geo = new THREE.BoxGeometry(...g.size);
    else if (g.t === 'cyl') {
      geo = new THREE.CylinderGeometry(g.r, g.r, g.h, 32);
      if (g.axis === 'z') geo.rotateX(Math.PI / 2); else if (g.axis === 'x') geo.rotateZ(Math.PI / 2);
    } else if (g.t === 'sph') geo = new THREE.SphereGeometry(g.r, 32, 20);
    else if (g.t === 'ring') geo = new THREE.RingGeometry(g.r0, g.r1, 48);
    const mat = new THREE.MeshStandardMaterial({ color: g.color, roughness: 0.55, metalness: metal(g.color) ? 0.55 : 0.05 });
    const m = new THREE.Mesh(geo, mat);
    m.position.fromArray(g.grp === 'ball' ? [0, 0, 0] : g.pos);
    if (g.rz) m.rotation.z = g.rz;
    if (g.ry) m.rotation.y = g.ry;
    m.castShadow = !g.flat; m.receiveShadow = !g.flat;
    m.userData = { part: p.id, stage: p.stage, kind: p.kind, base: g.color };
    meshes.push(m);
    GROUPS[g.grp].add(m);
  }
}
ballG.position.set(0, 0, S.BALL_R);

// 물리 충돌체 보기: Rapier 에 넣은 모양 그대로
const physMat = new THREE.MeshBasicMaterial({ color: 0xff00aa, wireframe: true });
const physG = new THREE.Group(); world.add(physG);
const physBall = new THREE.Mesh(new THREE.SphereGeometry(S.BALL_R, 12, 8), physMat); ballG.add(physBall);
const physHead = new THREE.Mesh(new THREE.BoxGeometry(S.FACE_HX * 2, S.FACE_HY * 2, S.FACE_HZ * 2), physMat);
physHead.position.z = S.BALL_R; carG.add(physHead);
const axisLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-BACK - 0.05, 0, S.BALL_R), new THREE.Vector3(0.2, 0, S.BALL_R)]), new THREE.LineDashedMaterial({ color: 0xff00aa, dashSize: 0.01, gapSize: 0.008 }));
axisLine.computeLineDistances(); aimG.add(axisLine);
let physGreen = null;
function buildPhysGreen() {
  if (physGreen) { physGreen.geometry.dispose(); physG.remove(physGreen); }
  const m = S.greenMesh(st.dist, 0, 1.5);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(m.vertices, 3));
  geo.setIndex(new THREE.BufferAttribute(m.indices, 1));
  physGreen = new THREE.LineSegments(new THREE.WireframeGeometry(geo), new THREE.LineBasicMaterial({ color: 0xff00aa, transparent: true, opacity: 0.55 }));
  geo.dispose(); physGreen.position.z = 0.004;
  physG.add(physGreen);
}

// ---------- 보이기, 강조 ----------
let selPart = null;
const GLOW = new THREE.Color(0xff8a00), SEL = new THREE.Color(0xe8251a), NONE = new THREE.Color(0);
function applyVis() {
  const b = st.view === 'build', phys = st.look === 'phys';
  for (const m of meshes) {
    const u = m.userData, mat = m.material;
    m.visible = !(b && u.stage > st.stage);
    const see = phys || (st.look === 'frame' && u.kind === '프레임');
    mat.transparent = see; mat.opacity = see ? (phys ? 0.12 : 0.2) : 1; mat.depthWrite = !see;
    m.castShadow = !see && u.part !== 'spot';
    const sel = selPart && u.part === selPart, now = b && u.stage === st.stage;
    mat.emissive.copy(sel ? SEL : now ? GLOW : NONE);
    mat.emissiveIntensity = sel ? 0.55 : now ? 0.35 : 0;
  }
  physG.visible = physBall.visible = physHead.visible = axisLine.visible = phys;
  const showBall = !b || st.stage >= 10;
  ballG.visible = showBall;
}

// ---------- 퍼팅 계산 ----------
const F = 9;
let run = null, n = 0, impactF = 0, dur = 1, t = 0, playing = false, aimRad = 0, busy = false;
const cache = new Map();
const keyOf = () => JSON.stringify([st.mode, st.dist, st.stimp, st.sy, st.sx, st.mode === 'manual' ? [st.speed, st.aimDeg] : 0]);
const baseOpt = () => ({ dist: st.dist, stimp: st.stimp, slopeX: st.sx, slopeY: st.sy });
function compute() {
  const k = keyOf();
  if (cache.has(k)) return cache.get(k);
  const t0 = performance.now();
  let sol = null, aim, speed;
  if (st.mode === 'auto') { sol = S.solve(R, baseOpt()); aim = sol.aim; speed = sol.speed; }
  else { aim = rad(st.aimDeg); speed = st.speed; }
  const t1 = performance.now();
  const r = S.simulate(R, { ...baseOpt(), aim, speed, cup: true, fps: 120 });
  const out = { ...r, aim, speed, sol, ms: [t1 - t0, performance.now() - t1] };
  cache.set(k, out);
  if (cache.size > 40) cache.delete(cache.keys().next().value);
  return out;
}
async function restart() {
  busy = true; $('busy').hidden = st.view !== 'putt';
  playing = false;
  await new Promise(r => setTimeout(r, 30));          // "계산 중" 이 먼저 그려지게
  run = compute();
  busy = false; $('busy').hidden = true;
  const f = run.frames; n = f.length / F;
  impactF = n - 1;
  for (let i = 0; i < n; i++) if (Math.hypot(f[i * F + 1], f[i * F + 2]) > 0.001) { impactF = i; break; }
  aimRad = run.aim;
  dur = MEAS + AIM + f[(n - 1) * F] + TAIL;
  drawBars(); drawRes(); drawTrace();
  if (st.mode === 'auto') { st.speed = run.speed; st.aimDeg = deg(run.aim); syncManual(); }
  if (st.view !== 'putt') { poseRest(); return; }
  t = 0; playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!playing) t = MEAS + AIM + f[Math.min(n - 1, impactF + 60) * F];
  $('pp').textContent = playing ? '일시정지' : '재생';
  pose(t);
}

const ease = x => x < 0.5 ? 2 * x * x : 1 - ((-2 * x + 2) ** 2) / 2;
const qa = new THREE.Quaternion(), qb = new THREE.Quaternion();
const lidarAt = new THREE.Vector3(0.143, 0, 0.428);
function setLaser(a) {
  const p = laserGeo.attributes.position;
  const c = Math.cos(a), s = Math.sin(a);
  p.setXYZ(0, lidarAt.x * c, lidarAt.x * s, lidarAt.z);
  p.setXYZ(1, st.dist, 0, 0.25);
  p.needsUpdate = true;
}
function frameAt(time) {
  const f = run.frames, s = (time - MEAS - AIM) * 120;
  const i0 = Math.max(0, Math.min(n - 1, Math.floor(s))), i1 = Math.min(n - 1, i0 + 1), a = Math.max(0, Math.min(1, s - i0));
  return { i0, i1, a };
}
function pose(time) {
  const f = run.frames;
  let phase, aim, i0 = 0, i1 = 0, a = 0, simT = 0;
  laser.visible = false; flag.visible = true;
  if (time < MEAS) { aim = 0; phase = '레이저로 거리 측정'; laser.visible = true; setLaser(0); }
  else if (time < MEAS + AIM) { aim = aimRad * ease((time - MEAS) / AIM); phase = '조준'; flag.visible = (time - MEAS) < AIM * 0.5; }
  else {
    aim = aimRad; flag.visible = false;
    ({ i0, i1, a } = frameAt(time));
    simT = f[i0 * F] + (f[i1 * F] - f[i0 * F]) * a;
    const bz = f[i0 * F + 3];
    phase = i0 < impactF ? '헤드 가속' : bz < -S.BALL_R ? '홀인!' : i0 < n - 1 ? '공이 굴러가는 중' : run.result.holed ? '홀인!' : '정지';
  }
  aimG.rotation.z = aim;
  const L = (k) => f[i0 * F + k] + (f[i1 * F + k] - f[i0 * F + k]) * a;
  carG.position.x = -BACK + L(8);
  ballG.position.set(L(1), L(2), L(3));
  qa.set(f[i0 * F + 5], f[i0 * F + 6], f[i0 * F + 7], f[i0 * F + 4]);
  qb.set(f[i1 * F + 5], f[i1 * F + 6], f[i1 * F + 7], f[i1 * F + 4]);
  ballG.quaternion.copy(qa).slerp(qb, a);
  let k = 0;
  for (let i = impactF; i <= i0 && k < 4000; i++, k++) {
    trailPts[3 * k] = f[i * F + 1]; trailPts[3 * k + 1] = f[i * F + 2]; trailPts[3 * k + 2] = Math.max(0.002, f[i * F + 3] - S.BALL_R + 0.002);
  }
  trailGeo.setDrawRange(0, k); trailGeo.attributes.position.needsUpdate = true;
  const j = Math.max(0, i0 - 2);
  const hv = i0 > 0 ? (f[i0 * F + 8] - f[j * F + 8]) / Math.max(1e-6, f[i0 * F] - f[j * F]) : 0;
  $('phase').textContent = phase;
  $('hT').textContent = fmt(simT, 2);
  $('hV').textContent = fmt(Math.abs(hv), 2);
  $('hD').textContent = fmt(Math.hypot(L(1), L(2)), 2);
  $('hA').textContent = fmt(deg(aim), 1);
  $('tl').value = Math.round(1000 * time / dur);
}
function poseRest() {
  aimG.rotation.z = 0; carG.position.x = -BACK;
  ballG.position.set(0, 0, S.BALL_R); ballG.quaternion.identity();
  trailGeo.setDrawRange(0, 0); laser.visible = false; flag.visible = true;
}

// ---------- 카메라 ----------
const CAMS = {
  three: { label: '사선', pos: () => [-0.9, -1.25, 0.85], at: () => [0.15, 0, 0.2] },
  face: { label: '옆', pos: () => [-0.05, -1.5, 0.35], at: () => [-0.05, 0, 0.22] },
  back: { label: '뒤', pos: () => [-1.5, 0.55, 0.8], at: () => [0.3, 0, 0.15] },
  line: { label: '타깃 방향', pos: () => [-1.1, 0, 0.3], at: () => [st.dist, 0, 0] },
  top: { label: '위에서', pos: () => [st.dist / 2, -0.35, Math.max(2.4, st.dist * 1.45 + 0.6)], at: () => [st.dist / 2, 0, 0] },
  follow: { label: '공 따라가기', pos: () => [-0.5, -0.6, 0.35], at: () => [0.1, 0, 0] },
};
function setCam() {
  const c = CAMS[st.cam];
  camera.position.fromArray(c.pos()); controls.target.fromArray(c.at()); controls.update();
}

// ---------- 패널 공통 ----------
const seg = (el, items, key, after) => {
  el.innerHTML = items.map(([v, l]) => `<button data-v="${v}" aria-pressed="${String(st[key]) === String(v)}">${l}</button>`).join('');
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b || busy) return;
    const v = b.dataset.v; st[key] = typeof st[key] === 'number' ? Number(v) : v;
    for (const x of el.children) x.setAttribute('aria-pressed', String(x.dataset.v === v));
    save(); after();
  };
};
const press = (el, v) => { for (const x of el.children) x.setAttribute('aria-pressed', String(x.dataset.v === String(v))); };

// ---------- 퍼팅 패널 ----------
function flatSpeed(d, stimp) {
  let v = 1;
  for (let k = 0; k < 30; k++) v *= Math.sqrt((d + S.PAST) / S.predict(v, stimp).dist);
  return v;
}
function drawBars() {
  const vs = DISTS.map(d => flatSpeed(d, st.stimp)), max = flatSpeed(5, 8);
  $('sDist').innerHTML = DISTS.map((d, i) => `<button data-v="${d}" aria-pressed="${d === st.dist}"><span>${d} m</span><i style="width:${(100 * vs[i] / max).toFixed(1)}%"></i><span>${fmt(vs[i], 2)} m/s</span></button>`).join('');
}
$('sDist').onclick = e => {
  const b = e.target.closest('button'); if (!b || busy) return;
  st.dist = Number(b.dataset.v); save(); onLayout();
};
function drawRes() {
  const r = run.result, p = S.predict(r.head, st.stimp), flat = !st.sx && !st.sy;
  const cells = [
    [r.holed ? 'big ok' : 'big', '결과', r.holed ? '홀인' : '빗나감', '', ''],
    ['', '멈춘 곳 ~ 홀', r.holed ? '0' : fmt(r.miss, 2), 'm', ''],
    ['', '헤드 속도', fmt(r.head, 2), 'm/s', ''],
    ['', '공 출발 속도', fmt(r.ball, 2), 'm/s', fmt(p.launch, 2)],
    ['', '공 이동 거리', fmt(r.dist, 2), 'm', flat && !r.holed ? fmt(p.dist, 2) : ''],
    ['', '조준각', fmt(deg(run.aim), 2), '°', ''],
    ['', 'Rapier 계산 시간', fmt(run.ms[0] + run.ms[1], 0), 'ms', ''],
    ['', '계산한 퍼팅 수', String((run.sol ? run.sol.tries.length : 0) + 1), '번', ''],
  ];
  $('res').innerHTML = cells.map(([c, l, v, u, e]) => `<div class="${c}"><small>${l}</small><b>${v}</b> ${u}${e ? `<em>(${e})</em>` : ''}</div>`).join('');
}
function drawTrace() {
  const box = $('traceBox');
  if (!run.sol) { box.hidden = true; return; }
  box.hidden = false;
  $('trace').innerHTML = run.sol.tries.map((x, i) => `<li>조준 ${fmt(deg(x.aim), 2)}°, ${fmt(x.v, 3)} m/s → 홀 옆 ${fmt(Math.abs(x.side) * 1000, 0)} mm${x.side > 0.0005 ? ' (오른쪽으로 빗나감)' : x.side < -0.0005 ? ' (왼쪽으로 빗나감)' : ''}, 홀 지나 ${fmt(x.past * 100, 0)} cm</li>`).join('') +
    `<li>홀 없이 계산해 조준과 세기를 정한 뒤, 홀이 있는 그린에서 한 번 더 계산한 것이 위 화면입니다. 목표: 홀을 ${S.PAST * 100} cm 지나 멈출 세기.</li>`;
}
function syncManual() {
  $('rSpeed').value = st.speed; $('oSpeed').textContent = `${fmt(st.speed, 2)} m/s`;
  $('rAim').value = st.aimDeg; $('oAim').textContent = `${fmt(st.aimDeg, 2)}°`;
}
$('rSpeed').oninput = e => { st.speed = Number(e.target.value); syncManual(); };
$('rAim').oninput = e => { st.aimDeg = Number(e.target.value); syncManual(); };
$('rSpeed').onchange = $('rAim').onchange = () => { save(); restart(); };
$('fromRobot').onclick = () => {
  if (busy) return;
  const sol = S.solve(R, baseOpt());
  st.speed = Math.round(sol.speed * 100) / 100; st.aimDeg = Math.round(deg(sol.aim) * 20) / 20;
  syncManual(); save(); restart();
};
function onMode() { $('manual').hidden = st.mode !== 'manual'; restart(); }
function onLayout() { buildGreen(); buildPhysGreen(); placeSlope(); if (st.cam === 'top' || st.cam === 'line') setCam(); restart(); }

// ---------- 제작 단계 패널 ----------
const buyLinks = x => (x.buy || []).map(b => `<a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.shop)}</a>`).join('');
$('nSteps').textContent = `완성까지 ${NST}단계`;
function drawStage() {
  const s = stages[st.stage - 1];
  $('steps').innerHTML = stages.map(x => `<li><button data-v="${x.n}" class="${x.n < st.stage ? 'done' : ''}" aria-pressed="${x.n === st.stage}"><span>${x.n}</span>${esc(x.title)}</button></li>`).join('');
  const ps = parts.filter(p => p.stage === s.n);
  const tbl = s.table ? `<h2>핀 배치</h2><div class="tbl"><table><thead><tr>${s.table.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
  const ext = s.extras && s.extras.length ? `<h2>모델에 없는 부품 (구입처 검색)</h2><ul class="extras">${s.extras.map(x => `<li>${esc(x.name)}<div class="buy">${buyLinks(x)}</div></li>`).join('')}</ul>` : '';
  $('stage').innerHTML = `<h3>${s.n}. ${esc(s.title)}</h3><p>${esc(s.goal)}</p>
    <h2>작업</h2><ol>${s.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
    <h2>확인할 것</h2><ul>${s.check.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${tbl}
    <h2>이번 단계 부품 (누르면 정보)</h2><div class="chips">${ps.map(p => `<button data-p="${esc(p.id)}">${esc(p.name)}</button>`).join('')}</div>${ext}`;
  $('hStage').textContent = `${s.n} / ${NST}단계`;
  $('hStageName').textContent = s.title;
  $('prev').disabled = st.stage <= 1; $('next').disabled = st.stage >= NST;
  $('next').textContent = st.stage >= NST ? '완성' : '다음 단계';
  applyVis();
}
const STAGE_CAM = { 3: 'face', 7: 'face', 8: 'back', 9: 'back' };
const goStage = k => {
  k = Math.max(1, Math.min(NST, k));
  const moved = k !== st.stage; st.stage = k; save(); drawStage();
  if (moved && STAGE_CAM[k] && st.cam !== STAGE_CAM[k]) { st.cam = STAGE_CAM[k]; press($('sCam'), st.cam); save(); setCam(); }
};
$('steps').onclick = e => { const b = e.target.closest('button'); if (b) goStage(Number(b.dataset.v)); };
$('stage').onclick = e => { const b = e.target.closest('button[data-p]'); if (b) showPart(b.dataset.p); };
$('prev').onclick = () => goStage(st.stage - 1);
$('next').onclick = () => goStage(st.stage + 1);

// ---------- 부품 정보 ----------
function showPart(pid) {
  const p = PART[pid]; if (!p) return;
  selPart = pid;
  $('infoKind').textContent = `${p.kind} · ${p.stage}단계 ${stages[p.stage - 1].title}`;
  $('infoName').textContent = p.name;
  $('infoSpec').textContent = p.spec;
  $('infoSize').textContent = p.size || '—';
  $('infoQty').textContent = p.qty;
  $('infoNote').textContent = p.note;
  const hasBuy = p.buy.length > 0;
  $('infoBuyT').hidden = $('infoBuy').hidden = !hasBuy;
  $('infoBuy').innerHTML = hasBuy ? buyLinks(p) + `<small>‘${esc(p.buyKeyword)}’ 검색 결과로 연결됩니다. 규격을 확인하고 고르세요.</small>` : '';
  $('infoGo').textContent = st.view === 'build' && st.stage === p.stage ? '이 단계 보는 중' : `${p.stage}단계 제작 화면 보기`;
  $('infoGo').disabled = st.view === 'build' && st.stage === p.stage;
  $('infoGo').onclick = () => { setView('build'); goStage(p.stage); showPart(pid); };
  $('info').hidden = false;
  applyVis();
}
function hidePart() { selPart = null; $('info').hidden = true; applyVis(); }
$('infoX').onclick = hidePart;

const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
let down = null;
cv.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
cv.addEventListener('pointerup', e => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
  const r = cv.getBoundingClientRect();
  ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ptr, camera);
  const pick = meshes.filter(m => m.visible && m.parent.visible && !(st.look === 'frame' && m.userData.kind === '프레임'));
  const hit = ray.intersectObjects(pick, false)[0];
  if (hit) showPart(hit.object.userData.part); else hidePart();
});

// ---------- 화면 전환 ----------
function setView(v) {
  st.view = v; press($('sView'), v);
  const b = v === 'build';
  $('pPutt').hidden = b; $('pBuild').hidden = !b;
  $('hudPutt').hidden = b; $('play').hidden = b; $('hudBuild').hidden = !b; $('tip').hidden = !b;
  if (location.hash !== '#' + v) history.replaceState(null, '', '#' + v);
  if (b) { playing = false; $('busy').hidden = true; if (run) poseRest(); drawStage(); }
  else restart();
  applyVis();
}
seg($('sView'), [['putt', '퍼팅 시뮬레이션'], ['build', '제작 단계']], 'view', () => setView(st.view));
seg($('sMode'), [['auto', '로봇이 계산'], ['manual', '직접 조절']], 'mode', onMode);
seg($('sStimp'), [[8, '스팀프 8 (느림)'], [10, '10'], [12, '12 (빠름)']], 'stimp', restart);
seg($('sSy'), [[-2, '← 2%'], [-1, '← 1%'], [0, '평지'], [1, '1% →'], [2, '2% →']], 'sy', () => { placeSlope(); restart(); });
seg($('sSx'), [[-2, '내리막 2%'], [0, '평지'], [2, '오르막 2%']], 'sx', () => { placeSlope(); restart(); });
seg($('sLook'), [['real', '실물'], ['frame', '프레임 반투명'], ['phys', '물리 충돌체']], 'look', applyVis);
seg($('sCam'), Object.entries(CAMS).map(([k, c]) => [k, c.label]), 'cam', setCam);
seg($('spd'), [[0.25, '¼×'], [0.5, '½×'], [1, '1×']], 'pspeed', () => {});
$('pp').onclick = () => {
  if (!run) return;
  if (!playing && t >= dur) t = 0;
  playing = !playing; $('pp').textContent = playing ? '일시정지' : '재생';
};
$('tl').oninput = e => { if (!run) return; t = dur * e.target.value / 1000; playing = false; $('pp').textContent = '재생'; pose(t); };
addEventListener('keydown', e => {
  if (e.key === 'Escape') { hidePart(); return; }
  if (e.target !== document.body) return;
  if (e.code === 'Space' && st.view === 'putt') { e.preventDefault(); $('pp').click(); }
  if (st.view === 'build' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); goStage(st.stage + (e.key === 'ArrowRight' ? 1 : -1)); }
});
addEventListener('hashchange', () => { const v = location.hash === '#build' ? 'build' : 'putt'; if (v !== st.view) setView(v); });

$('note').innerHTML = `물리: Rapier ${esc(R.version ? R.version() : '0.21')} (WebAssembly), 1/480 s 간격, 설정을 바꿀 때마다 브라우저에서 새로 계산합니다. 그린은 홀이 뚫린 삼각 메시, 헤드는 리니어 관절(최대 힘 ${S.MAX_FORCE} N) 위의 상자, 헤드 질량 ${S.HEAD_M * 1000} g, 반발 계수 ${S.FACE_E}. Rapier 에는 굴림 저항이 없어서, 공이 굴러갈 때 스팀프 값에서 구한 저항력을 따로 겁니다. 경사는 중력 방향을 기울여 넣었습니다. 깃대는 거리 측정 장면에만 보이고 물리에는 없습니다. 구입처는 쇼핑몰 검색 결과 링크입니다.`;

const ro = new ResizeObserver(() => {
  const w = view.clientWidth, h = view.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
});
ro.observe(view);

$('manual').hidden = st.mode !== 'manual';
syncManual();
buildGreen(); buildPhysGreen(); placeSlope(); setCam(); applyVis();
setView(st.view);

let last = performance.now();
const follow = new THREE.Vector3();
renderer.setAnimationLoop(now => {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (run && playing && st.view === 'putt') {
    t += dt * st.pspeed;
    if (t >= dur) { t = dur; playing = false; $('pp').textContent = '다시 재생'; }
    pose(t);
  }
  if (st.cam === 'follow') {
    follow.set(ballG.position.x, ballG.position.y, 0);
    const d = follow.clone().sub(controls.target).multiplyScalar(Math.min(1, dt * 4));
    controls.target.add(d); camera.position.add(d);
  }
  controls.update();
  renderer.render(scene, camera);
});
