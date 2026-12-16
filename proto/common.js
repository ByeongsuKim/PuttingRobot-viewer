// 세 물리 엔진(Rapier, Havok, Jolt) 탭이 함께 쓰는 것: 공·홀·그린 규격, 그린 메시, 경사 중력,
// 굴림 저항, 해석식 예상, 로봇이 조준과 세기를 찾는 방법.
// 엔진마다 다른 것은 로봇 기구와 엔진 호출뿐이고, 그 부분은 각 엔진의 sim.js 에 있습니다.
//
// 좌표: x = 처음 홀 방향, y = 왼쪽, z = 위 (m). 공은 원점(0, 0, R)에서 출발하고 홀은 (dist, 0).

export const BALL_R = 0.021335;   // 공 반지름 (지름 42.67 mm)
export const BALL_M = 0.04593;    // 공 질량 (45.93 g)
export const CUP_R = 0.054;       // 홀 반지름 (지름 108 mm)
export const CUP_D = 0.10;        // 홀 깊이
export const G = 9.81;
export const MU_GREEN = 0.4;      // 공과 그린의 미끄럼 마찰
export const PAST = 0.30;         // 홀을 이만큼 지나 멈출 세기를 노림
export const FPS = 120;           // 기록 간격

const STIMP_V = 1.83;             // 스팀프미터 출구 속도 (m/s)
export const rollDecel = stimp => STIMP_V * STIMP_V / (2 * stimp * 0.3048);

// 홀이 뚫린 그린 (삼각 메시) + 홀 벽과 바닥. 반환: vertices(Float32Array xyz), indices(Uint32Array)
export function greenMesh(hx, hy, half = 7) {
  const V = [], I = [];
  const N = 64;
  const radii = [CUP_R, 0.065, 0.085, 0.12, 0.18, 0.28, 0.45, 0.75, 1.2, 2.0, 3.2];
  const rings = radii.map(r => {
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

// slopeX: + 이면 홀 쪽이 오르막. slopeY: + 이면 왼쪽이 높음 (공이 오른쪽으로 휨). 단위 %
export function gravityOf(slopeX, slopeY) {
  const v = [-slopeX / 100, -slopeY / 100, -1];
  const n = Math.hypot(...v);
  return { x: G * v[0] / n, y: G * v[1] / n, z: G * v[2] / n };
}

// 굴림 저항: 공이 그린 위에서 미끄러짐 없이 구를 때만 진행 반대 방향으로 거는 힘 (N).
// 구르는 공은 F/(1.4 m) 로 감속하므로, 스팀프에서 구한 감속 a 를 내려면 F = 1.4 m a.
// pos, vel, ang: 공의 위치·속도·각속도 {x,y,z}. 반환: 힘 [fx, fy] 또는 null
export function rollingForce(pos, vel, ang, stimp) {
  const onGreen = pos.z < BALL_R + 0.002 && pos.z > BALL_R - 0.004;
  const sp = Math.hypot(vel.x, vel.y);
  if (!onGreen || sp < 1e-4) return null;
  const slip = Math.hypot(vel.x - BALL_R * ang.y, vel.y + BALL_R * ang.x);
  if (slip > 0.03) return null;
  const f = 1.4 * BALL_M * rollDecel(stimp);
  return [-f * vel.x / sp, -f * vel.y / sp];
}

// 거의 멈춘 공은 잔디에 붙잡혀 섬: 2% 경사가 끄는 힘(5/7 g sinθ)이 굴림 저항보다 작으므로
// 실제 공은 다시 굴러 내려가지 않음. 엔진은 이 함수가 true 이면 공 속도를 0 으로 둡니다.
export function atRest(pos, vel, stimp, g) {
  const onGreen = pos.z < BALL_R + 0.002 && pos.z > BALL_R - 0.004;
  const pull = 5 / 7 * Math.hypot(g.x, g.y);
  return onGreen && Math.hypot(vel.x, vel.y) < 0.01 && pull < rollDecel(stimp);
}

// 공 출발 속도 → 굴러간 거리 (평지): 미끄럼 구간(마찰 μg) + 구름 구간(스팀프 감속)
export function distFromLaunch(launch, stimp) {
  const roll = launch * 5 / 7;
  return roll * roll / (2 * rollDecel(stimp)) + (launch * launch - roll * roll) / (2 * MU_GREEN * G);
}
// 헤드 속도 → 공 출발 속도 (유효 질량 M, 반발 계수 e)
export const launchOf = (v, M, e) => v * (1 + e) * M / (M + BALL_M);

// 시뮬레이션 기록 도우미. 모든 엔진이 같은 프레임 형식을 씀:
// [t, 공x, 공y, 공z, qw, qx, qy, qz, 로봇 자세 값 NP 개]
export function recorder(np, fps = FPS) {
  const frames = [], path = [];
  let next = 0;
  return {
    frames, path,
    rec(t, p, q, pose, wantPath) {
      if (t >= next) { frames.push(t, p.x, p.y, p.z, q.w, q.x, q.y, q.z, ...pose); next += 1 / fps; }
      if (wantPath) path.push(p.x, p.y);
    },
    stride: 8 + np,
  };
}

// 퍼팅 한 번의 진행 상태를 공통으로 추적 (임팩트, 출발 속도, 홀인, 멈춤)
export function tracker(o) {
  const hx = o.dist, hy = 0;
  const s = { impactT: -1, head: 0, launch: 0, minHole: 1e9, holed: false, bottomT: -1, stillT: 0, done: false };
  s.contact = (t, headV) => { if (s.impactT < 0) { s.impactT = t; s.head = headV; } };
  s.after = (t, p, v, settled) => {
    const spd = Math.hypot(v.x, v.y, v.z);
    if (s.impactT >= 0 && t - s.impactT < 0.1) s.launch = Math.max(s.launch, spd);
    s.minHole = Math.min(s.minHole, Math.hypot(p.x - hx, p.y - hy));
    if (p.z < -BALL_R) s.holed = true;
    if (s.holed && p.z < -CUP_D + BALL_R + 0.01) { if (s.bottomT < 0) s.bottomT = t; else if (t - s.bottomT > 0.6) s.done = true; }
    if (s.impactT >= 0 && spd < 0.004 && settled) { s.stillT += 1; if (s.stillT > 120) s.done = true; } else s.stillT = 0;
    if (Math.abs(p.x) > 12 || Math.abs(p.y) > 7 || t > 16) s.done = true;
  };
  s.result = (t, p) => ({
    holed: s.holed, t, head: s.head, ball: s.launch,
    dist: Math.hypot(p.x, p.y), end: [p.x, p.y, p.z],
    miss: Math.hypot(p.x - hx, p.y - hy), minHole: s.minHole,
  });
  return s;
}

// 로봇이 직접 계산: 홀을 지나 PAST 만큼 더 가서 멈추도록 조준각과 세기(헤드 속도)를 찾음.
// sim(opts) 는 { path, result } 를 돌려주는 엔진별 함수 (cup:false, path:true 로 부름).
// guess(dist): 평지 첫 추정 헤드 속도
export function solve(sim, o, guess) {
  const hx = o.dist, hy = 0;
  let v = guess(hx + PAST), aim = 0;
  const tries = [];
  for (let it = 0; it < 10; it++) {
    const { path, result } = sim({ ...o, aim, speed: v, cup: false, record: false, path: true });
    let best = 1e9, bi = 0;
    for (let i = 0; i < path.length; i += 2) {
      const d = Math.hypot(path[i] - hx, path[i + 1] - hy);
      if (d < best) { best = d; bi = i; }
    }
    const j = Math.min(path.length - 2, bi + 2), i0 = Math.max(0, bi - 2);
    const dx = path[j] - path[i0], dy = path[j + 1] - path[i0 + 1];
    const side = Math.sign(dx * (hy - path[bi + 1]) - dy * (hx - path[bi])) * best;
    const n = Math.hypot(dx, dy) || 1;
    const past = ((result.end[0] - hx) * dx + (result.end[1] - hy) * dy) / n;
    tries.push({ aim, v, side, past });
    if (Math.abs(side) < 0.003 && Math.abs(past - PAST) < 0.02) break;
    aim += Math.atan2(side, hx);
    v *= Math.sqrt(Math.max(0.2, (hx + PAST) / Math.max(0.05, hx + past)));
  }
  const last = tries[tries.length - 1];
  return { aim: last.aim, speed: last.v, tries };
}
