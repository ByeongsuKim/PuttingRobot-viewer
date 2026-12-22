// MuJoCo 탭 공통 화면 (index.html = 나무 퍼팅 로봇, mujoco2.html = 나무 퍼팅 로봇 2)
// 페이지는 three.js, data.js(PUTT_DATA), build.js(PUTT_BUILD) 와 window.PUTT_PAGE 설정을 먼저 불러옵니다.
{
const D = window.PUTT_DATA, BD = window.PUTT_BUILD;
// 페이지마다 다른 설정 (index.html = 나무 퍼팅 로봇, mujoco2.html = 나무 퍼팅 로봇 2)
const PG = Object.assign({ store: 'puttbot', stageCam: { 11: 'back', 12: 'back' }, short: {} }, window.PUTT_PAGE || {});
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
if (!window.THREE || !D || !BD) {
  $('load').textContent = !window.THREE ? '3D 라이브러리를 불러오지 못했습니다. 인터넷 연결을 확인하세요.' : 'data.js 또는 build.js 를 찾지 못했습니다.';
} else {
$('load').remove();
// 폰처럼 좁은 화면에서는 엔진 탭이 옆으로 밀리므로 지금 탭이 보이게 함
{ const nv = document.querySelector('.engines'), cur = nv && nv.querySelector('[aria-current]'); if (nv && cur && nv.scrollWidth > nv.clientWidth) nv.scrollLeft = cur.offsetLeft - (nv.clientWidth - cur.offsetWidth) / 2; }
const RAISE = 1.0, HOLD = 0.3, TAIL = 0.8;
const ORDER = BD.order;
let DV, B, PART;
const NST = BD.drives[ORDER[0]].stages.length;
let saved = {};
try { saved = JSON.parse(localStorage.getItem(PG.store) || '{}'); } catch (e) {}
const st = Object.assign({ drive: ORDER[0], mode: 'release', tilt: '0', angle: 20, look: 'human', cam: 'three', speed: 1, stage: 1 }, saved);
if (!D.drives[st.drive]) st.drive = ORDER[0];
const useDrive = () => { DV = D.drives[st.drive]; B = BD.drives[st.drive]; PART = Object.fromEntries(B.parts.map(p => [p.id, p])); };
useDrive();
st.view = location.hash === '#build' ? 'build' : 'putt';
if (!DV.tilts[st.tilt]) st.tilt = '0';
if (!D.angles.includes(st.angle)) st.angle = 20;
if (!(st.stage >= 1 && st.stage <= NST)) st.stage = 1;
const save = () => { try { const { view, ...rest } = st; localStorage.setItem(PG.store, JSON.stringify(rest)); } catch (e) {} };

// ---------- 장면 ----------
const cv = $('cv'), view = $('view');
const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xa9cfee);
scene.fog = new THREE.Fog(0xa9cfee, 14, 34);
const camera = new THREE.PerspectiveCamera(40, 1, 0.02, 100);
camera.up.set(0, 0, 1);
const controls = new THREE.OrbitControls(camera, cv);
window.__viewer = { camera, controls };   // 시험용 (카메라 위치 확인)
controls.enableDamping = true;
controls.maxPolarAngle = Math.PI * 0.495;
controls.minDistance = 0.4; controls.maxDistance = 20;
// 터치: 한 손가락 = 회전(또는 '이동' 버튼으로 위치 옮기기), 두 손가락 = 벌려 확대 + 함께 끌어 이동
controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };
controls.screenSpacePanning = true;

scene.add(new THREE.HemisphereLight(0xeaf4ff, 0x2f5a33, 0.75));
const sun = new THREE.DirectionalLight(0xffffff, 0.85);
sun.position.set(2, -3, 8); sun.target.position.set(3, 0.3, 0);
sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 20 });
sun.shadow.bias = -0.0005;
scene.add(sun, sun.target);

// 그린: 격자 한 칸 0.5 m
const tc = document.createElement('canvas'); tc.width = tc.height = 128;
const g2 = tc.getContext('2d');
g2.fillStyle = 'rgb(43,128,61)'; g2.fillRect(0, 0, 128, 128);
g2.fillStyle = 'rgb(38,115,54)'; g2.fillRect(0, 0, 64, 64); g2.fillRect(64, 64, 64, 64);
const tex = new THREE.CanvasTexture(tc);
tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(40, 40); tex.encoding = THREE.sRGBEncoding;
tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
const green = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshLambertMaterial({ map: tex }));
green.position.set(4, 0, 0); green.receiveShadow = true;
scene.add(green);

const trailGeo = new THREE.BufferGeometry();
const trail = new THREE.Line(trailGeo, new THREE.LineBasicMaterial({ color: 0xe8251a }));
scene.add(trail);

// ---------- MuJoCo 형상 → three.js ----------
const geoOf = g => {
  const s = g.size; let geo;
  switch (g.type) {
    case 2: geo = new THREE.SphereGeometry(s[0], 28, 18); break;
    case 3: geo = new THREE.CapsuleGeometry(s[0], 2 * s[1], 8, 18); geo.rotateX(Math.PI / 2); break;
    case 4: geo = new THREE.SphereGeometry(1, 28, 18); geo.scale(s[0], s[1], s[2]); break;
    case 5: geo = new THREE.CylinderGeometry(s[0], s[0], 2 * s[1], 28); geo.rotateX(Math.PI / 2); break;
    case 6: geo = new THREE.BoxGeometry(2 * s[0], 2 * s[1], 2 * s[2]); break;
    default: return null;
  }
  return geo;
};
const mm = x => Math.round(x * 1000).toLocaleString('ko-KR');
const geomText = g => {
  const s = g.size;
  switch (g.type) {
    case 2: return `구, 지름 ${mm(2 * s[0])} mm`;
    case 3: return `캡슐, 지름 ${mm(2 * s[0])} × 길이 ${mm(2 * s[1] + 2 * s[0])} mm`;
    case 4: return `타원체, ${mm(2 * s[0])} × ${mm(2 * s[1])} × ${mm(2 * s[2])} mm`;
    case 5: return `원기둥, 지름 ${mm(2 * s[0])} × 길이 ${mm(2 * s[1])} mm`;
    case 6: return `상자, ${mm(2 * s[0])} × ${mm(2 * s[1])} × ${mm(2 * s[2])} mm`;
  }
  return '';
};
let robot = null, swingRoot = null, ballRoot = null, liftRoot = null, meshes = [];
const isLift = n => /^(lift_arm|lift_hook|e_hook_servo)/.test(n);
const anchor = new THREE.Vector3(), axis = new THREE.Vector3();
function build() {
  removed.clear();   // 샘플·틸트를 바꾸면 다시 보임
  if (robot) { robot.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); scene.remove(robot); }
  const T = DV.tilts[st.tilt];
  robot = new THREE.Group(); swingRoot = new THREE.Group(); ballRoot = new THREE.Group(); liftRoot = new THREE.Group();
  swingRoot.matrixAutoUpdate = false; liftRoot.matrixAutoUpdate = false;
  robot.add(swingRoot, ballRoot, liftRoot); meshes = [];
  for (const g of T.geoms) {
    // 실제 부품 모양 (parts3d.js): 모터·드라이버·보드 등은 규격대로 그린 모양, 없으면 물리 모델의 상자·원기둥
    const real = st.real !== false && window.PARTS3D ? PARTS3D.mujoco(g, T.geoms, st.drive) : null;
    const geo = real || geoOf(g); if (!geo) continue;
    const c = real ? new THREE.Color(1, 1, 1) : new THREE.Color().setRGB(g.rgba[0], g.rgba[1], g.rgba[2]).convertSRGBToLinear();
    const mat = new THREE.MeshStandardMaterial({ color: c, vertexColors: !!real, roughness: g.shell ? 0.75 : real ? 0.5 : 0.6, metalness: real ? 0.3 : /shaft|head|axle|bearing|bolt|flange|encoder|pulley|coupling|collar/.test(g.name) && !g.shell ? 0.6 : 0, transparent: g.rgba[3] < 1, opacity: g.rgba[3] });
    const m = new THREE.Mesh(geo, mat);
    m.position.fromArray(g.pos);
    m.quaternion.set(g.quat[1], g.quat[2], g.quat[3], g.quat[0]);
    const pid = B.geomPart[g.name];
    m.userData = { g, part: pid, stage: pid ? PART[pid].stage : 1, flat: g.name === 'target' || g.name === 'target_line' };
    m.castShadow = !m.userData.flat; m.receiveShadow = !m.userData.flat;
    meshes.push(m);
    (g.part === 'swing' ? swingRoot : g.part === 'ball' ? ballRoot : isLift(g.name) ? liftRoot : robot).add(m);
  }
  anchor.fromArray(T.anchor); axis.fromArray(T.axis).normalize();
  scene.add(robot);
  applyVis();
}

// ---------- 보이기, 강조 ----------
// 삭제한 부품 (부품 id). 화면에서만 지우고, 제작 단계를 옮기거나(←/→, 단계 버튼) 화면을 바꾸면 다시 보임
const removed = new Set();
let selPart = null, loc = null;   // loc: 목록에서 골라 장착 위치를 표시 중인 부품
const GLOW = new THREE.Color(0xff8a00), SEL = new THREE.Color(0xe8251a), NONE = new THREE.Color(0);
function applyVis() {
  const ghost = st.look === 'ghost', b = st.view === 'build', spot = b && !!loc;
  for (const m of meshes) {
    const u = m.userData, shell = u.g.shell;
    let vis = shell ? st.look !== 'bare' : true;
    if (b && u.stage > st.stage) vis = false;
    if (removed.has(u.part)) vis = false;
    m.visible = vis;
    // 장착 위치를 표시하는 동안에는 고른 부품만 또렷하게, 나머지는 비쳐 보이게
    const sel = selPart && u.part === selPart, now = b && u.stage === st.stage && !spot;
    const glass = shell && ghost, fade = spot && !sel, see = glass || fade;
    const mat = m.material;
    mat.transparent = see || u.g.rgba[3] < 1; mat.opacity = glass ? 0.22 : fade ? 0.3 : u.g.rgba[3]; mat.depthWrite = !see;
    m.castShadow = !see && !u.flat;
    mat.emissive.copy(sel ? SEL : now ? GLOW : NONE);
    mat.emissiveIntensity = sel ? 0.55 : now ? 0.35 : 0;
    mat.needsUpdate = true;
  }
}

// ---------- 퍼팅 재생 ----------
let run = null, n = 0, impactF = 0, dur = 1, t = 0, playing = false;
const F = 8;
function pickRun() {
  run = DV.tilts[st.tilt].runs.find(r => r.mode === st.mode && r.angle === st.angle);
  const f = run.frames; n = f.length / F;
  impactF = n - 1;
  for (let i = 0; i < n; i++) if (Math.hypot(f[i * F + 1] - f[1], f[i * F + 2] - f[2]) > 0.001) { impactF = i; break; }
  dur = RAISE + HOLD + (n - 1) / D.fps + TAIL;
}
const ease = x => x < 0.5 ? 2 * x * x : 1 - ((-2 * x + 2) ** 2) / 2;
const qa = new THREE.Quaternion(), qb = new THREE.Quaternion();
const mA = new THREE.Matrix4(), mB = new THREE.Matrix4(), mC = new THREE.Matrix4();
const trailPts = new Float32Array(3 * 1200);
trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPts, 3));
function rotAbout(obj, q) {
  mA.makeTranslation(anchor.x, anchor.y, anchor.z);
  mB.makeRotationAxis(axis, q);
  mC.makeTranslation(-anchor.x, -anchor.y, -anchor.z);
  obj.matrix.copy(mA).multiply(mB).multiply(mC);
  obj.matrixWorldNeedsUpdate = true;
}
// 샘플5 의 들어 올리는 팔: 백스윙까지는 진자와 함께, 놓은 뒤에는 꼭대기 각도에 머묾
function setSwing(q, lift) { rotAbout(swingRoot, q); rotAbout(liftRoot, lift === undefined ? q : lift); }
function setBall(f, i0, i1, a) {
  const p = k => f[i0 * F + k] + (f[i1 * F + k] - f[i0 * F + k]) * a;
  ballRoot.position.set(p(1), p(2), p(3));
  qa.set(f[i0 * F + 5], f[i0 * F + 6], f[i0 * F + 7], f[i0 * F + 4]);
  qb.set(f[i1 * F + 5], f[i1 * F + 6], f[i1 * F + 7], f[i1 * F + 4]);
  ballRoot.quaternion.copy(qa).slerp(qb, a);
}
function pose(time) {
  const f = run.frames, th0 = f[0];
  let q, i0 = 0, i1 = 0, a = 0, phase;
  if (time < RAISE) { q = th0 * ease(time / RAISE); phase = '백스윙'; }
  else if (time < RAISE + HOLD) { q = th0; phase = '백스윙 꼭대기'; }
  else {
    const s = (time - RAISE - HOLD) * D.fps;
    i0 = Math.min(n - 1, Math.floor(s)); i1 = Math.min(n - 1, i0 + 1); a = Math.min(1, s - i0);
    q = f[i0 * F] + (f[i1 * F] - f[i0 * F]) * a;
    phase = i0 < impactF ? (st.mode === 'motor' ? '모터 스윙' : '다운스윙') : i0 < n - 1 ? '공이 굴러가는 중' : '정지';
  }
  setSwing(q, time < RAISE + HOLD ? q : th0); setBall(f, i0, i1, a);
  let k = 0;
  for (let i = impactF; i <= i0 && k < 1200; i++, k++) {
    trailPts[3 * k] = f[i * F + 1]; trailPts[3 * k + 1] = f[i * F + 2]; trailPts[3 * k + 2] = 0.002;
  }
  trailGeo.setDrawRange(0, k); trailGeo.attributes.position.needsUpdate = true;
  $('phase').textContent = phase;
  $('hT').textContent = Math.max(0, time - RAISE - HOLD).toFixed(2);
  $('hQ').textContent = (q * 180 / Math.PI).toFixed(1);
  $('hD').textContent = (ballRoot.position.x - f[1]).toFixed(2);
  $('tl').value = Math.round(1000 * time / dur);
}
function poseRest() {
  setSwing(0); setBall(run.frames, 0, 0, 0); trailGeo.setDrawRange(0, 0);
}

// ---------- 카메라 ----------
const CAMS = {
  three: { label: '사선', pos: [-1.5, -2.6, 1.6], at: [0.5, 0.25, 0.6] },
  face: { label: '정면', pos: [0.2, -3.0, 0.9], at: [0.2, 0.25, 0.65] },
  back: { label: '뒤', pos: [0.9, 3.2, 1.7], at: [0, 0.35, 0.7] },
  line: { label: '타깃 방향', pos: [-2.6, 0.05, 1.1], at: [1.5, 0.05, 0.3] },
  top: { label: '위에서', pos: [2.5, -0.6, 7.5], at: [2.5, 0, 0] },
  follow: { label: '공 따라가기', pos: [-1.2, -1.4, 0.8], at: [0.2, 0, 0] },
};
function setCam() {
  const c = CAMS[st.cam];
  camera.position.fromArray(c.pos); controls.target.fromArray(c.at); controls.update();
}
// ---------- 시점 조작 버튼 (마우스 오른쪽 버튼이나 휠이 없는 폰·태블릿용) ----------
function setDrag(pan) {
  controls.touches.ONE = pan ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE;
  controls.mouseButtons.LEFT = pan ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE;
  controls.mouseButtons.RIGHT = pan ? THREE.MOUSE.ROTATE : THREE.MOUSE.PAN;
  $('padRot').setAttribute('aria-pressed', String(!pan)); $('padPan').setAttribute('aria-pressed', String(pan));
  $('padHint').textContent = pan ? '한 손가락: 위치 옮기기 · 두 손가락: 벌리면 확대' : '한 손가락: 회전 · 두 손가락: 벌리면 확대, 함께 끌면 이동';
}
function zoomBy(f) {
  const off = camera.position.clone().sub(controls.target);
  off.setLength(Math.max(controls.minDistance, Math.min(controls.maxDistance, off.length() * f)));
  camera.position.copy(controls.target).add(off); controls.update();
}
$('padRot').onclick = () => setDrag(false);
$('padPan').onclick = () => setDrag(true);
$('padIn').onclick = () => zoomBy(0.8);
$('padOut').onclick = () => zoomBy(1.25);
$('padHome').onclick = () => setCam();
setTimeout(() => { $('padHint').hidden = true; }, 8000);

// ---------- 패널 공통 ----------
const seg = (el, items, key, after) => {
  el.innerHTML = items.map(([v, l]) => `<button data-v="${v}" aria-pressed="${String(st[key]) === String(v)}">${l}</button>`).join('');
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const v = b.dataset.v; st[key] = typeof st[key] === 'number' ? Number(v) : v;
    for (const x of el.children) x.setAttribute('aria-pressed', String(x.dataset.v === v));
    save(); after();
  };
};
const press = (el, v) => { for (const x of el.children) x.setAttribute('aria-pressed', String(x.dataset.v === String(v))); };
const fmt = (x, d) => Number(x).toFixed(d);

// ---------- 퍼팅 패널 ----------
function drawBars() {
  const runs = DV.tilts[st.tilt].runs.filter(r => r.mode === st.mode);
  const max = Math.max(...Object.values(D.drives).flatMap(d => Object.values(d.tilts)).flatMap(x => x.runs).filter(r => r.mode === st.mode).map(r => r.result.dist));
  const lift = DV.tilts[st.tilt].est.lift;
  $('sAng').innerHTML = runs.map(r => `<button data-v="${r.angle}" class="${r.angle > lift ? 'over' : ''}" aria-pressed="${r.angle === st.angle}" ${r.angle > lift ? `title="이 샘플의 모터로는 약 ${Math.floor(lift)}°까지만 들 수 있습니다"` : ''}><span>${r.angle}°</span><i style="width:${(100 * r.result.dist / max).toFixed(1)}%"></i><span>${fmt(r.result.dist, 2)} m</span></button>`).join('');
}
$('sAng').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  st.angle = Number(b.dataset.v); save(); restart();
};
function drawRes() {
  const r = run.result, p = run.predict;
  const cells = [
    ['big', '공 이동 거리', fmt(r.dist, 2), 'm', fmt(p.dist, 2)],
    ['', '헤드 속도', fmt(r.head, 2), 'm/s', fmt(p.head, 2)],
    ['', '공 속도', fmt(r.ball, 2), 'm/s', fmt(p.ball, 2)],
    ['', '좌우 오차', fmt(r.side, 1), 'mm', ''],
  ];
  if (st.mode === 'motor') cells.push(['', '최대 모터 토크', fmt(r.peak, 2), 'N·m', '']);
  $('res').innerHTML = cells.map(([c, l, v, u, e]) => `<div class="${c}"><small>${l}</small><b>${v}</b> ${u}${e ? `<em>(${e})</em>` : ''}</div>`).join('');
  const lift = DV.tilts[st.tilt].est.lift, over = st.angle > lift, smp = BD.samples[st.drive];
  $('warn').hidden = !over;
  if (over) $('warn').innerHTML = `<b>${esc(smp.label)}의 모터(회전축 ${fmt(DV.tau, 1)} N·m)로는 백스윙 약 ${Math.floor(lift)}°까지만 들어 올릴 수 있습니다.</b> ` +
    (st.mode === 'motor' ? '이 각도에서는 꼭대기에서 진자가 처져 결과가 예상값과 달라집니다. 실제로는 만들 수 없는 경우입니다.'
      : '중력 릴리스 결과 자체는 맞지만, 이 각도로는 손으로 들어 걸쇠에 걸어야 합니다.');
  drawCard();
}
function drawCard() {
  const smp = BD.samples[st.drive], lift = DV.tilts[st.tilt].est.lift;
  const liftTxt = lift >= 35 ? '35° 이상' : `약 ${Math.floor(lift)}°`;
  const cmp = BD.compare, col = ORDER.indexOf(st.drive) + 1;
  $('sampCard').innerHTML = `<h2>구동 방식 (오른쪽 위에서 바꾸기)</h2><h3>${esc(smp.label)} · ${esc(smp.title)}<span class="badge">${esc(smp.badge)}</span></h3>
    <p>${esc(smp.summary)}</p>
    <ul class="pc">${smp.pros.map(x => `<li class="pro">${esc(x)}</li>`).join('')}${smp.cons.map(x => `<li class="con">${esc(x)}</li>`).join('')}</ul>
    <p class="lift">모터로 들 수 있는 백스윙: <b>${liftTxt}</b> (틸트 ${st.tilt}°, 필요 토크 ${fmt(DV.tilts[st.tilt].est.mgl, 1)} N·m × sin 각도, 회전축 최대 ${fmt(DV.tau, 1)} N·m)</p>
    <details><summary>샘플 다른 점 비교</summary><div class="tbl"><table><thead><tr>${cmp.head.map((h, i) => `<th class="${i === col ? 'on' : ''}">${esc(h)}</th>`).join('')}</tr></thead>
    <tbody>${cmp.rows.map(r => `<tr>${r.map((c, i) => `<td class="${i === col ? 'on' : ''}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`;
  $('hSample').textContent = `${smp.label} · ${smp.title}`;
}
function restart() {
  pickRun(); drawBars(); drawRes();
  if (st.view !== 'putt') { poseRest(); return; }
  t = 0; playing = true; $('pp').textContent = '일시정지'; pose(0);
}

// ---------- 제작 단계 패널 ----------
const W_KIND = '나무 부재', S_KIND = '외형 (선택)', T_KIND = '시험 용품', M_KIND = '제작 부품';
const buyLinks = x => (x.buy || []).map(b => `<a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.shop)}</a>`).join('');
$('nSteps').textContent = `완성까지 ${NST}단계`;
function drawStage() {
  const s = B.stages[st.stage - 1];
  $('steps').innerHTML = B.stages.map(x => `<li><button data-v="${x.n}" class="${x.n < st.stage ? 'done' : ''}" aria-pressed="${x.n === st.stage}"><span>${x.n}</span>${esc(x.title)}</button></li>`).join('');
  const ps = B.parts.filter(p => p.stage === s.n);
  const fig = s.image ? `<a class="fig" href="${esc(s.image.src)}" target="_blank" rel="noopener"><img src="${esc(s.image.src)}" alt="${esc(s.image.alt)}"><span>배선도 크게 보기</span></a>` : '';
  const tbl = s.table ? `<h2>핀 배치</h2><div class="tbl"><table><thead><tr>${s.table.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
  const ext = s.extras && s.extras.length ? `<h2>모델에 없는 부품 (구입처 검색)</h2><ul class="extras">${s.extras.map(x => `<li>${esc(x.name)}<div class="buy">${buyLinks(x)}</div></li>`).join('')}</ul>` : '';
  $('stage').innerHTML = `<h3>${s.n}. ${esc(s.title)}</h3><p>${esc(s.goal)}</p>${fig}
    <h2>작업</h2><ol>${s.steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>
    <h2>확인할 것</h2><ul>${s.check.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${tbl}
    <h2>이번 단계 부품 (누르면 장착 위치)</h2><div class="chips">${ps.map(p => `<button data-p="${esc(p.id)}" aria-pressed="${p.id === selPart}">${esc(p.name)}</button>`).join('')}</div>${ext}`;
  $('hStage').textContent = `${s.n} / ${NST}단계`;
  $('hStageName').textContent = s.title;
  $('prev').disabled = st.stage <= 1; $('next').disabled = st.stage >= NST;
  $('next').textContent = st.stage >= NST ? '완성' : '다음 단계';
  for (const x of $('plist').children) x.classList.toggle('now', PART[x.dataset.p].stage === st.stage);
  if (selPart && PART[selPart] && !$('info').hidden) $('infoGo').textContent = goLabel(PART[selPart]);
  applyVis();
}
// 기둥 뒷면에 붙는 부품이 많은 단계는 카메라를 뒤로 돌려 보여 줌
const STAGE_CAM = PG.stageCam;
const goStage = k => {
  k = Math.max(1, Math.min(NST, k));
  const moved = k !== st.stage; st.stage = k; save();
  removed.clear();         // 단계를 옮기면(화살표·단계 버튼) 삭제한 부품이 다시 보임
  if (moved) clearLoc();   // 단계를 옮기면 장착 위치 표시는 끝
  drawStage();
  if (moved && STAGE_CAM[k] && st.cam !== STAGE_CAM[k]) { st.cam = STAGE_CAM[k]; press($('sCam'), st.cam); save(); setCam(); }
};
$('steps').onclick = e => { const b = e.target.closest('button'); if (b) goStage(Number(b.dataset.v)); };
$('stage').onclick = e => { const b = e.target.closest('button[data-p]'); if (b) locatePart(b.dataset.p); };
$('prev').onclick = () => goStage(st.stage - 1);
$('next').onclick = () => goStage(st.stage + 1);

// ---------- 구입할 하드웨어 (오른쪽 맨 아래) ----------
const won = x => Math.round(x).toLocaleString('ko-KR');
const SHEET_URL = 'https://docs.google.com/spreadsheets/d/1svZCRqMcRmBPyQ8IyTZuJnYFnvdGEnGDhzoMfDPkcZA/edit';
const hwLink = r => `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.shop)}</a>`;
function drawHW() {
  const H = B.hw, smp = BD.samples[st.drive];
  $('hwBox').innerHTML = `<h2>구입할 하드웨어 · ${esc(smp.label)} (재료 제외)</h2>
    <p>나무·퍼터·외형 재료는 뺐습니다. 가격은 VAT 포함, 2026-12-15~17 조회값이며 배송비는 별도입니다. 되도록 디바이스마트 상품으로 골랐고, 품절이나 디바이스마트에 없는 품목은 ‘확인할 것’에 적었습니다. ‘어림’은 세 쇼핑몰에서 상품을 못 찾았거나 가격이 표시되지 않은 것이고, 링크는 검색 결과입니다. 링크를 누르면 상품 페이지가 새 창으로 열립니다.</p>
    <div class="tbl"><table><thead><tr><th>부품</th><th>수량</th><th>대략 가격</th><th>구입처</th></tr></thead>
    <tbody>${H.rows.map(r => `<tr data-parts="${esc(r.parts.join(' '))}"><td>${esc(r.name)}<small>${esc(r.item)}${r.note ? ' · ' + esc(r.note) : ''}</small></td><td class="n">${r.qty}</td><td class="n">${won(r.qty * r.price)}원${r.approx ? '<small>어림</small>' : ''}</td><td>${hwLink(r)}</td></tr>`).join('')}</tbody>
    <tfoot><tr><td>합계</td><td></td><td class="n">약 ${won(H.total)}원</td><td></td></tr></tfoot></table></div>
    <p>샘플별 구입 목록 (구글 시트): <a href="${SHEET_URL}" target="_blank" rel="noopener" style="word-break:break-all">${SHEET_URL}</a></p>`;
  markHW();
}
function markHW() {
  for (const tr of $('hwBox').querySelectorAll('tbody tr')) tr.className = selPart && tr.dataset.parts.split(' ').includes(selPart) ? 'on' : '';
}
drawHW();

// ---------- 부품 정보 ----------
function showPart(pid, mesh) {
  const p = PART[pid]; if (!p) return;
  if (loc && loc !== pid) clearLoc();
  selPart = pid;
  const g = mesh ? mesh.userData.g : DV.tilts[st.tilt].geoms.find(x => p.geoms.includes(x.name));
  $('infoKind').textContent = `${p.kind} · ${p.stage}단계 ${B.stages[p.stage - 1].title}`;
  $('infoName').textContent = p.name;
  $('infoSpec').textContent = p.spec;
  $('infoSize').textContent = p.size;
  $('infoQty').textContent = p.qty;
  $('infoGeom').textContent = g ? geomText(g) : '';
  $('infoNote').textContent = p.note;
  const hw = B.hw.rows.filter(r => r.parts.includes(pid)), skip = B.hw.skip[pid];
  $('infoPrice').innerHTML = hw.length ? hw.map(r => `<div>약 ${won(r.qty * r.price)}원${r.qty > 1 ? ` (${r.qty}개)` : ''}${r.approx ? ' (어림)' : ''} · ${hwLink(r)}<small> ${esc(r.item)}</small></div>`).join('')
    : esc(skip || ([W_KIND, S_KIND, T_KIND, M_KIND].includes(p.kind) ? '재료 또는 직접 만드는 부품 (구입 목록 제외)' : '구입 목록에 없음 (모델에 없는 부품은 검색 링크 참고)'));
  const hasBuy = !!(p.buy && p.buy.length);
  $('infoBuyT').hidden = $('infoBuy').hidden = !hasBuy;
  const prod = hasBuy && p.buy.some(b => b.product);
  $('infoBuy').innerHTML = hasBuy ? buyLinks(p) + `<small>${prod ? '‘(상품)’ 은 웹 검색으로 찾은 상품 페이지이고, 나머지는 ' : ''}‘${esc(p.buyKeyword)}’ 검색 결과로 연결됩니다. 규격을 확인하고 고르세요.</small>` : '';
  $('infoHint').hidden = !(p.kind.startsWith('외형') && st.look === 'human');
  $('infoLocT').hidden = $('infoLoc').hidden = loc !== pid;
  $('infoLoc').textContent = loc === pid ? locText(pid) : '';
  $('infoGo').textContent = goLabel(p);
  $('infoGo').disabled = loc === pid;
  $('infoGo').onclick = () => locatePart(pid);
  $('info').hidden = false;
  applyVis(); markHW(); syncLists();
}
function hidePart() { selPart = null; $('info').hidden = true; clearLoc(); applyVis(); markHW(); syncLists(); }
function goLabel(p) {
  return loc === p.id ? '장착 위치 표시 중' : st.view === 'build' && st.stage === p.stage ? '장착 위치 보기' : `${p.stage}단계로 가서 장착 위치 보기`;
}

// ---------- 전체 부품 목록 (지금 고른 샘플의 부품) ----------
function drawParts() {
  const q = $('pq').value.trim().toLowerCase();
  const list = B.parts.filter(p => !q || p.name.toLowerCase().includes(q) || p.kind.toLowerCase().includes(q));
  $('plist').innerHTML = list.map(p => `<button data-p="${esc(p.id)}" class="${p.stage === st.stage ? 'now' : ''}" aria-pressed="${p.id === selPart}" title="${p.stage}단계 ${esc(B.stages[p.stage - 1].title)}"><i>${p.stage}</i>${esc(p.name)}</button>`).join('');
  $('pNone').hidden = list.length > 0;
  $('nParts').textContent = `전체 부품 ${B.parts.length}개 · 누르면 처음 쓰이는 단계로 가서 장착 위치 표시 (숫자는 단계)`;
}
function syncLists() {
  for (const x of document.querySelectorAll('#plist button, #stage .chips button')) x.setAttribute('aria-pressed', String(x.dataset.p === selPart));
}
$('plist').onclick = e => {
  const b = e.target.closest('button[data-p]'); if (!b) return;
  const y = b.getBoundingClientRect().top;
  locatePart(b.dataset.p);
  $('side').scrollTop += b.getBoundingClientRect().top - y;   // 단계 설명 길이가 바뀌어도 목록은 제자리에
};
$('pq').oninput = drawParts;

// ---------- 장착 위치 표시 ----------
const marks = $('marks'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let anchors = [], fly = null;
const v3 = new THREE.Vector3(), inv = new THREE.Matrix4();
const partMeshes = pid => meshes.filter(m => m.userData.part === pid);
// 부품이 놓인 자리(월드 좌표 상자). 좌우 가새처럼 수량만큼 따로 있는 부품은 하나씩 표시
function partAnchors(pid) {
  robot.updateMatrixWorld(true);
  const ms = partMeshes(pid); if (!ms.length) return [];
  const qty = parseInt(PART[pid].qty, 10) || 1;
  return (qty > 1 && ms.length === qty ? ms.map(m => [m]) : [ms]).map(g => {
    const box = new THREE.Box3(); for (const m of g) box.expandByObject(m);
    return { meshes: g, box, c: box.getCenter(new THREE.Vector3()) };
  });
}
function allBox() { const b = new THREE.Box3(); for (const a of anchors) b.union(a.box); return b; }
// 부품 안쪽을 2 cm 간격으로 찍은 점(월드 좌표). 맞닿는 부품을 찾을 때 씀
function lattice(m) {
  if (m.userData.pts) return m.userData.pts;
  const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox();
  const bb = g.boundingBox, s = bb.getSize(new THREE.Vector3());
  const n = [s.x, s.y, s.z].map(d => Math.max(2, Math.min(40, Math.ceil(d / 0.02) + 1))), pts = [];
  for (let i = 0; i < n[0]; i++) for (let j = 0; j < n[1]; j++) for (let k = 0; k < n[2]; k++)
    pts.push(new THREE.Vector3(bb.min.x + s.x * i / (n[0] - 1), bb.min.y + s.y * j / (n[1] - 1), bb.min.z + s.z * k / (n[2] - 1)).applyMatrix4(m.matrixWorld));
  return m.userData.pts = pts;
}
// a 의 점이 b 의 상자(5 mm 여유) 안에 들어가는지
function touches(a, b) {
  const bb = b.geometry.boundingBox || (b.geometry.computeBoundingBox(), b.geometry.boundingBox), E = 0.005;
  inv.copy(b.matrixWorld).invert();
  return lattice(a).some(p => { v3.copy(p).applyMatrix4(inv); return v3.x > bb.min.x - E && v3.x < bb.max.x + E && v3.y > bb.min.y - E && v3.y < bb.max.y + E && v3.z > bb.min.z - E && v3.z < bb.max.z + E; });
}
// 이 단계까지 붙은 부품 가운데 맞닿는 것의 이름(먼저 붙은 순서)
function neighbors(pid) {
  const p = PART[pid], mine = partMeshes(pid), found = new Set(), area = allBox().expandByScalar(0.01), ob = new THREE.Box3();
  for (const o of meshes) {
    const id = o.userData.part;
    if (!id || id === pid || found.has(id) || o.userData.flat || !PART[id] || PART[id].stage > p.stage || PART[id].kind === '시험 용품') continue;
    if (!ob.setFromObject(o).intersectsBox(area)) continue;
    if (mine.some(m => touches(m, o) || touches(o, m))) found.add(id);
  }
  return [...found].sort((a, b) => PART[a].stage - PART[b].stage).map(id => PART[id].name);
}
const colY = () => { const c = DV.tilts[st.tilt].geoms.find(g => g.name === 'column'); return c ? c.pos[1] : 0.42; };
function locText(pid) {
  const p = PART[pid];
  if (!anchors.length) return '3D 모델에는 그리지 않은 부품입니다. 이 단계의 작업 설명과 배선도를 보세요.';
  if (p.kind === '시험 용품') return '그린 위 · 로봇 앞 타깃 라인';
  const b = allBox(), c = b.getCenter(new THREE.Vector3()), out = [];
  const lo = Math.max(0, Math.round(b.min.z * 100)), hi = Math.round(b.max.z * 100);
  out.push(b.max.z < 0.12 ? '바닥 위' : hi - lo > 25 ? `바닥에서 ${lo}~${hi} cm 높이에 걸쳐` : `바닥에서 약 ${Math.round(c.z * 100)} cm 높이`);
  if (pid !== 'column' && pid !== 'base') {
    const dy = c.y - colY();
    if (Math.abs(dy) > 0.06) out.push(dy < 0 ? '기둥 앞쪽(공 쪽)' : '기둥 뒤쪽');
  }
  const xs = anchors.map(a => a.c.x);
  if (anchors.length > 1 && Math.max(...xs) - Math.min(...xs) > 0.08) out.push('좌우 양쪽');
  else if (Math.abs(c.x) > 0.08 && b.max.x - b.min.x < 1) out.push(c.x > 0 ? '타깃 쪽' : '타깃 반대쪽');
  const nb = neighbors(pid);
  if (nb.length) out.push(`${p.kind.startsWith('외형') ? '감싸는 부품' : '맞닿는 부품'}: ${nb.slice(0, 4).join(', ')}${nb.length > 4 ? ' 등' : ''}`);
  return out.join(' · ');
}
function markPart(pid) {
  loc = pid; anchors = partAnchors(pid);
  const more = anchors.length > 1 ? ` (${anchors.length}곳)` : '';
  marks.innerHTML = anchors.map(() => '<div class="mk"></div>').join('') + (anchors.length ? `<div class="mkL">${esc(PART[pid].name)} 장착 위치${more}</div>` : '');
  $('tip').hidden = true; $('info').classList.add('loc');
  placeMarks();
}
function clearLoc() {
  if (!loc) return;
  loc = null; anchors = []; fly = null; marks.innerHTML = '';
  $('tip').hidden = st.view !== 'build'; $('info').classList.remove('loc');
  $('infoLocT').hidden = $('infoLoc').hidden = true;
  if (selPart && PART[selPart] && !$('info').hidden) { $('infoGo').disabled = false; $('infoGo').textContent = goLabel(PART[selPart]); }
}
// 표시 고리와 이름표를 화면 좌표로 옮김(매 프레임)
function placeMarks() {
  if (!anchors.length) return;
  const w = view.clientWidth, h = view.clientHeight, els = marks.children, L = els[anchors.length];
  let first = true;
  anchors.forEach((a, i) => {
    v3.copy(a.c).project(camera);
    const on = v3.z < 1 && a.meshes.some(m => m.visible), x = (v3.x * 0.5 + 0.5) * w, y = (-v3.y * 0.5 + 0.5) * h;
    els[i].hidden = !on;
    els[i].style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    if (on && first) { first = false; L.style.transform = `translate(${Math.max(100, Math.min(w - 100, x)).toFixed(1)}px,${Math.max(76, y).toFixed(1)}px) translate(-50%,-100%)`; }
  });
  L.hidden = first;
}
// 부품이 가운데 오도록 카메라를 옮김. 기둥 뒤에 붙는 부품은 뒤에서 봄
function flyTo() {
  if (!anchors.length) return;
  const b = allBox(), c = b.getCenter(new THREE.Vector3()), r = b.getSize(new THREE.Vector3()).length() / 2;
  const dir = (c.y > colY() + 0.06 ? new THREE.Vector3(0.5, 0.8, 0.36) : new THREE.Vector3(-0.5, -0.8, 0.36)).normalize();
  const pos = c.clone().addScaledVector(dir, Math.min(7, Math.max(1.5, 3 * r + 0.9)));
  if (st.cam === 'follow') { st.cam = 'three'; press($('sCam'), 'three'); save(); }
  if (still) { camera.position.copy(pos); controls.target.copy(c); controls.update(); placeMarks(); return; }
  fly = { t: 0, p0: camera.position.clone(), a0: controls.target.clone(), p1: pos, a1: c };
}
// 목록에서 부품 이름을 눌렀을 때: 처음 쓰이는 단계로 가서 장착 위치를 표시
function locatePart(pid) {
  const p = PART[pid]; if (!p) return;
  if (st.view !== 'build') setView('build');
  goStage(p.stage);
  if (p.kind.startsWith('외형') && st.look === 'bare') { st.look = 'human'; press($('sLook'), 'human'); save(); }
  markPart(pid); showPart(pid, null); flyTo();
  if (matchMedia('(max-width:860px)').matches) view.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' });
}
$('infoX').onclick = hidePart;
// 고른 부품만 화면에서 지움 (버튼 또는 Delete 키)
function removePart() { if (!selPart) return; removed.add(selPart); hidePart(); }
$('infoDel').onclick = removePart;
window.__viewer.removed = removed;

const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
let down = null;
cv.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; fly = null; });
cv.addEventListener('pointerup', e => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
  const r = cv.getBoundingClientRect();
  ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ptr, camera);
  const pick = meshes.filter(m => m.visible && !(st.look === 'ghost' && m.userData.g.shell));
  const hit = ray.intersectObjects(pick, false)[0];
  if (hit && hit.object.userData.part) showPart(hit.object.userData.part, hit.object);
  else hidePart();
});

// ---------- 화면 전환 ----------
function setView(v) {
  st.view = v; press($('sView'), v); removed.clear();
  const b = v === 'build';
  $('pPutt').hidden = b; $('pBuild').hidden = !b; if ($('stepNav')) $('stepNav').hidden = !b;
  $('hudPutt').hidden = b; $('play').hidden = b; $('hudBuild').hidden = !b; $('tip').hidden = !b;
  if (location.hash !== '#' + v) history.replaceState(null, '', '#' + v);
  if (b) { playing = false; poseRest(); drawStage(); }
  else { clearLoc(); restart(); }
  applyVis();
}
seg($('sView'), [['putt', '퍼팅 시뮬레이션'], ['build', '제작 단계']], 'view', () => setView(st.view));
seg($('sMode'), [['release', '중력 릴리스'], ['motor', '모터 구동']], 'mode', restart);
// 샘플5(웜기어)처럼 중력 릴리스만 되는 샘플은 모터 구동 버튼을 끔
function fixMode() {
  const ok = DV.modes || D.modes;
  if (!ok.includes(st.mode)) { st.mode = ok[0]; press($('sMode'), st.mode); }
  for (const b of $('sMode').children) { b.disabled = !ok.includes(b.dataset.v); b.title = b.disabled ? '이 샘플은 중력 릴리스만 됩니다 (웜기어는 모터로 스윙할 수 없음)' : ''; }
}
fixMode();
seg($('sTilt'), Object.keys(DV.tilts).map(k => [k, k + '°']), 'tilt', () => { const keep = loc; build(); restart(); if (keep) markPart(keep); if (selPart) showPart(selPart, null); });
const SHORT = PG.short;
seg($('sSample'), ORDER.map(k => [k, `<b>${esc(BD.samples[k].label)}</b><small>${esc(SHORT[k] || BD.samples[k].title)}</small>`]), 'drive', () => {
  useDrive(); fixMode(); clearLoc(); build(); drawHW(); drawParts();
  if (selPart && !PART[selPart]) hidePart();
  if (st.view === 'build') { drawStage(); drawCard(); } else restart();
  if (selPart) showPart(selPart, null);
});
for (const b of $('sSample').children) b.title = BD.samples[b.dataset.v].title;
seg($('sLook'), [['human', '사람 모습'], ['ghost', '반투명'], ['bare', '나무 기구만']], 'look', () => { applyVis(); if (selPart) showPart(selPart, null); });
seg($('sCam'), Object.entries(CAMS).map(([k, c]) => [k, c.label]), 'cam', setCam);
seg($('spd'), [[0.25, '¼×'], [0.5, '½×'], [1, '1×']], 'speed', () => {});
$('pp').onclick = () => {
  if (!playing && t >= dur) t = 0;
  playing = !playing; $('pp').textContent = playing ? '일시정지' : '재생';
};
$('tl').oninput = e => { t = dur * e.target.value / 1000; playing = false; $('pp').textContent = '재생'; pose(t); };
addEventListener('keydown', e => {
  if (e.key === 'Escape') { hidePart(); return; }
  const tg0 = e.target;
  if ((e.key === 'Delete' || e.key === 'Backspace') && selPart && !$('info').hidden && !(tg0.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tg0.tagName))) {
    e.preventDefault(); removePart(); return;
  }
  // 제작 단계 ←/→: 단계 버튼 등을 누른 뒤(포커스가 버튼에 있어도) 동작. 글자 입력칸·슬라이더에서는 원래 동작
  const tg = e.target, typing = tg.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName);
  // 퍼팅 장면에서 ← : 완성 바로 앞 제작 단계(NST-1)로
  if (st.view === 'putt' && e.key === 'ArrowLeft' && !typing && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
    e.preventDefault(); setView('build'); goStage(NST - 1); return;
  }
  if (st.view === 'build' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !typing && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
    e.preventDefault();
    if (e.key === 'ArrowRight' && st.stage >= NST) setView('putt'); // 완성 단계에서 → : 퍼팅 장면으로
    else goStage(st.stage + (e.key === 'ArrowRight' ? 1 : -1));
    return;
  }
  if (tg !== document.body) return;
  if (e.code === 'Space' && st.view === 'putt') { e.preventDefault(); $('pp').click(); }
});
addEventListener('hashchange', () => { const v = location.hash === '#build' ? 'build' : 'putt'; if (v !== st.view) setView(v); });

const ro = new ResizeObserver(() => {
  const w = view.clientWidth, h = view.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
});
ro.observe(view);

build(); setCam(); pickRun(); drawCard(); drawParts(); setView(st.view);
if (st.view === 'putt' && matchMedia('(prefers-reduced-motion: reduce)').matches) {
  playing = false; $('pp').textContent = '재생';
  t = RAISE + HOLD + (impactF + 10) / D.fps; pose(t);
}
let last = performance.now();
const follow = new THREE.Vector3();
renderer.setAnimationLoop(now => {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (playing && st.view === 'putt') {
    t += dt * st.speed;
    if (t >= dur) { t = dur; playing = false; $('pp').textContent = '다시 재생'; }
    pose(t);
  }
  if (st.cam === 'follow') {
    follow.set(ballRoot.position.x, ballRoot.position.y, 0);
    const d = follow.clone().sub(controls.target).multiplyScalar(Math.min(1, dt * 4));
    controls.target.add(d); camera.position.add(d);
  }
  if (fly) {
    fly.t = Math.min(1, fly.t + dt / 0.7); const k = ease(fly.t);
    camera.position.lerpVectors(fly.p0, fly.p1, k); controls.target.lerpVectors(fly.a0, fly.a1, k);
    if (fly.t >= 1) fly = null;
  }
  controls.update();
  placeMarks();
  renderer.render(scene, camera);
});
}
}
