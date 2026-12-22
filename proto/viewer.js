// Rapier·Havok·Jolt 탭이 함께 쓰는 화면: three.js 로 그리고, 각 엔진으로 퍼팅을 그 자리에서 계산합니다.
// 엔진마다 다른 것은 cfg 로 받습니다:
//   cfg.engine (이름), cfg.load() (엔진 모듈), cfg.version(E), cfg.S (simulate, solve, predict), cfg.robot (부품·단계·형상·자세),
//   cfg.title, cfg.lede, cfg.card (설계 카드), cfg.note (물리 설명), cfg.storeKey (저장 이름), cfg.page (이 페이지 파일 이름)
import { BALL_R, CUP_R, CUP_D, PAST, greenMesh } from './common.js';
import { geomText, METAL } from './parts.js';
import { ENGINES, COMPARE } from './robots.js';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (x, d) => Number(x).toFixed(d);
const deg = r => r * 180 / Math.PI, rad = d => d * Math.PI / 180;
const ease = x => x < 0.5 ? 2 * x * x : 1 - ((-2 * x + 2) ** 2) / 2;

function layout(cfg) {
  const nav = ENGINES.map(e => `<a href="${e.href}"${e.href === cfg.page ? ' aria-current="page"' : ''}><b>${e.name}</b>${esc(e.robot)}</a>`).join('');
  $('app').innerHTML = `
  <header>
    <nav class="engines" aria-label="물리 엔진">${nav}</nav>
    <h1>${esc(cfg.title)}</h1>
    <div class="seg tabs" id="sView"></div>
    <p id="lede">${esc(cfg.lede)}</p>
  </header>
  <section class="view" id="view">
    <canvas id="cv" aria-label="${esc(cfg.title)} 3D 장면. 부품을 클릭하면 정보가 나옵니다."></canvas>
    <div class="load" id="load">3D 라이브러리와 ${esc(cfg.engine)} 물리 엔진을 불러오는 중…</div>
    <div id="marks" aria-hidden="true"></div>
    <div class="hud" id="hudPutt">
      <div class="red" id="phase">준비</div>
      <div>시간<b id="hT">0.00</b> s</div>
      <div>헤드<b id="hV">0.00</b> m/s</div>
      <div>공 이동<b id="hD">0.00</b> m</div>
      <div>조준<b id="hA">0.0</b>°</div>
    </div>
    <div class="hud" id="hudBuild" hidden><div class="red" id="hStage">1단계</div><div id="hStageName"></div></div>
    <div class="busy" id="busy" hidden>${esc(cfg.engine)} 로 계산 중…</div>
    <div class="pad" id="pad" role="group" aria-label="시점 조작">
      <div class="hint" id="padHint">한 손가락: 회전 · 두 손가락: 벌리면 확대, 함께 끌면 이동</div>
      <div class="row" role="group" aria-label="한 손가락으로 끌 때">
        <button id="padRot" aria-pressed="true">회전</button><button id="padPan" aria-pressed="false">이동</button>
      </div>
      <div class="row">
        <button id="padIn" aria-label="확대"><b>+</b></button><button id="padOut" aria-label="축소"><b>−</b></button><button id="padHome" aria-label="처음 시점으로">처음</button>
      </div>
    </div>
    <div class="play" id="play">
      <button id="pp" aria-label="재생 또는 일시정지">재생</button>
      <input id="tl" type="range" min="0" max="1000" value="0" aria-label="재생 위치">
      <div class="seg" id="spd"></div>
    </div>
    <div class="tip" id="tip" hidden>주황색으로 빛나는 것이 이번 단계에 새로 붙는 부품입니다. 클릭하면 정보가 나옵니다.</div>
    <div id="info" hidden role="dialog" aria-labelledby="infoName">
      <button id="infoX" aria-label="부품 정보 닫기">×</button>
      <small id="infoKind"></small>
      <h3 id="infoName"></h3>
      <dl>
        <dt>규격</dt><dd id="infoSpec"></dd>
        <dt>치수</dt><dd id="infoSize"></dd>
        <dt>수량</dt><dd id="infoQty"></dd>
        <dt id="infoGeomT">모델 형상</dt><dd id="infoGeom"></dd>
        <dt id="infoLocT" hidden>장착 위치</dt><dd id="infoLoc" hidden></dd>
        <dt>대략 가격</dt><dd id="infoPrice"></dd>
        <dt id="infoBuyT">구입처</dt><dd id="infoBuy" class="buy"></dd>
      </dl>
      <p id="infoNote"></p>
      <p class="note" id="infoHint" hidden></p>
      <button id="infoGo"></button>
      <button id="infoDel" title="이 부품만 화면에서 지웁니다. 제작 단계를 옮기면 다시 보입니다.">삭제 (Delete 키)</button>
    </div>
  </section>
  <aside id="side">
    <div class="card" id="sampCard"></div>
    <div id="pPutt">
      <div><h2>세기와 조준</h2><div class="seg" id="sMode"></div></div>
      <div class="manual" id="manual" hidden>
        <label>헤드 속도 <output id="oSpeed"></output><input type="range" id="rSpeed" min="0.4" max="2.8" step="0.01"></label>
        <label>조준 (+ 는 왼쪽) <output id="oAim"></output><input type="range" id="rAim" min="-10" max="10" step="0.05"></label>
        <button id="fromRobot">로봇 계산값 가져오기</button>
      </div>
      <div style="margin-top:18px"><h2>홀 거리와 필요한 헤드 속도 (평지 해석식)</h2><div class="bars" id="sDist"></div></div>
      <div style="margin-top:18px"><h2>그린 빠르기</h2><div class="seg" id="sStimp"></div></div>
      <div style="margin-top:18px"><h2>옆 경사 (공이 휘는 쪽)</h2><div class="seg" id="sSy"></div></div>
      <div style="margin-top:18px"><h2>앞뒤 경사</h2><div class="seg" id="sSx"></div></div>
      <div style="margin-top:18px"><h2>이번 퍼팅 결과 (괄호는 해석식 예상값)</h2><div class="res" id="res"></div></div>
      <div style="margin-top:18px" id="traceBox"><h2>로봇이 세기와 조준을 찾은 과정</h2><ol class="trace" id="trace"></ol></div>
    </div>
    <div id="pBuild" hidden>
      <h2 id="nSteps">완성까지의 단계</h2>
      <ol class="steps" id="steps"></ol>
      <div class="stage" id="stage"></div>
      <div class="nav"><button id="prev">이전 단계</button><button id="next">다음 단계</button></div>
      <div class="all">
        <h2 id="nParts">전체 부품</h2>
        <input id="pq" type="search" placeholder="부품 이름으로 찾기" aria-label="부품 이름으로 찾기" autocomplete="off">
        <div class="plist" id="plist"></div>
        <p class="note" id="pNone" hidden>그 이름이 들어간 부품이 없습니다.</p>
      </div>
    </div>
    <div><h2>외형</h2><div class="seg" id="sLook"></div></div>
    <div><h2>카메라</h2><div class="seg" id="sCam"></div></div>
    <p class="note" id="note"></p>
    <div class="hw" id="hwBox"></div>
  </aside>`;
  // 폰처럼 좁은 화면에서는 엔진 탭이 옆으로 밀리므로 지금 탭이 보이게 함
  { const nv = document.querySelector('.engines'), cur = nv && nv.querySelector('[aria-current]'); if (nv && cur && nv.scrollWidth > nv.clientWidth) nv.scrollLeft = cur.offsetLeft - (nv.clientWidth - cur.offsetWidth) / 2; }
}

// 핀 배치표로 그린 배선 연결도 (SVG)
function wiringSVG(table, board) {
  const rows = table.rows, H = 56 + rows.length * 34, Wd = 760;
  const y = i => 52 + i * 34;
  const t = s => esc(s);
  let g = `<rect x="16" y="30" width="210" height="${rows.length * 34 + 12}" rx="10" fill="#00878f"/>
  <text x="121" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="#0b0d0f">${t(board)}</text>`;
  rows.forEach((r, i) => {
    g += `<text x="208" y="${y(i) + 5}" text-anchor="end" font-size="14" font-weight="700" fill="#fff">${t(r[0])}</text>
    <line x1="226" y1="${y(i)}" x2="330" y2="${y(i)}" stroke="${i % 2 ? '#e8251a' : '#2a2d31'}" stroke-width="2.5"/>
    <circle cx="226" cy="${y(i)}" r="4" fill="#fff" stroke="#2a2d31"/>
    <rect x="330" y="${y(i) - 13}" width="${Wd - 346}" height="26" rx="6" fill="#eef1f3" stroke="#b9c1c8"/>
    <text x="342" y="${y(i) + 5}" font-size="13.5" fill="#0b0d0f">${t(r[1])}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Wd} ${H}" width="${Wd}" height="${H}" font-family="Noto Sans KR, sans-serif"><rect width="100%" height="100%" fill="#fff"/>${g}</svg>`;
}

export async function start(cfg) {
  layout(cfg);
  const S = cfg.S, RB = cfg.robot, parts = RB.parts, stages = RB.stages;
  let E;
  try {
    if (!window.THREE) throw new Error('3D 라이브러리를 불러오지 못했습니다. 인터넷 연결을 확인하세요.');
    E = await cfg.load();
  } catch (e) {
    $('load').textContent = e.message.startsWith('3D') ? e.message : `${cfg.engine} 물리 엔진을 불러오지 못했습니다. 인터넷 연결을 확인하세요.`;
    throw e;
  }
  $('load').remove();

  const PART = Object.fromEntries(parts.map(p => [p.id, p]));
  const NST = stages.length;
  const NP = RB.np || 2, F = 8 + NP;
  const DISTS = [1, 2, 3, 4, 5], STIMPS = [8, 10, 12];
  const MEAS = 0.8, AIM = 0.9, TAIL = 0.8;
  const LOOKS = RB.looks, HAS_SHELL = parts.some(p => p.geoms.some(g => g.shell));
  const BALL_STAGE = (parts.find(p => p.geoms.some(g => g.grp === 'ball')) || { stage: NST }).stage;

  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(cfg.storeKey) || '{}'); } catch (e) {}
  const st = Object.assign({ mode: 'auto', dist: 3, stimp: 10, sy: 0, sx: 0, speed: 1.6, aimDeg: 0, look: LOOKS[0][0], cam: 'three', pspeed: 1, stage: 1 }, saved);
  st.view = location.hash === '#build' ? 'build' : 'putt';
  if (!DISTS.includes(st.dist)) st.dist = 3;
  if (!STIMPS.includes(st.stimp)) st.stimp = 10;
  if (!LOOKS.some(l => l[0] === st.look)) st.look = LOOKS[0][0];
  if (!RB.cams[st.cam]) st.cam = 'three';
  if (!(st.stage >= 1 && st.stage <= NST)) st.stage = 1;
  const save = () => { try { const { view, ...rest } = st; localStorage.setItem(cfg.storeKey, JSON.stringify(rest)); } catch (e) {} };

  // ---------- 장면 ----------
  const cv = $('cv'), view = $('view');
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xa9cfee);
  scene.fog = new THREE.Fog(0xa9cfee, 12, 32);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.01, 100);
  camera.up.set(0, 0, 1);
  const controls = new THREE.OrbitControls(camera, cv);
  controls.enableDamping = true;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.minDistance = 0.2; controls.maxDistance = 18;
  controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };

  scene.add(new THREE.HemisphereLight(0xeaf4ff, 0x2f5a33, 0.75));
  const sun = new THREE.DirectionalLight(0xffffff, 0.85);
  sun.position.set(1.5, -2.5, 6); sun.target.position.set(1.2, 0.3, 0);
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
    pole.rotation.x = Math.PI / 2; pole.position.z = 0.6 - CUP_D; pole.castShadow = true;
    const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.3, -0.09); sh.lineTo(0, -0.18); sh.lineTo(0, 0);
    const fl = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshStandardMaterial({ color: 0xe8251a, side: THREE.DoubleSide }));
    fl.rotation.x = Math.PI / 2; fl.position.set(0.006, 0, 1.1 - CUP_D); fl.castShadow = true;
    flag.add(pole, fl);
  }
  world.add(flag);
  function buildGreen() {
    if (green) { green.geometry.dispose(); world.remove(green); }
    if (cupG) { cupG.traverse(o => { if (o.isMesh) o.geometry.dispose(); }); world.remove(cupG); }
    const sh = new THREE.Shape();
    sh.moveTo(-6, -7); sh.lineTo(12, -7); sh.lineTo(12, 7); sh.lineTo(-6, 7); sh.lineTo(-6, -7);
    const hole = new THREE.Path(); hole.absarc(st.dist, 0, CUP_R, 0, Math.PI * 2, true);
    sh.holes.push(hole);
    green = new THREE.Mesh(new THREE.ShapeGeometry(sh, 64), greenMat);
    green.receiveShadow = true;
    world.add(green);
    cupG = new THREE.Group();
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(CUP_R, CUP_R, CUP_D, 48, 1, true), new THREE.MeshStandardMaterial({ color: 0xe9ecef, side: THREE.BackSide }));
    wall.rotation.x = Math.PI / 2; wall.position.z = -CUP_D / 2;
    const bot = new THREE.Mesh(new THREE.CircleGeometry(CUP_R, 48), new THREE.MeshStandardMaterial({ color: 0x5b4a3a }));
    bot.position.z = -CUP_D;
    cupG.add(wall, bot); cupG.position.set(st.dist, 0, 0);
    world.add(cupG);
    flag.position.set(st.dist, 0, 0);
  }
  const fall = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(), 0.6, 0xffd400, 0.12, 0.07);
  world.add(fall);
  function placeSlope() {
    world.rotation.set(Math.atan(st.sy / 100), -Math.atan(st.sx / 100), 0, 'XYZ');
    const dx = -st.sx, dy = -st.sy;
    fall.visible = dx !== 0 || dy !== 0;
    if (fall.visible) { fall.setDirection(new THREE.Vector3(dx, dy, 0).normalize()); fall.position.set(st.dist * 0.5, -0.55, 0.01); }
  }
  const trailGeo = new THREE.BufferGeometry();
  const trailPts = new Float32Array(3 * 4000);
  trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPts, 3));
  world.add(new THREE.Line(trailGeo, new THREE.LineBasicMaterial({ color: 0xe8251a })));
  const laserGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3(1, 0, 0)]);
  const laser = new THREE.Line(laserGeo, new THREE.LineBasicMaterial({ color: 0xff2a2a }));
  laser.visible = false; world.add(laser);

  // ---------- 로봇 ----------
  // 묶음(그룹): fixed, ball 은 기본. 로봇이 정한 묶음은 부모와 기준점(at)을 가짐
  const G = { world, fixed: new THREE.Group(), ball: new THREE.Group() };
  const ABS = { world: [0, 0, 0], fixed: [0, 0, 0], ball: [0, 0, 0] };
  world.add(G.fixed, G.ball);
  for (const [name, d] of Object.entries(RB.groups)) {
    const g = new THREE.Group(); G[name] = g; ABS[name] = d.at;
    g.position.fromArray(d.at.map((x, i) => x - ABS[d.parent][i]));
    G[d.parent].add(g);
  }
  const REST = Object.fromEntries(Object.keys(RB.groups).map(k => [k, G[k].position.clone()]));
  const local = (p, grp) => (RB.local || grp === 'ball') ? (grp === 'ball' ? [0, 0, 0] : p) : p.map((x, i) => x - ABS[grp][i]);
  const meshes = [], Y = new THREE.Vector3(0, 1, 0);
  // 실제 부품 모양 (parts3d.js). g.look: 모양 이름, g.z: 기본 Z(축·부품 면)가 갈 방향 ('+x' 등), g.o: 모양 옵션
  // 알루미늄 프로파일 상자는 저절로 T 홈 단면으로 그림
  function realGeo(g, p) {
    const R = window.PARTS3D; if (!R) return null;
    if (g.t === 'box') {
      let look = g.look, z = g.z;
      if (!look && /프로파일/.test(p.buyKeyword || '')) {
        const s = [...g.size].sort((a, b) => a - b);
        if (Math.abs(s[0] - 0.02) < 0.001 && (Math.abs(s[1] - 0.02) < 0.001 || Math.abs(s[1] - 0.04) < 0.001) && s[2] > 0.05) {
          look = 'profile'; z = '+' + 'xyz'[g.size.indexOf(s[2])];
        }
      }
      return look ? R.make(look, g.size, z || '+z', g.x, g.o || {}) : null;
    }
    if (g.t === 'cyl' && g.look) {
      const ax = g.axis || 'y', size = { x: [g.h, 2 * g.r, 2 * g.r], y: [2 * g.r, g.h, 2 * g.r], z: [2 * g.r, 2 * g.r, g.h] }[ax];
      return R.make(g.look, size, (g.zs || '+') + ax, undefined, g.o || {});
    }
    return null;
  }
  function makeGeo(g) {
    if (g.t === 'box') return new THREE.BoxGeometry(...g.size);
    if (g.t === 'cyl') {
      const geo = new THREE.CylinderGeometry(g.r, g.r, g.h, 32);
      if (g.axis === 'z') geo.rotateX(Math.PI / 2); else if (g.axis === 'x') geo.rotateZ(Math.PI / 2);
      return geo;
    }
    if (g.t === 'sph') return new THREE.SphereGeometry(g.r, 32, 20);
    if (g.t === 'ring') return new THREE.RingGeometry(g.r0, g.r1, 48);
    if (g.t === 'arc') return new THREE.RingGeometry(g.r0, g.r1, 64, 1, g.a0, g.a1 - g.a0);
    if (g.t === 'rod') {
      const len = Math.hypot(...g.a.map((x, i) => x - g.b[i]));
      return g.sq ? new THREE.BoxGeometry(g.r * 2, len, g.r * 2) : new THREE.CylinderGeometry(g.r, g.r, len, 24);
    }
  }
  function place(m, g) {
    m.position.fromArray(local(g.pos, g.grp));
    if (g.t === 'rod') m.quaternion.setFromUnitVectors(Y, new THREE.Vector3(...g.b.map((x, i) => x - g.a[i])).normalize());
    if (g.rz) m.rotation.z = g.rz;
    if (g.ry) m.rotation.y = g.ry;
    if (g.rx) m.rotation.x = g.rx;
  }
  for (const p of parts) for (const g of p.geoms) {
    const real = realGeo(g, p);
    const mat = new THREE.MeshStandardMaterial({ color: real ? 0xffffff : g.color, vertexColors: !!real, roughness: real ? 0.5 : 0.55, metalness: real ? 0.3 : METAL.includes(g.color) ? 0.55 : 0.05, side: g.flat ? THREE.DoubleSide : THREE.FrontSide });
    const m = new THREE.Mesh(real || makeGeo(g), mat);
    place(m, g);
    m.castShadow = !g.flat; m.receiveShadow = !g.flat;
    m.userData = { part: p.id, stage: p.stage, kind: p.kind, g, shell: !!g.shell, flat: !!g.flat };
    meshes.push(m);
    G[g.grp].add(m);
  }
  G.ball.position.set(0, 0, BALL_R);

  // 물리 충돌체 보기: 엔진에 넣은 모양 그대로
  const physMat = new THREE.MeshBasicMaterial({ color: 0xff00aa, wireframe: true });
  const physG = new THREE.Group(); world.add(physG);
  const physParts = [new THREE.Mesh(new THREE.SphereGeometry(BALL_R, 12, 8), physMat)];
  G.ball.add(physParts[0]);
  for (const g of RB.phys) { const m = new THREE.Mesh(makeGeo(g), physMat); place(m, g); G[g.grp].add(m); physParts.push(m); }
  for (const [a, b, grp] of RB.axisLines || []) {
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...local(a, grp)), new THREE.Vector3(...local(b, grp))]), new THREE.LineDashedMaterial({ color: 0xff00aa, dashSize: 0.01, gapSize: 0.008 }));
    l.computeLineDistances(); G[grp].add(l); physParts.push(l);
  }
  let physGreen = null;
  function buildPhysGreen() {
    if (physGreen) { physGreen.geometry.dispose(); physG.remove(physGreen); }
    const m = greenMesh(st.dist, 0, 1.5);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(m.vertices, 3));
    geo.setIndex(new THREE.BufferAttribute(m.indices, 1));
    physGreen = new THREE.LineSegments(new THREE.WireframeGeometry(geo), new THREE.LineBasicMaterial({ color: 0xff00aa, transparent: true, opacity: 0.55 }));
    geo.dispose(); physGreen.position.z = 0.004;
    physG.add(physGreen);
  }

  // ---------- 보이기, 강조 ----------
  // 삭제한 부품 (부품 id). 화면에서만 지우고, 제작 단계를 옮기거나(←/→, 단계 버튼) 화면을 바꾸면 다시 보임
  const removed = new Set();
  let selPart = null, loc = null;
  const GLOW = new THREE.Color(0xff8a00), SEL = new THREE.Color(0xe8251a), NONE = new THREE.Color(0);
  const glassOf = u => st.look === 'ghost' && (HAS_SHELL ? u.shell : u.kind === '프레임');
  function applyVis() {
    const b = st.view === 'build', phys = st.look === 'phys', spot = b && !!loc;
    for (const m of meshes) {
      const u = m.userData, mat = m.material;
      let vis = u.shell ? st.look !== 'bare' : true;
      if (b && u.stage > st.stage) vis = false;
      if (removed.has(u.part)) vis = false;
      m.visible = vis;
      const sel = selPart && u.part === selPart, now = b && u.stage === st.stage && !spot;
      const glass = glassOf(u), fade = spot && !sel, see = phys || glass || fade;
      if (mat.transparent !== see) mat.needsUpdate = true;
      mat.transparent = see; mat.opacity = phys ? 0.12 : glass ? 0.2 : fade ? 0.3 : 1; mat.depthWrite = !see;
      m.castShadow = !see && !u.flat;
      mat.emissive.copy(sel ? SEL : now ? GLOW : NONE);
      mat.emissiveIntensity = sel ? 0.55 : now ? 0.35 : 0;
    }
    physG.visible = phys;
    for (const m of physParts) m.visible = phys;
    G.ball.visible = !b || st.stage >= BALL_STAGE;
  }

  // ---------- 퍼팅 계산 ----------
  let run = null, n = 0, impactF = 0, dur = 1, t = 0, playing = false, aimRad = 0, busy = false;
  const cache = new Map();
  const keyOf = () => JSON.stringify([st.mode, st.dist, st.stimp, st.sy, st.sx, st.mode === 'manual' ? [st.speed, st.aimDeg] : 0]);
  const baseOpt = () => ({ dist: st.dist, stimp: st.stimp, slopeX: st.sx, slopeY: st.sy });
  function compute() {
    const k = keyOf();
    if (cache.has(k)) return cache.get(k);
    const t0 = performance.now();
    let sol = null, aim, speed;
    if (st.mode === 'auto') { sol = S.solve(E, baseOpt()); aim = sol.aim; speed = sol.speed; }
    else { aim = rad(st.aimDeg); speed = st.speed; }
    const t1 = performance.now();
    const r = S.simulate(E, { ...baseOpt(), aim, speed, cup: true, fps: 120 });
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

  const qa = new THREE.Quaternion(), qb = new THREE.Quaternion();
  function setLaser(a) {
    const p = laserGeo.attributes.position, [lx, ly, lz] = RB.lidarAt;
    const c = Math.cos(a), s = Math.sin(a);
    p.setXYZ(0, lx * c - ly * s, lx * s + ly * c, lz);
    p.setXYZ(1, st.dist, 0, 0.25);
    p.needsUpdate = true;
  }
  const vals = new Array(NP).fill(0);
  function pose(time) {
    const f = run.frames;
    let phase, aim, i0 = 0, i1 = 0, a = 0, simT = 0;
    laser.visible = false; flag.visible = true;
    if (time < MEAS) { aim = 0; phase = '레이저로 거리 측정'; laser.visible = true; setLaser(0); }
    else if (time < MEAS + AIM) { aim = aimRad * ease((time - MEAS) / AIM); phase = '조준'; flag.visible = (time - MEAS) < AIM * 0.5; }
    else {
      aim = aimRad; flag.visible = false;
      const s = (time - MEAS - AIM) * 120;
      i0 = Math.max(0, Math.min(n - 1, Math.floor(s))); i1 = Math.min(n - 1, i0 + 1); a = Math.max(0, Math.min(1, s - i0));
      simT = f[i0 * F] + (f[i1 * F] - f[i0 * F]) * a;
      const bz = f[i0 * F + 3];
      phase = i0 < impactF ? (RB.phases ? RB.phases[Math.round(f[i0 * F + 9])] : '헤드 가속') : bz < -BALL_R ? '홀인!' : i0 < n - 1 ? '공이 굴러가는 중' : run.result.holed ? '홀인!' : '정지';
    }
    G.aim.rotation.z = aim;
    const L = k => f[i0 * F + k] + (f[i1 * F + k] - f[i0 * F + k]) * a;
    for (let k = 0; k < NP; k++) vals[k] = L(8 + k);
    if (time < MEAS + AIM) RB.rest(G); else RB.pose(G, vals);
    G.ball.position.set(L(1), L(2), L(3));
    qa.set(f[i0 * F + 5], f[i0 * F + 6], f[i0 * F + 7], f[i0 * F + 4]);
    qb.set(f[i1 * F + 5], f[i1 * F + 6], f[i1 * F + 7], f[i1 * F + 4]);
    G.ball.quaternion.copy(qa).slerp(qb, a);
    let k = 0;
    for (let i = impactF; i <= i0 && k < 4000; i++, k++) {
      trailPts[3 * k] = f[i * F + 1]; trailPts[3 * k + 1] = f[i * F + 2]; trailPts[3 * k + 2] = Math.max(0.002, f[i * F + 3] - BALL_R + 0.002);
    }
    trailGeo.setDrawRange(0, time < MEAS + AIM ? 0 : k); trailGeo.attributes.position.needsUpdate = true;
    const j = Math.max(0, i0 - 2), hx = i => RB.headX(f.slice(i * F + 8, i * F + 8 + NP));
    const hv = i0 > 0 ? (hx(i0) - hx(j)) / Math.max(1e-6, f[i0 * F] - f[j * F]) : 0;
    $('phase').textContent = phase;
    $('hT').textContent = fmt(simT, 2);
    $('hV').textContent = fmt(Math.abs(hv), 2);
    $('hD').textContent = fmt(Math.hypot(L(1), L(2)), 2);
    $('hA').textContent = fmt(deg(aim), 1);
    $('tl').value = Math.round(1000 * time / dur);
  }
  function poseRest() {
    G.aim.rotation.z = 0;
    for (const [k, p] of Object.entries(REST)) { G[k].position.copy(p); G[k].rotation.set(0, 0, 0); }
    RB.rest(G);
    G.ball.position.set(0, 0, BALL_R); G.ball.quaternion.identity();
    trailGeo.setDrawRange(0, 0); laser.visible = false; flag.visible = true;
  }

  // ---------- 카메라와 시점 버튼 ----------
  const CAMS = RB.cams;
  function setCam() {
    const c = CAMS[st.cam];
    camera.position.fromArray(c.pos(st.dist)); controls.target.fromArray(c.at(st.dist)); controls.update();
  }
  function setDrag(pan) {
    controls.touches.ONE = pan ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE;
    controls.mouseButtons.LEFT = pan ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE;
    controls.mouseButtons.RIGHT = pan ? THREE.MOUSE.ROTATE : THREE.MOUSE.PAN;
    $('padRot').setAttribute('aria-pressed', String(!pan)); $('padPan').setAttribute('aria-pressed', String(pan));
    $('padHint').textContent = pan ? '한 손가락: 위치 옮기기 · 두 손가락: 벌리면 확대' : '한 손가락: 회전 · 두 손가락: 벌리면 확대, 함께 끌면 이동';
  }
  function zoomBy(k) {
    const off = camera.position.clone().sub(controls.target);
    off.setLength(Math.max(controls.minDistance, Math.min(controls.maxDistance, off.length() * k)));
    camera.position.copy(controls.target).add(off); controls.update();
  }
  $('padRot').onclick = () => setDrag(false);
  $('padPan').onclick = () => setDrag(true);
  $('padIn').onclick = () => zoomBy(0.8);
  $('padOut').onclick = () => zoomBy(1.25);
  $('padHome').onclick = () => { fly = null; setCam(); };
  setTimeout(() => { $('padHint').hidden = true; }, 8000);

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

  // ---------- 설계 카드 ----------
  function drawCard() {
    const c = cfg.card, col = COMPARE.head.indexOf(cfg.engine);
    $('sampCard').innerHTML = `<h2>이 탭의 로봇 (물리 엔진 ${esc(cfg.engine)})</h2><h3>${esc(cfg.title)}<span class="badge">${esc(c.badge)}</span></h3>
      <p>${esc(c.summary)}</p>
      <ul class="pc">${c.pros.map(x => `<li class="pro">${esc(x)}</li>`).join('')}${c.cons.map(x => `<li class="con">${esc(x)}</li>`).join('')}</ul>
      ${c.facts ? `<p class="lift">${c.facts}</p>` : ''}
      <details><summary>다른 탭 로봇과 비교</summary><div class="tbl"><table><thead><tr>${COMPARE.head.map((h, i) => `<th class="${i === col ? 'on' : ''}">${esc(h)}</th>`).join('')}</tr></thead>
      <tbody>${COMPARE.rows.map(r => `<tr>${r.map((x, i) => `<td class="${i === col ? 'on' : ''}">${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`;
  }

  // ---------- 퍼팅 패널 ----------
  function flatSpeed(d, stimp) {
    let v = 1;
    for (let k = 0; k < 30; k++) v *= Math.sqrt((d + PAST) / S.predict(v, stimp).dist);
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
      ['', `${cfg.engine} 계산 시간`, fmt(run.ms[0] + run.ms[1], 0), 'ms', ''],
      ['', '계산한 퍼팅 수', String((run.sol ? run.sol.tries.length : 0) + 1), '번', ''],
    ];
    $('res').innerHTML = cells.map(([c, l, v, u, e]) => `<div class="${c}"><small>${l}</small><b>${v}</b> ${u}${e ? `<em>(${e})</em>` : ''}</div>`).join('');
  }
  function drawTrace() {
    const box = $('traceBox');
    if (!run.sol) { box.hidden = true; return; }
    box.hidden = false;
    $('trace').innerHTML = run.sol.tries.map(x => `<li>조준 ${fmt(deg(x.aim), 2)}°, ${fmt(x.v, 3)} m/s → 홀 옆 ${fmt(Math.abs(x.side) * 1000, 0)} mm${x.side > 0.0005 ? ' (오른쪽으로 빗나감)' : x.side < -0.0005 ? ' (왼쪽으로 빗나감)' : ''}, 홀 지나 ${fmt(x.past * 100, 0)} cm</li>`).join('') +
      `<li>홀 없이 계산해 조준과 세기를 정한 뒤, 홀이 있는 그린에서 한 번 더 계산한 것이 위 화면입니다. 목표: 홀을 ${PAST * 100} cm 지나 멈출 세기.</li>`;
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
    const sol = S.solve(E, baseOpt());
    st.speed = Math.round(sol.speed * 100) / 100; st.aimDeg = Math.round(deg(sol.aim) * 20) / 20;
    syncManual(); save(); restart();
  };
  function onMode() { $('manual').hidden = st.mode !== 'manual'; restart(); }
  function onLayout() { buildGreen(); buildPhysGreen(); placeSlope(); if (st.cam === 'top' || st.cam === 'line') setCam(); restart(); }

  // ---------- 제작 단계 패널 ----------
  const buyLinks = x => (x.buy || []).map(b => `<a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.shop)}</a>`).join('');
  let wiringURL = null;
  const wiring = tbl => wiringURL || (wiringURL = URL.createObjectURL(new Blob([wiringSVG(tbl, RB.board || 'Arduino UNO R4 WiFi')], { type: 'image/svg+xml' })));
  $('nSteps').textContent = `완성까지 ${NST}단계`;
  function drawStage() {
    const s = stages[st.stage - 1];
    $('steps').innerHTML = stages.map(x => `<li><button data-v="${x.n}" class="${x.n < st.stage ? 'done' : ''}" aria-pressed="${x.n === st.stage}"><span>${x.n}</span>${esc(x.title)}</button></li>`).join('');
    const ps = parts.filter(p => p.stage === s.n);
    const fig = s.table ? `<a class="fig" href="${wiring(s.table)}" target="_blank" rel="noopener"><img src="${wiring(s.table)}" alt="제어 보드 핀과 연결되는 부품을 선으로 이은 배선 연결도"><span>배선 연결도 크게 보기</span></a>` : '';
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
  const goStage = k => {
    k = Math.max(1, Math.min(NST, k));
    const moved = k !== st.stage; st.stage = k; save();
    removed.clear();         // 단계를 옮기면(화살표·단계 버튼) 삭제한 부품이 다시 보임
    if (moved) clearLoc();
    drawStage();
    const sc = RB.stageCam || {};
    if (moved && sc[k] && st.cam !== sc[k]) { st.cam = sc[k]; press($('sCam'), st.cam); save(); setCam(); }
  };
  $('steps').onclick = e => { const b = e.target.closest('button'); if (b) goStage(Number(b.dataset.v)); };
  $('stage').onclick = e => { const b = e.target.closest('button[data-p]'); if (b) locatePart(b.dataset.p); };
  $('prev').onclick = () => goStage(st.stage - 1);
  $('next').onclick = () => goStage(st.stage + 1);

  // ---------- 구입할 하드웨어 (오른쪽 맨 아래) ----------
  const BUY_KINDS = ['프레임', '기구 부품', '전자 부품'];
  const hwRows = parts.filter(p => BUY_KINDS.includes(p.kind) && p.buy.length);
  // 대략 가격 (proto/prices.js). 수량 '1식' 처럼 숫자가 아니면 1 로 셈
  const PRICE = RB.prices || {};
  const won = n => n.toLocaleString('ko-KR') + '원';
  const qtyN = p => parseInt(p.qty, 10) || 1;
  const rowCost = p => PRICE[p.id] ? PRICE[p.id].price * qtyN(p) : 0;
  const priceText = p => { const h = PRICE[p.id]; return h ? won(rowCost(p)) + (h.approx ? ' (어림)' : '') : '조사 전'; };
  const hwTotal = hwRows.reduce((a, p) => a + rowCost(p), 0);
  function drawHW() {
    $('hwBox').innerHTML = `<h2>구입할 하드웨어 · ${esc(cfg.title)} (재료·직접 만드는 부품 제외): 약 ${won(hwTotal)}</h2>
      <p>새로 설계한 프로토타입이라 실제로 사 보기 전의 어림입니다. 가격은 VAT 포함, 2026-12-21 조회입니다. 상품 링크가 있는 것은 고른 상품이고, ‘(어림)’ 은 쇼핑몰 시세로 어림한 값이며 링크는 검색 결과입니다. 합판·알루미늄 판 가공, 3D 출력 외형은 표에서 뺐습니다.</p>
      <div class="tbl"><table><thead><tr><th>부품</th><th>수량</th><th>대략 가격</th><th>구입처</th></tr></thead>
      <tbody>${hwRows.map(p => { const h = PRICE[p.id];
        const shop = h ? `<a href="${esc(h.url)}" target="_blank" rel="noopener">${esc(h.shop)}</a>` : p.buy.slice(0, 2).map(b => `<a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.shop)}</a>`).join('<br>');
        return `<tr data-parts="${esc(p.id)}"><td>${esc(p.name)}<small>${esc(h ? h.item : p.spec)}</small>${h && h.note ? `<small>${esc(h.note)}</small>` : ''}</td><td class="n">${esc(p.qty)}</td><td class="n">${priceText(p)}</td><td>${shop}</td></tr>`; }).join('')}</tbody>
      <tfoot><tr><td>합계</td><td class="n">${hwRows.length}종</td><td class="n">약 ${won(hwTotal)}</td><td></td></tr></tfoot></table></div>`;
    markHW();
  }
  function markHW() { for (const tr of $('hwBox').querySelectorAll('tbody tr')) tr.className = selPart && tr.dataset.parts === selPart ? 'on' : ''; }

  // ---------- 부품 정보 ----------
  function showPart(pid, mesh) {
    const p = PART[pid]; if (!p) return;
    if (loc && loc !== pid) clearLoc();
    selPart = pid;
    const g = mesh ? mesh.userData.g : p.geoms[0];
    $('infoKind').textContent = `${p.kind} · ${p.stage}단계 ${stages[p.stage - 1].title}`;
    $('infoName').textContent = p.name;
    $('infoSpec').textContent = p.spec;
    $('infoSize').textContent = p.size || '—';
    $('infoQty').textContent = p.qty;
    $('infoGeomT').hidden = $('infoGeom').hidden = !g;
    $('infoGeom').textContent = g ? geomText(g) : '';
    $('infoNote').textContent = p.note;
    $('infoPrice').textContent = !(BUY_KINDS.includes(p.kind) && p.buy.length) ? '재료 또는 직접 만드는 부품 (구입 목록 제외)'
      : PRICE[p.id] ? `${priceText(p)} · ${PRICE[p.id].item} (${PRICE[p.id].shop})` : '아직 조사하지 않음 (아래 구입처에서 확인)';
    const hasBuy = p.buy.length > 0;
    $('infoBuyT').hidden = $('infoBuy').hidden = !hasBuy;
    $('infoBuy').innerHTML = hasBuy ? buyLinks(p) + `<small>‘${esc(p.buyKeyword)}’ 검색 결과로 연결됩니다. 규격을 확인하고 고르세요.</small>` : '';
    $('infoHint').textContent = RB.hint || '';
    $('infoHint').hidden = !(RB.hint && p.kind.startsWith('외형') && st.look === LOOKS[0][0]);
    $('infoLocT').hidden = $('infoLoc').hidden = loc !== pid;
    $('infoLoc').textContent = loc === pid ? locText(pid) : '';
    $('infoGo').textContent = goLabel(p);
    $('infoGo').disabled = loc === pid;
    $('infoGo').onclick = () => locatePart(pid);
    $('info').hidden = false;
    applyVis(); markHW(); syncLists();
  }
  // 고른 부품만 화면에서 지움 (버튼 또는 Delete 키)
  function removePart() { if (!selPart) return; removed.add(selPart); hidePart(); }
  function hidePart() { selPart = null; $('info').hidden = true; clearLoc(); applyVis(); markHW(); syncLists(); }
  function goLabel(p) {
    return loc === p.id ? '장착 위치 표시 중' : st.view === 'build' && st.stage === p.stage ? '장착 위치 보기' : `${p.stage}단계로 가서 장착 위치 보기`;
  }
  $('infoX').onclick = hidePart;
  $('infoDel').onclick = removePart;

  // ---------- 전체 부품 목록 ----------
  function drawParts() {
    const q = $('pq').value.trim().toLowerCase();
    const list = parts.filter(p => !q || p.name.toLowerCase().includes(q) || p.kind.toLowerCase().includes(q));
    $('plist').innerHTML = list.map(p => `<button data-p="${esc(p.id)}" class="${p.stage === st.stage ? 'now' : ''}" aria-pressed="${p.id === selPart}" title="${p.stage}단계 ${esc(stages[p.stage - 1].title)}"><i>${p.stage}</i>${esc(p.name)}</button>`).join('');
    $('pNone').hidden = list.length > 0;
    $('nParts').textContent = `전체 부품 ${parts.length}개 · 누르면 처음 쓰이는 단계로 가서 장착 위치 표시 (숫자는 단계)`;
  }
  function syncLists() {
    for (const x of document.querySelectorAll('#plist button, #stage .chips button')) x.setAttribute('aria-pressed', String(x.dataset.p === selPart));
  }
  $('plist').onclick = e => {
    const b = e.target.closest('button[data-p]'); if (!b) return;
    const y = b.getBoundingClientRect().top;
    locatePart(b.dataset.p);
    $('side').scrollTop += b.getBoundingClientRect().top - y;
  };
  $('pq').oninput = drawParts;

  // ---------- 장착 위치 표시 ----------
  const marks = $('marks'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let anchors = [], fly = null;
  const v3 = new THREE.Vector3(), inv = new THREE.Matrix4();
  const partMeshes = pid => meshes.filter(m => m.userData.part === pid);
  function partAnchors(pid) {
    world.updateMatrixWorld(true);
    const ms = partMeshes(pid); if (!ms.length) return [];
    const qty = parseInt(PART[pid].qty, 10) || 1;
    return (qty > 1 && ms.length === qty ? ms.map(m => [m]) : [ms]).map(g => {
      const box = new THREE.Box3(); for (const m of g) box.expandByObject(m);
      return { meshes: g, box, c: box.getCenter(new THREE.Vector3()) };
    });
  }
  function allBox() { const b = new THREE.Box3(); for (const a of anchors) b.union(a.box); return b; }
  function lattice(m) {
    if (m.userData.pts) return m.userData.pts;
    const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox();
    const bb = g.boundingBox, s = bb.getSize(new THREE.Vector3());
    const k = [s.x, s.y, s.z].map(d => Math.max(2, Math.min(30, Math.ceil(d / 0.02) + 1))), pts = [];
    for (let i = 0; i < k[0]; i++) for (let j = 0; j < k[1]; j++) for (let l = 0; l < k[2]; l++)
      pts.push(new THREE.Vector3(bb.min.x + s.x * i / (k[0] - 1), bb.min.y + s.y * j / (k[1] - 1), bb.min.z + s.z * l / (k[2] - 1)).applyMatrix4(m.matrixWorld));
    return m.userData.pts = pts;
  }
  function touches(a, b) {
    const bb = b.geometry.boundingBox || (b.geometry.computeBoundingBox(), b.geometry.boundingBox), EPS = 0.005;
    inv.copy(b.matrixWorld).invert();
    return lattice(a).some(p => { v3.copy(p).applyMatrix4(inv); return v3.x > bb.min.x - EPS && v3.x < bb.max.x + EPS && v3.y > bb.min.y - EPS && v3.y < bb.max.y + EPS && v3.z > bb.min.z - EPS && v3.z < bb.max.z + EPS; });
  }
  function neighbors(pid) {
    const p = PART[pid], mine = partMeshes(pid), found = new Set(), area = allBox().expandByScalar(0.01), ob = new THREE.Box3();
    for (const o of meshes) {
      const id = o.userData.part;
      if (!id || id === pid || found.has(id) || o.userData.flat || PART[id].stage > p.stage || PART[id].kind === '시험 용품') continue;
      if (!ob.setFromObject(o).intersectsBox(area)) continue;
      if (mine.some(m => touches(m, o) || touches(o, m))) found.add(id);
    }
    return [...found].sort((a, b) => PART[a].stage - PART[b].stage).map(id => PART[id].name);
  }
  function locText(pid) {
    const p = PART[pid];
    if (!anchors.length) return '3D 모델에는 그리지 않은 부품입니다. 이 단계의 작업 설명과 핀 배치표를 보세요.';
    if (p.kind === '시험 용품' && pid !== 'spot') return '그린 위 · 로봇 앞 타깃 라인';
    const b = allBox(), c = b.getCenter(new THREE.Vector3()), out = [];
    const lo = Math.max(0, Math.round(b.min.z * 100)), hi = Math.round(b.max.z * 100);
    out.push(b.max.z < 0.08 ? '바닥 위' : hi - lo > 25 ? `바닥에서 ${lo}~${hi} cm 높이에 걸쳐` : `바닥에서 약 ${Math.round(c.z * 100)} cm 높이`);
    const side = RB.sideOf ? RB.sideOf(c, b) : '';
    if (side) out.push(side);
    const xs = anchors.map(a => a.c.x);
    if (anchors.length > 1 && Math.max(...xs) - Math.min(...xs) > 0.08) out.push('좌우 양쪽');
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
  function placeMarks() {
    if (!anchors.length) return;
    const w = view.clientWidth, h = view.clientHeight, els = marks.children, Lb = els[anchors.length];
    let first = true;
    anchors.forEach((a, i) => {
      v3.copy(a.c).project(camera);
      const on = v3.z < 1 && a.meshes.some(m => m.visible), x = (v3.x * 0.5 + 0.5) * w, y = (-v3.y * 0.5 + 0.5) * h;
      els[i].hidden = !on;
      els[i].style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      if (on && first) { first = false; Lb.style.transform = `translate(${Math.max(100, Math.min(w - 100, x)).toFixed(1)}px,${Math.max(76, y).toFixed(1)}px) translate(-50%,-100%)`; }
    });
    Lb.hidden = first;
  }
  function flyTo() {
    if (!anchors.length) return;
    const b = allBox(), c = b.getCenter(new THREE.Vector3()), r = b.getSize(new THREE.Vector3()).length() / 2;
    const dir = new THREE.Vector3(...(RB.flyDir ? RB.flyDir(c) : [-0.5, -0.8, 0.45])).normalize();
    const pos = c.clone().addScaledVector(dir, Math.min(6, Math.max(0.7, 2.6 * r + 0.5)));
    if (st.cam === 'follow') { st.cam = 'three'; press($('sCam'), 'three'); save(); }
    if (still) { camera.position.copy(pos); controls.target.copy(c); controls.update(); placeMarks(); return; }
    fly = { t: 0, p0: camera.position.clone(), a0: controls.target.clone(), p1: pos, a1: c };
  }
  function locatePart(pid) {
    const p = PART[pid]; if (!p) return;
    if (st.view !== 'build') setView('build');
    goStage(p.stage);
    if (p.kind.startsWith('외형') && st.look === 'bare') { st.look = LOOKS[0][0]; press($('sLook'), st.look); save(); }
    markPart(pid); showPart(pid, null); flyTo();
    if (matchMedia('(max-width:860px)').matches) view.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' });
  }

  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  let down = null;
  cv.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; fly = null; });
  cv.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const r = cv.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const pick = meshes.filter(m => { let o = m; while (o) { if (!o.visible) return false; o = o.parent; } return !glassOf(m.userData); });
    const hit = ray.intersectObjects(pick, false)[0];
    if (hit) showPart(hit.object.userData.part, hit.object); else hidePart();
  });

  // ---------- 화면 전환 ----------
  function setView(v) {
    st.view = v; press($('sView'), v); removed.clear();
    const b = v === 'build';
    $('pPutt').hidden = b; $('pBuild').hidden = !b;
    $('hudPutt').hidden = b; $('play').hidden = b; $('hudBuild').hidden = !b; $('tip').hidden = !b || !!loc;
    if (location.hash !== '#' + v) history.replaceState(null, '', '#' + v);
    if (b) { playing = false; $('busy').hidden = true; if (run) poseRest(); drawStage(); }
    else { clearLoc(); restart(); }
    applyVis();
  }
  seg($('sView'), [['putt', '퍼팅 시뮬레이션'], ['build', '제작 단계']], 'view', () => setView(st.view));
  seg($('sMode'), [['auto', '로봇이 계산'], ['manual', '직접 조절']], 'mode', onMode);
  seg($('sStimp'), [[8, '스팀프 8 (느림)'], [10, '10'], [12, '12 (빠름)']], 'stimp', restart);
  seg($('sSy'), [[-2, '← 2%'], [-1, '← 1%'], [0, '평지'], [1, '1% →'], [2, '2% →']], 'sy', () => { placeSlope(); restart(); });
  seg($('sSx'), [[-2, '내리막 2%'], [0, '평지'], [2, '오르막 2%']], 'sx', () => { placeSlope(); restart(); });
  seg($('sLook'), LOOKS, 'look', () => { applyVis(); if (selPart) showPart(selPart, null); });
  seg($('sCam'), Object.entries(CAMS).map(([k, c]) => [k, c.label]), 'cam', () => { fly = null; setCam(); });
  seg($('spd'), [[0.25, '¼×'], [0.5, '½×'], [1, '1×']], 'pspeed', () => {});
  $('pp').onclick = () => {
    if (!run) return;
    if (!playing && t >= dur) t = 0;
    playing = !playing; $('pp').textContent = playing ? '일시정지' : '재생';
  };
  $('tl').oninput = e => { if (!run) return; t = dur * e.target.value / 1000; playing = false; $('pp').textContent = '재생'; pose(t); };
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

  $('note').innerHTML = cfg.note(E);

  const ro = new ResizeObserver(() => {
    const w = view.clientWidth, h = view.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  });
  ro.observe(view);

  $('manual').hidden = st.mode !== 'manual';
  syncManual(); drawCard(); drawHW(); drawParts();
  buildGreen(); buildPhysGreen(); placeSlope(); poseRest(); setCam(); applyVis();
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
    if (st.cam === 'follow' && st.view === 'putt') {
      follow.set(G.ball.position.x, G.ball.position.y, 0);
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
  // 확인용
  window.__viewer = { st, get run() { return run; }, locatePart, setView, goStage, camera, controls, removed };
}
