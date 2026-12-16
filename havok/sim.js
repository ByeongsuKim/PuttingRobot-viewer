// 어깨 진자 골퍼 퍼팅 시뮬레이션 (Havok)
// 브라우저와 Node 양쪽에서 씁니다. Havok 은 호출하는 쪽에서 불러온 모듈(await HavokPhysics())을 넘겨 줍니다.
//
// 좌표: x = 처음 홀 방향, y = 왼쪽, z = 위. 공은 원점(0, 0, R), 홀은 (dist, 0).
// 로봇: 공 옆(+y)에 서서 공을 내려다보는 사람 모양. 가슴뼈 높이의 회전축 하나에 어깨·두 팔·손·퍼터가
//       한 덩어리로 매달려 진자처럼 흔들립니다 (사람이 어깨를 시소처럼 움직여 치는 퍼팅).
//       가슴 안의 모터가 이 축을 돌리고, 임팩트 직전에는 모터를 놓아 진자의 관성만으로 칩니다.
//       조준은 공을 중심으로 한 원호 레일 위에서 로봇 전체가 돌아서 맞춥니다.
import { BALL_R, BALL_M, CUP_R, CUP_D, PAST, greenMesh, gravityOf, rollingForce, atRest, recorder, tracker, solve as solveWith, launchOf, distFromLaunch } from '../proto/common.js';
export { BALL_R, BALL_M, CUP_R, CUP_D, PAST };

export const DT = 1 / 480;
export const HX = 0.015, HY = 0.05, HZ = 0.013;   // 헤드 반치수 (두께, 폭, 높이)
export const FACE_E = 0.78;                        // 헤드 면 반발 계수
export const XH = -(BALL_R + HX);                  // 진자가 수직일 때 헤드 중심 x (면이 공에 닿는 자리)
export const YP = 0.32, ZP = 1.10;                 // 가슴 회전축의 y, 높이
export const RH = ZP - BALL_R;                     // 회전축 ~ 헤드 중심 (진자 반지름)
export const TAU = 20;                             // 가슴 모터 최대 토크 (감속기 출력, N·m)
export const ADDRESS = 0.006;                      // 처음에 헤드 면이 공 뒤 6 mm 에 서 있음

// 진자 한 덩어리를 이루는 것들: [질량 kg, 회전축 아래 거리 m (위는 -), 축 방향(y) 위치, 자체 길이 m]
export const PIECES = [
  ['퍼터 헤드', 0.35, RH, 0, 0],
  ['샤프트', 0.12, 0.73, 0.15, 0.70],
  ['손·그립 블록', 0.15, 0.38, 0.30, 0.10],
  ['두 팔', 0.60, 0.13, 0.32, 0.50],
  ['어깨 요크', 0.50, -0.12, 0.32, 0.34],
];
export const M_PEND = PIECES.reduce((s, p) => s + p[1], 0);
const DZ = PIECES.reduce((s, p) => s + p[1] * p[2], 0) / M_PEND;       // 무게중심: 축 아래 DZ
const DY = PIECES.reduce((s, p) => s + p[1] * p[3], 0) / M_PEND;
export const I_P = PIECES.reduce((s, p) => s + p[1] * (p[2] * p[2] + p[4] * p[4] / 12), 0);   // 축 둘레 관성
const I_C = I_P - M_PEND * DZ * DZ;
// 헤드에 걸리는 유효 질량: 진자 관성 / 반지름²
export const M_EFF = I_P / (RH * RH);

export const backLen = v => Math.min(0.34, 0.10 + 0.085 * v);

export function simulate(H, o) {
  const aim = o.aim || 0, ca = Math.cos(aim), sa = Math.sin(aim);
  const W2 = p => [p[0] * ca - p[1] * sa, p[0] * sa + p[1] * ca, p[2]];
  const ok = r => { const v = Array.isArray(r) ? r[0] : r; if (v !== H.Result.RESULT_OK) throw new Error('Havok 호출 실패 ' + v); return Array.isArray(r) ? r[1] : r; };
  const qz = a => [0, 0, Math.sin(a / 2), Math.cos(a / 2)];
  const qmul = (a, b) => [
    a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
    a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
    a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
    a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
  const qaim = qz(aim);

  const world = ok(H.HP_World_Create());
  const g = gravityOf(o.slopeX || 0, o.slopeY || 0);
  ok(H.HP_World_SetGravity(world, [g.x, g.y, g.z]));
  ok(H.HP_World_SetIdealStepTime(world, DT));
  ok(H.HP_World_SetSpeedLimit(world, 100, 3000));      // 기본 회전 속도 제한이 구르는 공을 막지 않게
  const shapes = [], bodies = [], frees = [];
  const MIN = H.MaterialCombine.MINIMUM, MAX = H.MaterialCombine.MAXIMUM;
  // 충돌: 땅 1, 공 2, 로봇 4. 로봇은 공하고만 부딪힘
  const shapeOf = (sh, mat, member, mask) => {
    ok(H.HP_Shape_SetMaterial(sh, [mat[0], mat[0], mat[1], MIN, MAX]));
    ok(H.HP_Shape_SetFilterInfo(sh, [member, mask]));
    shapes.push(sh); return sh;
  };
  const bodyOf = (sh, motion, pos, rot) => {
    const b = ok(H.HP_Body_Create());
    ok(H.HP_Body_SetShape(b, sh));
    ok(H.HP_Body_SetMotionType(b, motion));
    ok(H.HP_Body_SetQTransform(b, [pos, rot || [0, 0, 0, 1]]));
    bodies.push(b); return b;
  };
  const addBody = b => ok(H.HP_World_AddBody(world, b, false));

  // 그린
  const hx = o.dist, cup = o.cup !== false;
  if (cup) {
    const m = greenMesh(hx, 0);
    const vp = H._malloc(m.vertices.length * 4), ip = H._malloc(m.indices.length * 4);
    frees.push(vp, ip);
    new Float32Array(H.HEAPU8.buffer, vp, m.vertices.length).set(m.vertices);
    new Int32Array(H.HEAPU8.buffer, ip, m.indices.length).set(m.indices);
    const sh = shapeOf(ok(H.HP_Shape_CreateMesh(vp, m.vertices.length / 3, ip, m.indices.length / 3)), [0.4, 0], 1, 2);
    addBody(bodyOf(sh, H.MotionType.STATIC, [0, 0, 0]));
    const sb = shapeOf(ok(H.HP_Shape_CreateBox([0, 0, 0], [0, 0, 0, 1], [0.18, 0.18, 0.06])), [0.4, 0], 1, 2);
    addBody(bodyOf(sb, H.MotionType.STATIC, [hx, 0, -CUP_D - 0.03]));
  } else {
    const sh = shapeOf(ok(H.HP_Shape_CreateBox([0, 0, 0], [0, 0, 0, 1], [60, 60, 0.1])), [0.4, 0], 1, 2);
    addBody(bodyOf(sh, H.MotionType.STATIC, [0, 0, -0.05]));
  }

  // 공
  const bs = shapeOf(ok(H.HP_Shape_CreateSphere([0, 0, 0], BALL_R)), [0.4, 0], 2, 1 | 4);
  const ball = bodyOf(bs, H.MotionType.DYNAMIC, [0, 0, BALL_R]);
  ok(H.HP_Body_SetMassProperties(ball, [[0, 0, 0], BALL_M, Array(3).fill(0.4 * BALL_R * BALL_R), [0, 0, 0, 1]]));
  ok(H.HP_Body_SetLinearDamping(ball, 0)); ok(H.HP_Body_SetAngularDamping(ball, 0));
  ok(H.HP_Body_SetActivationControl(ball, H.ActivationControl.ALWAYS_ACTIVE));
  addBody(ball);

  // 가슴(고정)과 진자. 진자 몸체의 원점 = 헤드 중심, 처음에는 th0 만큼 뒤로 든 자세
  const P = [XH, YP, ZP];
  const th0 = Math.asin(ADDRESS / RH);
  const ts = shapeOf(ok(H.HP_Shape_CreateBox([0, 0, 0], [0, 0, 0, 1], [0.3, 0.16, 0.1])), [0.4, 0], 4, 2);
  const torso = bodyOf(ts, H.MotionType.STATIC, W2([XH, YP + 0.2, ZP]), qaim);
  addBody(torso);
  const hs = shapeOf(ok(H.HP_Shape_CreateBox([0, 0, 0], [0, 0, 0, 1], [2 * HX, 2 * HY, 2 * HZ])), [0.2, FACE_E], 4, 2);
  const headAt = th => [XH - RH * Math.sin(th), 0, ZP - RH * Math.cos(th)];
  const qy = th => [0, Math.sin(th / 2), 0, Math.cos(th / 2)];
  const pend = bodyOf(hs, H.MotionType.DYNAMIC, W2(headAt(th0)), qmul(qaim, qy(th0)));
  // 무게중심은 헤드(원점)에서 위로 RH - DZ, 로봇 쪽으로 DY
  ok(H.HP_Body_SetMassProperties(pend, [[0, DY, RH - DZ], M_PEND, [I_C / M_PEND, I_C / M_PEND, 0.05 / M_PEND], [0, 0, 0, 1]]));
  ok(H.HP_Body_SetLinearDamping(pend, 0)); ok(H.HP_Body_SetAngularDamping(pend, 0));
  ok(H.HP_Body_SetActivationControl(pend, H.ActivationControl.ALWAYS_ACTIVE));
  addBody(pend);

  // 회전축: 가슴 기준 / 진자 기준 좌표로 각각 지정. 축 X = 로봇 쪽 y 방향
  const hinge = ok(H.HP_Constraint_Create());
  ok(H.HP_Constraint_SetParentBody(hinge, torso));
  ok(H.HP_Constraint_SetChildBody(hinge, pend));
  ok(H.HP_Constraint_SetAnchorInParent(hinge, [0, -0.2, 0], [0, 1, 0], [1, 0, 0]));
  // 진자 몸체 안에서 회전축 위치: 헤드에서 (0, YP, RH) (몸체와 함께 돌아 있으므로 몸체 좌표로는 그대로)
  ok(H.HP_Constraint_SetAnchorInChild(hinge, [0, YP, RH], [0, 1, 0], [1, 0, 0]));
  const AX = H.ConstraintAxis, LOCK = H.ConstraintAxisLimitMode.LOCKED;
  for (const a of [AX.LINEAR_X, AX.LINEAR_Y, AX.LINEAR_Z, AX.ANGULAR_Y, AX.ANGULAR_Z]) ok(H.HP_Constraint_SetAxisMode(hinge, a, LOCK));
  ok(H.HP_Constraint_SetAxisMode(hinge, AX.ANGULAR_X, H.ConstraintAxisLimitMode.FREE));
  ok(H.HP_Constraint_SetAxisMotorType(hinge, AX.ANGULAR_X, H.ConstraintMotorType.VELOCITY));
  ok(H.HP_Constraint_SetAxisMotorMaxForce(hinge, AX.ANGULAR_X, TAU));

  const axisW = W2([0, 1, 0]);
  const thOf = () => {
    const [p] = ok(H.HP_Body_GetQTransform(pend));
    const lx = p[0] * ca + p[1] * sa - XH, lz = p[2] - ZP;
    return Math.atan2(-lx, -lz);
  };
  const thDot = () => { const w = ok(H.HP_Body_GetAngularVelocity(pend)); return w[0] * axisW[0] + w[1] * axisW[1] + w[2] * axisW[2]; };
  const faceX = th => XH - RH * Math.sin(th) + HX;

  const v = o.speed, w = v / RH;
  const thTop = Math.asin(Math.min(0.95, backLen(v) / RH));
  const thEnd = -Math.asin(Math.min(0.9, 0.6 * backLen(v) / RH));
  const alpha = w * w / (2 * 0.8 * thTop);
  const wBack = Math.max(0.5, 0.55 * w);
  let phase = 0, holdT = 0, sign = 1;
  // 모터 속도 부호: 축 X 가 +y 이므로 +θ(뒤로 듦)와 같은 방향. 첫 걸음에서 확인
  const rec = recorder(2), tr = tracker(o);
  const stimp = o.stimp || 10;
  let t = 0, prevHead = 0, checked = false;
  for (;;) {
    const th = thOf(), fx = faceX(th);
    let target = 0;
    const code = phase;
    if (phase === 0) { target = wBack * Math.min(1, 0.25 + 4 * (thTop - th)); if (th >= thTop) { phase = 1; holdT = 0; } }
    if (phase === 1) { target = 0; holdT += DT; if (holdT > 0.25) phase = 2; }
    if (phase === 2) { target = -Math.min(w, Math.sqrt(2 * alpha * Math.max(0, thTop - th)) + 0.15); if (th <= thEnd) phase = 3; }
    if (phase === 3) target = 0;
    const coast = phase === 2 && fx > -BALL_R - 0.003 && fx < -BALL_R + 0.03;
    ok(H.HP_Constraint_SetAxisMotorMaxForce(hinge, AX.ANGULAR_X, coast ? 0 : TAU));
    ok(H.HP_Constraint_SetAxisMotorVelocityTarget(hinge, AX.ANGULAR_X, sign * target));

    const [bp] = ok(H.HP_Body_GetQTransform(ball));
    const bv = ok(H.HP_Body_GetLinearVelocity(ball)), bw = ok(H.HP_Body_GetAngularVelocity(ball));
    const Pb = { x: bp[0], y: bp[1], z: bp[2] }, Vb = { x: bv[0], y: bv[1], z: bv[2] };
    if (tr.impactT < 0 && fx < -BALL_R - 0.004) { ok(H.HP_Body_SetLinearVelocity(ball, [0, 0, 0])); ok(H.HP_Body_SetAngularVelocity(ball, [0, 0, 0])); }
    else if (tr.impactT >= 0 && t - tr.impactT > 0.2 && atRest(Pb, Vb, stimp, g)) { ok(H.HP_Body_SetLinearVelocity(ball, [0, 0, 0])); ok(H.HP_Body_SetAngularVelocity(ball, [0, 0, 0])); }
    else {
      const F = rollingForce(Pb, Vb, { x: bw[0], y: bw[1], z: bw[2] }, stimp);
      if (F) ok(H.HP_Body_ApplyImpulse(ball, bp, [F[0] * DT, F[1] * DT, 0]));   // Havok 에는 힘 API 가 없어 충격량 F·dt 로 줌
    }
    prevHead = -RH * Math.cos(th) * thDot();

    ok(H.HP_World_Step(world, DT));
    t += DT;
    if (!checked && phase === 0 && t > 0.02) { checked = true; if (thOf() < th0) { sign = -1; } }

    const [p2, q2] = ok(H.HP_Body_GetQTransform(ball));
    const v2 = ok(H.HP_Body_GetLinearVelocity(ball));
    const p = { x: p2[0], y: p2[1], z: p2[2] }, vb = { x: v2[0], y: v2[1], z: v2[2] };
    if (tr.impactT < 0 && Math.hypot(vb.x, vb.y) > 0.02) tr.contact(t, prevHead);
    tr.after(t, p, vb, phase === 3);
    if (o.record !== false || o.path) rec.rec(t, p, { w: q2[3], x: q2[0], y: q2[1], z: q2[2] }, [thOf(), code], o.path);
    if (tr.done || t > 20) break;
  }
  const [pe] = ok(H.HP_Body_GetQTransform(ball));
  const result = tr.result(t, { x: pe[0], y: pe[1], z: pe[2] });
  H.HP_Constraint_Release(hinge);
  for (const b of bodies) { H.HP_World_RemoveBody(world, b); H.HP_Body_Release(b); }
  for (const s of shapes) H.HP_Shape_Release(s);
  H.HP_World_Release(world);
  for (const f of frees) H._free(f);
  return { frames: rec.frames, path: rec.path, result };
}

export function predict(speed, stimp) {
  const launch = launchOf(speed, M_EFF, FACE_E);
  return { launch, dist: distFromLaunch(launch, stimp) };
}
export function flatSpeed(d, stimp) {
  let v = 1;
  for (let k = 0; k < 30; k++) v *= Math.sqrt(d / predict(v, stimp).dist);
  return v;
}
export const solve = (H, o) => solveWith(x => simulate(H, x), o, d => flatSpeed(d, o.stimp || 10));
