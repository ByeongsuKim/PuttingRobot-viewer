// 평행 팔 골퍼 퍼팅 시뮬레이션 (Jolt Physics)
// 브라우저와 Node 양쪽에서 씁니다. Jolt 는 호출하는 쪽에서 불러온 모듈(await initJolt())을 넘겨 줍니다.
//
// 좌표: x = 처음 홀 방향, y = 왼쪽, z = 위. 공은 원점(0, 0, R), 홀은 (dist, 0).
// 로봇: 공 옆(+y)에 서서 공을 내려다보는 사람 모양. 두 어깨 회전축에 같은 길이 팔 두 개가 매달리고,
//       두 손이 퍼터 손잡이 가로대에 물려 평행사변형을 이룹니다. 오른쪽 어깨 모터가 팔을 흔들면
//       퍼터는 기울지 않고 원호를 따라 평행 이동합니다 (헤드 면이 늘 타깃을 봄).
//       조준은 공을 중심으로 한 원호 레일 위에서 로봇 전체가 돌아서 맞춥니다.
import { BALL_R, BALL_M, CUP_R, CUP_D, PAST, greenMesh, gravityOf, rollingForce, atRest, recorder, tracker, solve as solveWith, launchOf, distFromLaunch } from '../proto/common.js';
export { BALL_R, BALL_M, CUP_R, CUP_D, PAST };

export const DT = 1 / 480;
export const HX = 0.015, HY = 0.05, HZ = 0.013;   // 헤드 반치수 (두께, 폭, 높이)
export const FACE_E = 0.78;                        // 헤드 면 반발 계수 (우레탄 인서트)
export const XH = -(BALL_R + HX);                  // 팔이 수직일 때 헤드 중심 x (면이 공에 닿는 자리)
export const W = 0.17;                             // 어깨 반폭 (두 어깨 사이 34 cm)
export const YS = 0.30;                            // 어깨·손의 y (공에서 로봇 쪽으로)
export const ZS = 1.22;                            // 어깨 회전축 높이
export const L = 0.50;                             // 팔 길이 (어깨 축 ~ 손 축)
export const M_LINK = 0.30;                        // 팔 하나 질량 (알루미늄 각관 + 베어링)
export const M_PUTTER = 0.75;                      // 퍼터 + 손 가로대 (헤드 0.35 + 샤프트 0.12 + 가로대·손 0.28)
export const COM_P = [XH, 0.136, 0.338];           // 퍼터 뭉치 무게중심 (팔 수직일 때)
export const TAU = 20;                             // 어깨 모터 최대 토크 (감속기 출력, N·m)
// 헤드에 걸리는 유효 질량: 퍼터는 회전 없이 평행 이동하고, 팔 두 개는 어깨 축으로 돌아서 I/L² 만큼 보탬
export const M_EFF = M_PUTTER + 2 * (M_LINK / 3);
export const ADDRESS = 0.006;                      // 처음에 헤드 면이 공 뒤 6 mm 에 서 있음

// 백스윙 크기: 빠르게 칠수록 크게 (사람처럼)
export const backLen = v => Math.min(0.34, 0.10 + 0.085 * v);

// 팔 각도 th (뒤로 들면 +) 일 때 로봇 쪽 좌표의 점 이동: 어깨 축 기준으로 y 축 둘레 회전
const rotY = (p, c, th) => {
  const dx = p[0] - c[0], dz = p[2] - c[2], C = Math.cos(th), S = Math.sin(th);
  return [c[0] + dx * C + dz * S, p[1], c[2] - dx * S + dz * C];
};
// 퍼터는 팔 끝을 따라 평행 이동
const putterShift = th => [-L * Math.sin(th), 0, L * (1 - Math.cos(th))];

export function simulate(J, o) {
  const aim = o.aim || 0, ca = Math.cos(aim), sa = Math.sin(aim);
  const W2 = p => [p[0] * ca - p[1] * sa, p[0] * sa + p[1] * ca, p[2]];   // 로봇 쪽 → 월드 (조준 회전)
  const V = p => new J.Vec3(p[0], p[1], p[2]);
  const RV = p => new J.RVec3(p[0], p[1], p[2]);
  const trash = [];
  const keep = x => (trash.push(x), x);

  // 층: 0 땅, 1 공, 2 로봇 (로봇은 공하고만 부딪힘)
  const settings = new J.JoltSettings();
  const pairs = new J.ObjectLayerPairFilterTable(3);
  pairs.EnableCollision(0, 1); pairs.EnableCollision(1, 2);
  const bpi = new J.BroadPhaseLayerInterfaceTable(3, 2);
  bpi.MapObjectToBroadPhaseLayer(0, new J.BroadPhaseLayer(0));
  bpi.MapObjectToBroadPhaseLayer(1, new J.BroadPhaseLayer(1));
  bpi.MapObjectToBroadPhaseLayer(2, new J.BroadPhaseLayer(1));
  settings.mObjectLayerPairFilter = pairs;
  settings.mBroadPhaseLayerInterface = bpi;
  settings.mObjectVsBroadPhaseLayerFilter = new J.ObjectVsBroadPhaseLayerFilterTable(bpi, 2, pairs, 3);
  settings.mMaxBodies = 64;
  const jolt = new J.JoltInterface(settings);
  J.destroy(settings);
  const sys = jolt.GetPhysicsSystem(), bi = sys.GetBodyInterface();
  const ps = sys.GetPhysicsSettings();
  ps.mMinVelocityForRestitution = 0.01;    // 기본 1 m/s 이면 느린 퍼팅에서 반발이 사라짐
  ps.mPenetrationSlop = 0.0005;
  ps.mSpeculativeContactDistance = 0.004;
  ps.mNumVelocitySteps = 40;
  sys.SetPhysicsSettings(ps);
  const g = gravityOf(o.slopeX || 0, o.slopeY || 0);
  sys.SetGravity(keep(V([g.x, g.y, g.z])));

  // 로봇 몸체(층 2)만 조준각만큼 돌려 놓음. 그린과 공은 돌리지 않음
  const make = (shapeSettings, pos, motion, layer, f) => {
    const sh = shapeSettings.Create().Get();
    const cs = new J.BodyCreationSettings(sh, keep(RV(pos)), keep(J.Quat.prototype.sRotation(keep(V([0, 0, 1])), layer === 2 ? aim : 0)), motion, layer);
    if (f) f(cs);
    const body = bi.CreateBody(cs);            // BodyID 반환값은 다음 호출에 덮이므로 Body 를 잡아 둠
    bi.AddBody(body.GetID(), J.EActivation_Activate);
    J.destroy(cs);
    return body.GetID();
  };
  // 질량은 모양의 밀도로 맞춤 (관성은 모양에서 계산)
  const dense = (ss, m, vol) => { ss.mDensity = m / vol; return ss; };

  // 그린
  const hx = o.dist, cup = o.cup !== false;
  const ground = c => { c.mFriction = 0.4; c.mRestitution = 0; };
  if (cup) {
    const m = greenMesh(hx, 0);
    const tl = new J.TriangleList();
    const v = m.vertices, I = m.indices;
    for (let i = 0; i < I.length; i += 3) {
      const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3;
      const t = new J.Triangle(keep(V([v[a], v[a + 1], v[a + 2]])), keep(V([v[b], v[b + 1], v[b + 2]])), keep(V([v[c], v[c + 1], v[c + 2]])));
      tl.push_back(t); J.destroy(t);
    }
    const ms = new J.MeshShapeSettings(tl);
    make(ms, [0, 0, 0], J.EMotionType_Static, 0, ground);
    J.destroy(tl);
    make(new J.BoxShapeSettings(keep(V([0.09, 0.09, 0.03])), 0), [hx, 0, -CUP_D - 0.03], J.EMotionType_Static, 0, ground);
  } else {
    make(new J.BoxShapeSettings(keep(V([30, 30, 0.05])), 0), [0, 0, -0.05], J.EMotionType_Static, 0, ground);
  }

  // 공
  const ball = make(dense(new J.SphereShapeSettings(BALL_R), BALL_M, 4 / 3 * Math.PI * BALL_R ** 3), [0, 0, BALL_R], J.EMotionType_Dynamic, 1, c => {
    c.mFriction = 0.4; c.mRestitution = 0;
    c.mLinearDamping = 0; c.mAngularDamping = 0;
    c.mMaxAngularVelocity = 2000;             // 기본값 47 rad/s 로는 1 m/s 넘게 구르는 공을 못 따라감
    c.mMotionQuality = J.EMotionQuality_LinearCast;
    c.mAllowSleeping = false;
    c.mEnhancedInternalEdgeRemoval = true;
  });

  // 로봇: 처음 자세는 헤드 면이 공 뒤 ADDRESS 만큼 (팔이 th0 만큼 뒤로)
  const th0 = Math.asin(ADDRESS / L);
  const shR = [XH - W, YS, ZS], shL = [XH + W, YS, ZS];
  const torso = make(new J.BoxShapeSettings(keep(V([0.2, 0.08, 0.05]))), W2([XH, YS + 0.12, ZS]), J.EMotionType_Static, 2);
  const linkBody = sh => make(dense(new J.BoxShapeSettings(keep(V([0.015, 0.015, L / 2])), 0.002), M_LINK, 0.03 * 0.03 * L),
    W2(rotY([sh[0], sh[1], sh[2] - L / 2], sh, th0)), J.EMotionType_Dynamic, 2, c => {
      c.mRotation = keep(J.Quat.prototype.sRotation(keep(V([0, 0, 1])), aim).MulQuat(keep(J.Quat.prototype.sRotation(keep(V([0, 1, 0])), th0))));
      c.mLinearDamping = 0; c.mAngularDamping = 0; c.mAllowSleeping = false;
    });
  const linkR = linkBody(shR), linkL = linkBody(shL);
  const sh0 = putterShift(th0);
  const headRest = [XH, 0, BALL_R];
  const comOff = [COM_P[0] - headRest[0], COM_P[1] - headRest[1], COM_P[2] - headRest[2]];
  const putter = make(new J.OffsetCenterOfMassShapeSettings(keep(V(comOff)), dense(new J.BoxShapeSettings(keep(V([HX, HY, HZ])), 0.002), M_PUTTER, 8 * HX * HY * HZ)),
    W2([headRest[0] + sh0[0], headRest[1], headRest[2] + sh0[2]]), J.EMotionType_Dynamic, 2, c => {
      c.mFriction = 0.2; c.mRestitution = FACE_E;
      c.mLinearDamping = 0; c.mAngularDamping = 0; c.mAllowSleeping = false;
      c.mMotionQuality = J.EMotionQuality_LinearCast;
    });

  const axis = W2([0, 1, 0]), norm = W2([1, 0, 0]);
  const hinge = (b1, b2, p, motor) => {
    const s = new J.HingeConstraintSettings();
    s.mSpace = J.EConstraintSpace_WorldSpace;
    s.mPoint1 = s.mPoint2 = keep(RV(p));
    s.mHingeAxis1 = s.mHingeAxis2 = keep(V(axis));
    s.mNormalAxis1 = s.mNormalAxis2 = keep(V(norm));
    if (motor) { const ms = s.mMotorSettings; ms.mMinTorqueLimit = -TAU; ms.mMaxTorqueLimit = TAU; }
    const c = bi.CreateConstraint(s, b1, b2);
    sys.AddConstraint(c); J.destroy(s);
    return c;
  };
  const handR = W2(rotY([shR[0], shR[1], shR[2] - L], shR, th0)), handL = W2(rotY([shL[0], shL[1], shL[2] - L], shL, th0));
  const motor = J.castObject(hinge(torso, linkR, W2(shR), true), J.HingeConstraint);
  hinge(torso, linkL, W2(shL));
  hinge(linkR, putter, handR);
  { // 왼손은 점 관절 (닫힌 고리가 과하게 묶이지 않게)
    const s = new J.PointConstraintSettings();
    s.mSpace = J.EConstraintSpace_WorldSpace;
    s.mPoint1 = s.mPoint2 = keep(RV(handL));
    sys.AddConstraint(bi.CreateConstraint(s, linkL, putter)); J.destroy(s);
  }
  motor.SetMotorState(J.EMotorState_Velocity);

  // 퍼터 위치 → 팔 각도 (로봇 쪽 좌표)
  const ux = ca, uy = sa;
  const thOf = () => {
    const p = bi.GetPosition(putter);
    const lx = (p.GetX() * ux + p.GetY() * uy) - headRest[0], lz = p.GetZ() - headRest[2];
    return Math.atan2(-lx, L - lz);
  };
  const headV = () => { const v = bi.GetLinearVelocity(putter); return v.GetX() * ux + v.GetY() * uy; };
  const faceX = () => { const p = bi.GetPosition(putter); return p.GetX() * ux + p.GetY() * uy + HX; };

  // 스윙 계획
  const v = o.speed, w = v / L;
  const thTop = Math.asin(Math.min(0.95, backLen(v) / L));
  const thEnd = -Math.asin(Math.min(0.9, (0.6 * backLen(v)) / L));
  const alpha = w * w / (2 * 0.8 * (thTop - 0.0));             // 다운스윙의 80% 에서 목표 속도
  const wBack = Math.max(0.9, 0.55 * w);
  let phase = 0, holdT = 0;

  const rec = recorder(2), tr = tracker(o);
  const stimp = o.stimp || 10;
  const fv = new J.Vec3(0, 0, 0), zero = new J.Vec3(0, 0, 0);
  let t = 0, prevHead = 0;
  for (;;) {
    const th = thOf(), fx = faceX();
    let target = 0, code = phase;
    if (phase === 0) { target = wBack * Math.min(1, 0.25 + 4 * (thTop - th)); if (th >= thTop) { phase = 1; holdT = 0; } }
    if (phase === 1) { target = 0; holdT += DT; if (holdT > 0.25) phase = 2; }
    if (phase === 2) { target = -Math.min(w, Math.sqrt(2 * alpha * Math.max(0, thTop - th)) + 0.15); if (th <= thEnd) phase = 3; }
    if (phase === 3) target = 0;
    // 임팩트 구간(공 3 mm 앞 ~ 30 mm 지남)에서는 모터를 놓고 팔·퍼터 관성만으로 침
    const coast = phase === 2 && fx > -BALL_R - 0.003 && fx < -BALL_R + 0.03;
    motor.SetMotorState(coast ? J.EMotorState_Off : J.EMotorState_Velocity);
    motor.SetTargetAngularVelocity(target);

    const bp = bi.GetPosition(ball), bv = bi.GetLinearVelocity(ball), bw = bi.GetAngularVelocity(ball);
    const P = { x: bp.GetX(), y: bp.GetY(), z: bp.GetZ() }, Vb = { x: bv.GetX(), y: bv.GetY(), z: bv.GetZ() };
    const F = rollingForce(P, Vb, { x: bw.GetX(), y: bw.GetY(), z: bw.GetZ() }, stimp);
    if (F) { fv.Set(F[0], F[1], 0); bi.AddForce(ball, fv, J.EActivation_Activate); }
    prevHead = headV();
    // 치기 전의 공은 잔디에 얹혀 있어 경사에서도 저절로 구르지 않음
    if (tr.impactT < 0 && fx < -BALL_R - 0.004) bi.SetLinearAndAngularVelocity(ball, zero, zero);
    else if (tr.impactT >= 0 && t - tr.impactT > 0.2 && atRest(P, Vb, stimp, g)) bi.SetLinearAndAngularVelocity(ball, zero, zero);

    jolt.Step(DT, 1);
    t += DT;

    const p2 = bi.GetPosition(ball), v2 = bi.GetLinearVelocity(ball);
    const p = { x: p2.GetX(), y: p2.GetY(), z: p2.GetZ() }, vb = { x: v2.GetX(), y: v2.GetY(), z: v2.GetZ() };
    if (tr.impactT < 0 && Math.hypot(vb.x, vb.y) > 0.02) tr.contact(t, prevHead);
    tr.after(t, p, vb, phase === 3);
    if (o.record !== false || o.path) {
      const q = bi.GetRotation(ball);
      rec.rec(t, p, { w: q.GetW(), x: q.GetX(), y: q.GetY(), z: q.GetZ() }, [thOf(), code], o.path);
    }
    if (tr.done) break;
  }
  const p2 = bi.GetPosition(ball);
  const result = tr.result(t, { x: p2.GetX(), y: p2.GetY(), z: p2.GetZ() });
  J.destroy(fv); J.destroy(zero);
  for (const x of trash) J.destroy(x);
  J.destroy(jolt);
  return { frames: rec.frames, path: rec.path, result };
}

// 해석식 예상: 헤드 속도 → 공 출발 속도 → 거리
export function predict(speed, stimp) {
  const launch = launchOf(speed, M_EFF, FACE_E);
  return { launch, dist: distFromLaunch(launch, stimp) };
}
export function flatSpeed(d, stimp) {
  let v = 1;
  for (let k = 0; k < 30; k++) v *= Math.sqrt(d / predict(v, stimp).dist);
  return v;
}
export const solve = (J, o) => solveWith(x => simulate(J, x), o, d => flatSpeed(d, o.stimp || 10));
