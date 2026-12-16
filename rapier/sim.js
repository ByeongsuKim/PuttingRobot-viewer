// 레일 스트라이커 퍼팅 시뮬레이션 (Rapier 물리 엔진)
// 브라우저와 Node 양쪽에서 씁니다. RAPIER 는 호출하는 쪽에서 init() 한 뒤 넘겨 줍니다.
//
// 좌표: x = 처음 홀 방향, y = 왼쪽, z = 위. 공은 원점(0, 0, R)에서 출발하고 홀은 (dist, 0).
// 로봇: 공 뒤에 놓인 직선 레일 위를 캐리지(퍼터 헤드)가 벨트 모터로 달려 공을 칩니다.
//       회전 조준대가 레일 방향(aim)을 돌리고, 모터 속도(speed)로 세기를 정합니다.

export const BALL_R = 0.021335;   // 공 반지름 (지름 42.67 mm)
export const BALL_M = 0.04593;    // 공 질량 (45.93 g)
export const CUP_R = 0.054;       // 홀 반지름 (지름 108 mm)
export const CUP_D = 0.10;        // 홀 깊이
export const HEAD_M = 0.35;       // 캐리지 + 헤드 질량
export const FACE_E = 0.78;       // 헤드 면과 공의 반발 계수 (우레탄 인서트)
export const STROKE = 0.20;       // 가속 구간 (헤드 출발점 → 공)
export const FOLLOW = 0.06;       // 공을 지나 더 가는 거리, 이후 제동
export const MAX_FORCE = 45;      // 벨트 모터가 캐리지에 낼 수 있는 최대 힘 (N)
export const FACE_HX = 0.012, FACE_HY = 0.05, FACE_HZ = 0.016; // 헤드 반치수 (두께, 폭, 높이)
export const DT = 1 / 480;
export const G = 9.81;

const STIMP_V = 1.83;             // 스팀프미터 출구 속도 (m/s)
export const rollDecel = stimp => STIMP_V * STIMP_V / (2 * stimp * 0.3048);

// 충돌 그룹: 땅 1, 공 2, 헤드 4
const GROUND = (0x0001 << 16) | 0x0002;
const BALLG = (0x0002 << 16) | 0x0005;
const FACEG = (0x0004 << 16) | 0x0002;

// 홀이 뚫린 그린 (삼각 메시) + 홀 벽과 바닥
export function greenMesh(hx, hy, half = 7) {
  const V = [], I = [];
  const N = 64;
  const radii = [CUP_R, 0.065, 0.085, 0.12, 0.18, 0.28, 0.45, 0.75, 1.2, 2.0, 3.2];
  const ring0 = [];
  // 동심원 고리들, 마지막은 정사각형 테두리로 투영
  const rings = radii.map((r, k) => {
    const idx = [];
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      idx.push(V.length / 3); V.push(hx + r * Math.cos(a), hy + r * Math.sin(a), 0);
    }
    return idx;
  });
  const sq = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    const k = half / Math.max(Math.abs(c), Math.abs(s));
    sq.push(V.length / 3); V.push(hx + k * c, hy + k * s, 0);
  }
  rings.push(sq);
  for (let k = 0; k < rings.length - 1; k++) {
    const A = rings[k], B = rings[k + 1];
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      I.push(A[i], B[i], B[j], A[i], B[j], A[j]);
    }
  }
  // 홀 벽 (위 테두리 = 첫 고리) 과 바닥
  const top = rings[0], bot = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    bot.push(V.length / 3); V.push(hx + CUP_R * Math.cos(a), hy + CUP_R * Math.sin(a), -CUP_D);
  }
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N;
    I.push(top[i], top[j], bot[j], top[i], bot[j], bot[i]);
  }
  const c0 = V.length / 3; V.push(hx, hy, -CUP_D);
  for (let i = 0; i < N; i++) I.push(c0, bot[i], bot[(i + 1) % N]);
  return { vertices: new Float32Array(V), indices: new Uint32Array(I) };
}

export function gravityOf(slopeX, slopeY) {
  // slopeX: + 이면 홀 쪽이 오르막. slopeY: + 이면 왼쪽이 높음 (공이 오른쪽으로 휨). 단위 %
  const v = [-slopeX / 100, -slopeY / 100, -1];
  const n = Math.hypot(...v);
  return { x: G * v[0] / n, y: G * v[1] / n, z: G * v[2] / n };
}

// 퍼팅 한 번. o = { dist, slopeX, slopeY, stimp, aim(rad), speed(m/s), cup, record, fps }
export function simulate(R, o) {
  const fps = o.fps || 120;
  const world = new R.World(gravityOf(o.slopeX || 0, o.slopeY || 0));
  world.timestep = DT;
  const hx = o.dist, hy = 0;
  const cup = o.cup !== false;

  // 그린
  const gBody = world.createRigidBody(R.RigidBodyDesc.fixed());
  let gCol;
  if (cup) {
    const m = greenMesh(hx, hy);
    gCol = world.createCollider(R.ColliderDesc.trimesh(m.vertices, m.indices, R.TriMeshFlags.FIX_INTERNAL_EDGES)
      .setFriction(0.4).setRestitution(0).setRestitutionCombineRule(R.CoefficientCombineRule.Min)
      .setCollisionGroups(GROUND), gBody);
    // 홀 바닥 아래 받침 (빠르게 떨어진 공이 메시를 뚫지 않게)
    world.createCollider(R.ColliderDesc.cuboid(0.09, 0.09, 0.03).setTranslation(hx, hy, -CUP_D - 0.03)
      .setFriction(0.6).setRestitution(0).setRestitutionCombineRule(R.CoefficientCombineRule.Min)
      .setCollisionGroups(GROUND), gBody);
  } else {
    gCol = world.createCollider(R.ColliderDesc.cuboid(30, 30, 0.05).setTranslation(0, 0, -0.05)
      .setFriction(0.4).setRestitution(0).setRestitutionCombineRule(R.CoefficientCombineRule.Min)
      .setCollisionGroups(GROUND), gBody);
  }

  // 공
  const ball = world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(0, 0, BALL_R).setCcdEnabled(true).setCanSleep(false));
  const vol = 4 / 3 * Math.PI * BALL_R ** 3;
  const bCol = world.createCollider(R.ColliderDesc.ball(BALL_R).setDensity(BALL_M / vol).setFriction(0.4)
    .setRestitution(0.5).setCollisionGroups(BALLG), ball);

  // 레일과 캐리지 (헤드)
  const ux = Math.cos(o.aim || 0), uy = Math.sin(o.aim || 0);
  const back = STROKE + BALL_R + FACE_HX + 0.002;          // 헤드 면이 공에서 2 mm 뒤에서 멈춰 있다가 출발
  const sx = -ux * back, sy = -uy * back;
  const half = (o.aim || 0) / 2, rot = { w: Math.cos(half), x: 0, y: 0, z: Math.sin(half) };
  const base = world.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(sx, sy, BALL_R).setRotation(rot));
  const head = world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(sx, sy, BALL_R).setRotation(rot).setCanSleep(false));
  const hvol = 8 * FACE_HX * FACE_HY * FACE_HZ;
  const hCol = world.createCollider(R.ColliderDesc.cuboid(FACE_HX, FACE_HY, FACE_HZ).setDensity(HEAD_M / hvol)
    .setFriction(0.2).setRestitution(FACE_E).setRestitutionCombineRule(R.CoefficientCombineRule.Max)
    .setCollisionGroups(FACEG), head);
  const jd = R.JointData.prismatic({ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 });
  jd.limitsEnabled = true; jd.limits = [-0.002, STROKE + FOLLOW + 0.08];
  const joint = world.createImpulseJoint(jd, base, head, true);
  joint.configureMotorModel(R.MotorModel.ForceBased);
  joint.setMotorMaxForce(MAX_FORCE);

  const vHead = o.speed;
  const aCmd = vHead * vHead / (2 * 0.8 * STROKE);          // 가속 구간의 80% 에서 목표 속도 도달
  const decel = rollDecel(o.stimp || 10);
  const fRoll = 1.4 * BALL_M * decel;                        // 구르는 공의 감속 = F / (1.4 m)

  const frames = [];
  const pathXY = [];
  let t = 0, nextRec = 0, contact = false, impactT = -1, headAtImpact = 0, launch = 0;
  let peakForce = 0, prevV = 0, stillT = 0, holed = false, minHole = 1e9, bottomT = -1;
  const sOf = () => { const p = head.translation(); return (p.x - sx) * ux + (p.y - sy) * uy; };
  const vOf = () => { const v = head.linvel(); return v.x * ux + v.y * uy; };
  const T_MAX = 16;
  while (t < T_MAX) {
    // 모터 목표 속도
    const s = sOf(), v = vOf();
    let target;
    if (s < STROKE + FOLLOW) target = Math.min(vHead, Math.sqrt(2 * aCmd * Math.max(s, 0)) + 0.08);
    else target = 0;
    // 임팩트 구간(공 3 mm 앞 ~ 30 mm 지남)에서는 모터 힘을 빼고 헤드 질량만으로 침
    const coast = s > STROKE - 0.001 && s < STROKE + 0.03;
    joint.setMotorMaxForce(coast ? 0 : MAX_FORCE);
    joint.configureMotorVelocity(target, 1e3);
    if (impactT < 0) peakForce = Math.max(peakForce, HEAD_M * Math.abs(v - prevV) / DT);
    prevV = v;

    // 굴림 저항 (공이 그린 위에 있고 움직일 때)
    const bp = ball.translation(), bv = ball.linvel();
    const sp = Math.hypot(bv.x, bv.y);
    ball.resetForces(true);
    const onGreen = bp.z < BALL_R + 0.002 && bp.z > BALL_R - 0.004;
    // 미끄러지는 동안은 마찰이 감속을 맡고, 굴러가기 시작하면 굴림 저항을 걺
    const w = ball.angvel();
    const slip = Math.hypot(bv.x - BALL_R * w.y, bv.y + BALL_R * w.x);
    if (onGreen && sp > 1e-4 && slip < 0.03) ball.addForce({ x: -fRoll * bv.x / sp, y: -fRoll * bv.y / sp, z: 0 }, true);

    world.step();
    t += DT;

    if (impactT < 0) {
      world.contactPair(hCol, bCol, m => { if (m.numContacts() > 0) contact = true; });
      if (contact) { impactT = t; headAtImpact = v; }
    }
    const p = ball.translation(), lv = ball.linvel();
    const spd = Math.hypot(lv.x, lv.y, lv.z);
    if (impactT >= 0 && t - impactT < 0.1) launch = Math.max(launch, spd);
    minHole = Math.min(minHole, Math.hypot(p.x - hx, p.y - hy));
    if (p.z < -BALL_R) holed = true;
    if (holed && p.z < -CUP_D + BALL_R + 0.01) { if (bottomT < 0) bottomT = t; else if (t - bottomT > 0.6) break; }
    if (o.record !== false && t >= nextRec) {
      const q = ball.rotation();
      frames.push(t, p.x, p.y, p.z, q.w, q.x, q.y, q.z, sOf());
      nextRec += 1 / fps;
    }
    if (o.path) pathXY.push(p.x, p.y);
    // 끝내기: 공이 멈췄거나 홀 바닥에 가라앉음
    if (impactT >= 0 && spd < 0.004 && sOf() > STROKE) { stillT += DT; if (stillT > 0.25) break; } else stillT = 0;
    if (Math.abs(p.x) > 12 || Math.abs(p.y) > 7) break;
  }
  const p = ball.translation();
  const result = {
    holed, t,
    head: headAtImpact, ball: launch,
    dist: Math.hypot(p.x, p.y),
    end: [p.x, p.y, p.z],
    miss: Math.hypot(p.x - hx, p.y - hy),
    minHole,
    peakForce,
  };
  world.free();
  return { frames, path: pathXY, result };
}

// 해석식 예상: 헤드 속도 → 공 출발 속도 → 미끄러진 뒤 구르는 속도 → 거리
export function predict(speed, stimp) {
  const launch = speed * (1 + FACE_E) * HEAD_M / (HEAD_M + BALL_M);
  const roll = launch * 5 / 7;
  return { launch, dist: roll * roll / (2 * rollDecel(stimp)) + skidLen(launch, roll) };
}
// 미끄러지는 구간 길이 (마찰 0.4): v0 → 5/7 v0 까지 등감속 μg
function skidLen(v0, v1) { const a = 0.4 * G; return (v0 * v0 - v1 * v1) / (2 * a); }

// 로봇이 직접 계산: 홀을 지나 PAST 만큼 더 가서 멈추도록 조준각과 헤드 속도를 찾음
export const PAST = 0.30;
export function solve(R, o) {
  const hx = o.dist, hy = 0;
  // 첫 추정: 평지 해석식
  let v = 1.0, aim = 0;
  for (let k = 0; k < 30; k++) { const d = predict(v, o.stimp).dist; v *= Math.sqrt((hx + PAST) / d); }
  const tries = [];
  const evalAt = (aim, v) => {
    const { path, result } = simulate(R, { ...o, aim, speed: v, cup: false, record: false, path: true });
    // 경로에서 홀에 가장 가까운 점
    let best = 1e9, bi = 0;
    for (let i = 0; i < path.length; i += 2) {
      const d = Math.hypot(path[i] - hx, path[i + 1] - hy);
      if (d < best) { best = d; bi = i; }
    }
    // 좌우 어긋남 부호: 공 진행 방향 기준 홀이 왼쪽이면 +
    const j = Math.min(path.length - 2, bi + 2), i0 = Math.max(0, bi - 2);
    const dx = path[j] - path[i0], dy = path[j + 1] - path[i0 + 1];
    const side = Math.sign(dx * (hy - path[bi + 1]) - dy * (hx - path[bi])) * best;
    // 홀을 지나 더 간 거리 (진행 방향 투영)
    const ex = result.end[0] - hx, ey = result.end[1] - hy;
    const n = Math.hypot(dx, dy) || 1;
    const past = (ex * dx + ey * dy) / n;
    tries.push({ aim, v, side, past });
    return { side, past, result };
  };
  for (let it = 0; it < 10; it++) {
    const r = evalAt(aim, v);
    if (Math.abs(r.side) < 0.003 && Math.abs(r.past - PAST) < 0.02) break;
    aim += Math.atan2(r.side, hx) * 1.0;
    const reach = hx + r.past;
    v *= Math.sqrt(Math.max(0.2, (hx + PAST) / Math.max(0.05, reach)));
  }
  return { aim, speed: v, tries };
}
