// 실제 부품 모양 (모든 3D 탭 공통). 물리 모델의 상자·원기둥 자리에 실제 규격대로 그린 모양을 대신 보여 줍니다.
// 물리 계산에는 쓰이지 않고 화면에만 쓰입니다. three.js r147 (전역 THREE) 이 먼저 있어야 합니다.
//
// 기본 좌표 (부품마다 같음): Z 가 주된 방향 (모터·엔코더는 축이 나오는 쪽, 보드는 부품이 붙은 면, 버튼은 누르는 면),
// X 는 나머지 중 긴 쪽. 상자 크기 W × D × H 는 X·Y·Z 방향 전체 길이 (m) 이고 가운데가 원점입니다.
// 치수 출처: NEMA ICS 16 (23형 57.2 mm, 보스 38.1, 구멍 간격 47.14 / 34형 86, 73, 69.6 / 17형 42.3, 22, 31),
// 아두이노 UNO R3·R4 WiFi 도면, StepperOnline CL57T·CL86T·DM542T 설명서, Leadshine DM860H, DFRobot TB6600 [DRI0043],
// Benewake TF-Luna, KP08 베어링 규격표, MG996R·MG90S 규격 (자세한 값은 docs/09-real-part-shapes.md).
(function () {
  if (!window.THREE) return;
  const T = THREE, PI = Math.PI;
  const C = {
    BLK: 0x1c1e21, CASE: 0x2a2d31, DARK: 0x3a3f45, GRAY: 0x707780, ALU: 0xc6cbd0, ALU2: 0xa9b0b7, STEEL: 0x9aa1a8, ZINC: 0x8e959c,
    PCB: 0x1f5fa8, TEAL: 0x00868c, PCBK: 0x24292e, TERM: 0x2f9e44, BTERM: 0x2a63b5, GOLD: 0xd0a84a, WHITE: 0xeeeeea,
    RED: 0xd8261c, YEL: 0xf0c020, COPPER: 0xb87333, CAPB: 0x203f7c, ORANGE: 0xe07a1f, GLASS: 0x101418, CREAM: 0xe9e2cf,
  };
  const lin = {};
  const col = hex => lin[hex] || (lin[hex] = new T.Color(hex).convertSRGBToLinear());

  // ---------- 조립 도구: 기본 도형을 모아 꼭짓점 색이 있는 형상 하나로 합침 ----------
  class Kit {
    constructor() { this.list = []; }
    add(geo, c, x = 0, y = 0, z = 0) { geo.translate(x, y, z); this.list.push([geo, c]); return geo; }
    box(w, d, h, x, y, z, c) { return this.add(new T.BoxGeometry(w, d, h), c, x, y, z); }
    // 원기둥: ax 방향 ('x'|'y'|'z'), r 은 -ax 쪽, r2 는 +ax 쪽 반지름
    cyl(r, h, x, y, z, ax, c, seg = 28, r2) {
      const g = new T.CylinderGeometry(r2 === undefined ? r : r2, r, h, seg);
      if (ax === 'z') g.rotateX(PI / 2); else if (ax === 'x') g.rotateZ(-PI / 2);
      return this.add(g, c, x, y, z);
    }
    // 평면 모양(XY)을 Z 로 밀어 올림 (z0 에서 z0 + h 까지)
    prism(shape, h, z0, c, seg = 10) {
      const g = new T.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false, curveSegments: seg });
      return this.add(g, c, 0, 0, z0);
    }
    sph(r, x, y, z, c, ws = 20, hs = 12, ts = 0, tl = PI) {
      return this.add(new T.SphereGeometry(r, ws, hs, 0, 2 * PI, ts, tl), c, x, y, z);
    }
    torus(R, r, x, y, z, ax, c) {
      const g = new T.TorusGeometry(R, r, 10, 36);
      if (ax === 'x') g.rotateY(PI / 2); else if (ax === 'y') g.rotateX(PI / 2);
      return this.add(g, c, x, y, z);
    }
    done() {
      let n = 0; const parts = [];
      for (const [geo, c] of this.list) {
        const g = geo.index ? geo.toNonIndexed() : geo;
        if (!g.attributes.normal) g.computeVertexNormals();
        parts.push([g, col(c)]); n += g.attributes.position.count;
      }
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), cl = new Float32Array(n * 3);
      let o = 0;
      for (const [g, c] of parts) {
        const p = g.attributes.position.array, q = g.attributes.normal.array, k = g.attributes.position.count;
        pos.set(p, o * 3); nor.set(q, o * 3);
        for (let i = 0; i < k; i++) { cl[(o + i) * 3] = c.r; cl[(o + i) * 3 + 1] = c.g; cl[(o + i) * 3 + 2] = c.b; }
        o += k; g.dispose();
      }
      const out = new T.BufferGeometry();
      out.setAttribute('position', new T.BufferAttribute(pos, 3));
      out.setAttribute('normal', new T.BufferAttribute(nor, 3));
      out.setAttribute('color', new T.BufferAttribute(cl, 3));
      out.computeBoundingSphere(); out.computeBoundingBox();
      return out;
    }
  }

  // 모서리를 깎은 사각형 (가운데 원점), 구멍 [x, y, r]
  function chamfer(w, d, c, holes = []) {
    const s = new T.Shape(), a = w / 2, b = d / 2;
    s.moveTo(-a + c, -b); s.lineTo(a - c, -b); s.lineTo(a, -b + c); s.lineTo(a, b - c); s.lineTo(a - c, b);
    s.lineTo(-a + c, b); s.lineTo(-a, b - c); s.lineTo(-a, -b + c); s.closePath();
    for (const [x, y, r] of holes) { const h = new T.Path(); h.absarc(x, y, r, 0, 2 * PI, true); s.holes.push(h); }
    return s;
  }
  function rounded(w, d, r) {
    const s = new T.Shape(), a = w / 2, b = d / 2;
    s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r);
    s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r);
    s.quadraticCurveTo(-a, -b, -a + r, -b);
    return s;
  }
  // 톱니 원판 (타이밍 풀리): 이 n 개, 이끝 반지름 ro, 이뿌리 ri, 가운데 구멍 rh
  function toothed(n, ro, ri, rh) {
    const s = new T.Shape();
    for (let i = 0; i < n; i++) {
      const a0 = 2 * PI * i / n, da = 2 * PI / n;
      const pts = [[ri, a0], [ri, a0 + da * 0.22], [ro, a0 + da * 0.38], [ro, a0 + da * 0.84], [ri, a0 + da]];
      pts.forEach(([r, a], j) => (i === 0 && j === 0 ? s.moveTo : s.lineTo).call(s, r * Math.cos(a), r * Math.sin(a)));
    }
    s.closePath();
    if (rh) { const h = new T.Path(); h.absarc(0, 0, rh, 0, 2 * PI, true); s.holes.push(h); }
    return s;
  }
  // 알루미늄 프로파일 단면 (20 × 20 단위, 홈 폭 6.2 mm, 홈 깊이 6 mm). n = 1 (2020) | 2 (2040, Y 방향으로 길다)
  function tslot(n) {
    const u = 0.02, a = u / 2, b = n * u / 2, g = 0.0031, dep = 0.0045, lip = 0.0018, wide = 0.0055;
    const s = new T.Shape(); const P = [];
    // 반시계 방향으로 둘레를 돌며 각 칸의 가운데에 T 홈
    const slot = (px, py, nx, ny) => {   // 홈 가운데 (px,py), 바깥 방향 (nx,ny), 진행 방향 (tx,ty) = (-ny, nx)
      const tx = -ny, ty = nx, q = (t, d) => P.push([px + tx * t - nx * d, py + ty * t - ny * d]);
      q(-g, 0); q(-g, lip); q(-wide, lip + 0.0008); q(-wide * 0.55, dep); q(wide * 0.55, dep); q(wide, lip + 0.0008); q(g, lip); q(g, 0);
    };
    const c = 0.0012;
    P.push([-a + c, -b]);
    slot(0, -b, 0, -1);
    P.push([a - c, -b], [a, -b + c]);
    for (let i = 0; i < n; i++) slot(a, -b + a + i * u, 1, 0);
    P.push([a, b - c], [a - c, b]);
    slot(0, b, 0, 1);
    P.push([-a + c, b], [-a, b - c]);
    for (let i = n - 1; i >= 0; i--) slot(-a, -b + a + i * u, -1, 0);
    P.push([-a, -b + c]);
    P.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
    s.closePath();
    for (let i = 0; i < n; i++) { const h = new T.Path(); h.absarc(0, -b + a + i * u, 0.0021, 0, 2 * PI, true); s.holes.push(h); }
    return s;
  }

  // ---------- 부품별 모양 ----------
  const B = {};

  // 스텝 모터 (NEMA 17·23·34). W = D = 사각 크기, H = 몸통 길이. +Z 가 축이 나오는 앞면
  // o.finish: 'black' | 'silver', o.enc: 뒤쪽 엔코더(폐루프) 길이, o.shaft: [반지름, 길이] (모델에 축이 따로 없을 때),
  // o.gear: [감속기 길이, 감속기 지름] 앞쪽에 유성 감속기 (H 에 포함), o.board: 뒤쪽 드라이버 보드 (MKS SERVO42D)
  B.stepper = (k, W, D, H, o = {}) => {
    const s = Math.min(W, D);
    const big = s > 0.075, mid = s > 0.05;
    const boss = o.boss || (big ? 0.073 : mid ? 0.0381 : 0.022);
    const sp = (big ? 0.0695 : mid ? 0.04714 : 0.031) / 2, hr = big ? 0.0033 : mid ? 0.0026 : 0.0016;
    const cap = o.finish === 'silver' ? C.ALU : C.CASE, stack = C.BLK;
    let z = -H / 2;
    const gearL = o.gear ? o.gear[0] : 0, enc = o.enc || 0, brd = o.board || 0;
    const tr = Math.min(0.012, (H - gearL) * 0.13), tf = Math.min(0.009, (H - gearL) * 0.1);
    if (enc) {          // 폐루프 엔코더 덮개: 검은 사각 덮개 + 케이블 두 가닥
      k.prism(chamfer(s * 0.97, s * 0.97, s * 0.1), enc, z, C.BLK);
      for (const yy of [-0.25, 0.25]) k.cyl(0.0045, 0.012, s * 0.49 + 0.005, yy * s, z + enc * 0.5, 'x', C.DARK, 14);
      z += enc;
    }
    if (brd) {          // 뒤쪽 드라이버 보드와 덮개
      k.prism(chamfer(s, s, s * 0.1), brd * 0.35, z, C.PCB); k.prism(chamfer(s * 0.98, s * 0.98, s * 0.1), brd * 0.65, z + brd * 0.35, C.CASE);
      k.box(0.012, 0.006, 0.006, -s * 0.3, s / 2 + 0.002, z + brd * 0.4, C.WHITE);
      z += brd;
    }
    const body = H - gearL - enc - brd;
    k.prism(chamfer(s, s, s * 0.08), tr, z, cap);
    k.prism(chamfer(s * 0.985, s * 0.985, s * 0.15), body - tr - tf, z + tr, stack);
    const holes = [[sp, sp, hr], [-sp, sp, hr], [sp, -sp, hr], [-sp, -sp, hr]];
    k.prism(chamfer(s, s, s * 0.08, gearL ? [] : holes), tf, z + body - tf, cap);
    if (!enc && !brd) k.box(0.012, 0.008, 0.01, 0, s / 2 + 0.003, z + tr * 0.6, C.BLK);     // 모터 선 나오는 곳
    z += body;
    if (gearL) {        // 유성 감속기: 둥근 몸통 + 앞쪽 사각 플랜지
      const gd = o.gear[1] || s * 0.95;
      k.cyl(gd / 2, gearL * 0.75, 0, 0, z + gearL * 0.375, 'z', C.BLK, 40);
      k.cyl(gd / 2 + 0.0008, 0.002, 0, 0, z + gearL * 0.3, 'z', C.DARK, 40);
      k.prism(chamfer(s, s, s * 0.08, holes), gearL * 0.25, z + gearL * 0.75, C.BLK);
      z += gearL;
    }
    k.cyl(boss / 2, 0.0016, 0, 0, z + 0.0008, 'z', o.finish === 'silver' || gearL ? C.ALU2 : C.CASE, 40);
    if (o.shaft) {
      k.cyl(o.shaft[0], o.shaft[1], 0, 0, z + o.shaft[1] / 2, 'z', C.STEEL, 20);
      if (big) k.box(o.shaft[0] * 0.5, o.shaft[0] * 0.9, o.shaft[1] * 0.6, o.shaft[0] * 0.8, 0, z + o.shaft[1] * 0.6, C.DARK);   // 키
    }
  };

  // 모터 드라이버. W 길이, D 너비, H 두께. -Z 가 붙이는 면
  // o.style: 'dm' (DM542T·DM860H·CL57T·CL86T: 알루미늄 방열판 + 검은 덮개 + 옆면 초록 단자),
  //          'tb' (TB6600: 검은 알루미늄 몸통, 옆면 방열 핀, 양 끝 단자), 'bts' (BTS7960: 기판 위 큰 방열판)
  B.driver = (k, W, D, H, o = {}) => {
    const z0 = -H / 2;
    if (o.style === 'bts') {
      k.box(W, D, 0.0016, 0, 0, z0 + 0.0008, C.PCB);
      const fz = z0 + 0.0016, fh = H - 0.0016 - 0.002;
      k.box(W * 0.8, D * 0.8, 0.003, 0, 0, fz + 0.0015, C.ALU2);
      for (let i = 0; i < 9; i++) k.box(0.0014, D * 0.8, fh - 0.003, -W * 0.38 + i * W * 0.095, 0, fz + 0.003 + (fh - 0.003) / 2, C.ALU2);
      k.box(0.008, D * 0.5, 0.009, -W / 2 + 0.004, 0, fz + 0.0045, C.BTERM);
      k.box(0.006, 0.012, 0.006, W / 2 - 0.004, 0, fz + 0.003, C.BLK);
      return;
    }
    if (o.style === 'tb') {
      // 몸통 (방열 핀은 -Y 면), 양 끝 초록 단자, 위 DIP 스위치·표 붙임
      const fin = Math.min(0.01, D * 0.2), core = D - fin;
      k.box(W - 0.01, core, H, 0, fin / 2, 0, C.CASE);
      for (let i = 0; i < 8; i++) k.box(W - 0.014, fin, H * 0.06, 0, -D / 2 + fin / 2, z0 + H * (0.08 + i * 0.12), C.CASE);
      for (const sx of [-1, 1]) {
        k.box(0.005, core * 0.75, H * 0.45, sx * (W / 2 - 0.0025), fin / 2, -H * 0.12, C.TERM);
        for (let i = 0; i < 6; i++) k.cyl(0.0012, 0.0015, sx * (W / 2 - 0.0025), fin / 2 - core * 0.32 + i * core * 0.128, H * 0.11 + 0.0007, 'z', C.STEEL, 10);
      }
      k.box(0.018, 0.007, 0.0015, W * 0.15, fin / 2 + core * 0.2, H / 2 + 0.0006, C.RED);
      k.box(W * 0.45, core * 0.45, 0.0004, -W * 0.12, fin / 2 - core * 0.1, H / 2 + 0.0002, C.WHITE);
      return;
    }
    // 'dm' 계열
    const base = Math.min(0.006, H * 0.18), ear = Math.min(0.012, W * 0.1);
    const bs = new T.Shape(); { const a = W / 2, b = D / 2;
      bs.moveTo(-a, -b); bs.lineTo(a, -b); bs.lineTo(a, b); bs.lineTo(-a, b); bs.closePath();
      for (const sx of [-1, 1]) for (const sy of [-0.3, 0.3]) { const h = new T.Path(); h.absarc(sx * (a - ear * 0.45), sy * D, 0.0022, 0, 2 * PI, true); bs.holes.push(h); } }
    k.prism(bs, base, z0, o.base || C.ALU2);
    k.box(W - 2 * ear, D, H - base, 0, 0, z0 + base + (H - base) / 2, C.CASE);
    // 옆면(+Y) 단자: 신호 단자와 전원·모터 단자
    const ty = D / 2 + 0.001, th = (H - base) * 0.42, tz = z0 + base + (H - base) * 0.45;
    k.box((W - 2 * ear) * 0.36, 0.004, th, -(W - 2 * ear) * 0.27, ty - 0.002, tz, C.TERM);
    k.box((W - 2 * ear) * 0.42, 0.004, th, (W - 2 * ear) * 0.22, ty - 0.002, tz, C.TERM);
    for (let i = 0; i < 12; i++) {
      const x = -(W - 2 * ear) * 0.43 + i * (W - 2 * ear) * 0.075;
      k.box(0.0022, 0.0006, 0.0022, x, ty + 0.0003, tz + th * 0.18, C.STEEL);
    }
    k.box(0.016, 0.0006, 0.007, -(W - 2 * ear) * 0.05, ty - 0.0006, tz + th * 0.95, C.RED);   // DIP 스위치
    k.box((W - 2 * ear) * 0.6, D * 0.55, 0.0004, 0, -D * 0.05, H / 2 + 0.0002, C.WHITE);          // 표 붙임
    k.box(0.004, 0.002, 0.0008, (W - 2 * ear) * 0.38, D * 0.32, H / 2 + 0.0004, C.RED);           // LED
  };

  // 아두이노 UNO (R3: USB-B·ATmega328P / R4 WiFi: USB-C·ESP32-S3·LED 매트릭스). 68.6 × 53.4, -Z 가 기판 밑면
  B.uno = (k, W, D, H, o = {}) => {
    const sx = W / 0.0686, sy = D / 0.0534, z0 = -H / 2, pz = z0 + 0.0016;
    const X = mm => (-W / 2 + mm * 0.001 * sx), Y = mm => (-D / 2 + mm * 0.001 * sy);
    const pcb = new T.Shape(); {   // 오른쪽 위가 꺾인 UNO 기판 모양
      const p = [[0, 0], [66.0, 0], [68.6, 2.5], [68.6, 37.6], [66.0, 40.2], [66.0, 51.0], [63.5, 53.4], [0, 53.4]];
      p.forEach(([x, y], i) => (i ? pcb.lineTo : pcb.moveTo).call(pcb, X(x), Y(y)));
      for (const [x, y] of [[14.0, 2.5], [15.3, 50.7], [66.1, 7.6], [66.1, 35.5]]) { const h = new T.Path(); h.absarc(X(x), Y(y), 0.0016, 0, 2 * PI, true); pcb.holes.push(h); }
    }
    k.prism(pcb, 0.0016, z0, C.TEAL);
    if (o.r4) {
      k.box(0.0089, 0.0073, 0.0032, X(1.5), Y(38.1), pz + 0.0016, C.STEEL);                  // USB-C
      k.box(0.0166, 0.0132, 0.0024, X(15), Y(41), pz + 0.0012, C.STEEL);                      // ESP32-S3 모듈 덮개
      k.box(0.03, 0.0125, 0.0008, X(46), Y(26), pz + 0.0004, C.PCBK);                        // LED 12 × 8
      for (let i = 0; i < 12; i++) for (let j = 0; j < 8; j++) k.box(0.0012, 0.0007, 0.0005, X(32.5 + i * 2.45), Y(21.2 + j * 1.35), pz + 0.001, C.CREAM);
      k.box(0.007, 0.007, 0.0012, X(30), Y(12), pz + 0.0006, C.BLK);                          // RA4M1
      k.box(0.004, 0.006, 0.0025, X(62), Y(46), pz + 0.0013, C.BLK);                          // Qwiic 커넥터
    } else {
      k.box(0.0163, 0.012, 0.0109, X(3.8), Y(38.1), pz + 0.0055, C.STEEL);                   // USB-B
      k.box(0.0355, 0.0075, 0.0035, X(46), Y(18.5), pz + 0.0018, C.BLK);                      // ATmega328P (DIP28) + 소켓
      k.box(0.006, 0.006, 0.0025, X(55), Y(44), pz + 0.0012, C.DARK);                         // ICSP
      k.box(0.0035, 0.0035, 0.0025, X(8.5), Y(49), pz + 0.0012, C.ALU);                       // 리셋 버튼
      k.cyl(0.0012, 0.0021, X(25), Y(7), pz + 0.0011, 'z', C.ALU, 12);                        // 수정 발진자 자리
    }
    k.box(0.0142, 0.009, 0.011, X(5.1), Y(7.6), pz + 0.0055, C.BLK);                          // DC 잭
    k.cyl(0.0035, 0.0028, X(20.5), Y(9.5), pz + 0.0014, 'z', C.BLK, 16);                      // 전해 콘덴서 둘
    k.cyl(0.0035, 0.0028, X(20.5), Y(15), pz + 0.0014, 'z', C.BLK, 16);
    // 핀 소켓 (높이 8.5 mm): 디지털 10 + 8 핀 (위), 전원 8 + 아날로그 6 핀 (아래)
    const hdr = (x0, y, nPin) => {
      const w = nPin * 0.00254; k.box(w, 0.0025, 0.0085, X(x0) + w / 2, Y(y), pz + 0.00425, C.BLK);
      for (let i = 0; i < nPin; i++) k.box(0.0009, 0.0009, 0.0003, X(x0) + 0.00127 + i * 0.00254, Y(y), pz + 0.0086, C.GOLD);
    };
    hdr(17.3, 51.3, 10); hdr(44.2, 51.3, 8); hdr(27.0, 2.3, 8); hdr(49.8, 2.3, 6);
  };

  // 강압 컨버터 XL4015 (파란 기판 + 큰 코일 + 콘덴서 둘 + 가변 저항). -Z 가 밑면
  B.buck = (k, W, D, H, o = {}) => {
    const z0 = -H / 2, pz = z0 + 0.0016, L = Math.max(W, D) === W;
    k.box(W, D, 0.0016, 0, 0, z0 + 0.0008, C.PCB);
    const u = (a, b) => (L ? [a * W / 2, b * D / 2] : [b * W / 2, a * D / 2]);
    const hh = Math.min(H - 0.0016, 0.012);
    k.box(Math.min(W, D) * 0.48, Math.min(W, D) * 0.48, hh * 0.7, ...u(0.05, 0.1), pz + hh * 0.35, C.BLK);          // 코일
    for (const a of [-0.62, 0.62]) k.cyl(Math.min(W, D) * 0.16, hh * 0.85, ...u(a, 0.25), pz + hh * 0.425, 'z', C.BLK, 18);   // 콘덴서
    for (const a of [-0.62, 0.62]) k.cyl(Math.min(W, D) * 0.1, 0.0006, ...u(a, 0.25), pz + hh * 0.85 + 0.0003, 'z', C.ALU, 12);
    k.box(0.0095, 0.0045, 0.0095, ...u(0.0, -0.72), pz + 0.0048, C.BTERM);                                            // 가변 저항
    k.cyl(0.0012, 0.001, ...u(-0.1, -0.72), pz + 0.0099, 'z', C.GOLD, 10);
    k.box(0.006, 0.006, 0.002, ...u(-0.45, -0.25), pz + 0.001, C.BLK);                                                // XL4015 IC
    for (const a of [-0.9, 0.9]) for (const b of [-0.5, 0.5]) k.cyl(0.0012, 0.0004, ...u(a, b), pz + 0.0002, 'z', C.GOLD, 10);
  };

  // 승압 컨버터 (150W 급: 노란 고리 코일 + 방열판 둘 + 큰 콘덴서 + 초록 단자). -Z 가 밑면
  B.boost = (k, W, D, H, o = {}) => {
    const z0 = -H / 2, pz = z0 + 0.0016, hh = H - 0.0016;
    k.box(W, D, 0.0016, 0, 0, z0 + 0.0008, C.PCB);
    const r = Math.min(W, D) * 0.2;
    k.torus(r * 0.75, r * 0.32, -W * 0.12, D * 0.12, pz + r * 0.35, 'z', C.YEL);
    for (const x of [W * 0.15, W * 0.32]) {
      k.box(0.002, D * 0.45, hh * 0.8, x, -D * 0.18, pz + hh * 0.4, C.ALU2);
      for (let i = 0; i < 3; i++) k.box(0.006, 0.001, hh * 0.75, x + 0.003, -D * 0.38 + i * D * 0.2, pz + hh * 0.37, C.ALU2);
    }
    k.cyl(r * 0.55, hh * 0.9, -W * 0.33, -D * 0.25, pz + hh * 0.45, 'z', C.BLK, 18);
    k.cyl(r * 0.55, hh * 0.9, W * 0.38, D * 0.25, pz + hh * 0.45, 'z', C.BLK, 18);
    for (const sx of [-1, 1]) k.box(0.0075, D * 0.32, 0.01, sx * (W / 2 - 0.004), sx * D * 0.3, pz + 0.005, C.BTERM);
    k.box(0.0095, 0.0045, 0.0095, W * 0.05, -D * 0.38, pz + 0.0048, C.BTERM);
  };

  // PD 트리거 보드 (USB-C 리셉터클 + 나사 단자)
  B.pd = (k, W, D, H, o = {}) => {
    const z0 = -H / 2, pz = z0 + 0.0012, L = W >= D;
    k.box(W, D, 0.0012, 0, 0, z0 + 0.0006, C.PCBK);
    const a = L ? W : D, along = (t, dz, w, d, h, c) => k.box(L ? w : d, L ? d : w, h, L ? t * a / 2 : 0, L ? 0 : t * a / 2, pz + dz, c);
    along(-0.62, 0.0016, 0.0074, 0.009, 0.0032, C.STEEL);
    along(0.55, Math.min(H - 0.0012, 0.008) / 2, 0.0075, Math.min(W, D) * 0.85, Math.min(H - 0.0012, 0.008), C.BTERM);
    along(0.05, 0.0005, 0.003, 0.003, 0.001, C.BLK);
  };

  // 보조배터리: 둥근 모서리 몸통, 한쪽 끝에 USB 단자, 위에 잔량 표시
  B.powerbank = (k, W, D, H, o = {}) => {
    const r = Math.min(W, D) * 0.12;
    const sh = rounded(W, D, r);
    const g = new T.ExtrudeGeometry(sh, { depth: H - 0.004, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 3, curveSegments: 8 });
    g.scale((W - 0.0001) / (W + 0.004), (D - 0.0001) / (D + 0.004), 1);
    k.add(g, 0x30343a, 0, 0, -H / 2 + 0.002);
    const ex = W / 2 + 0.0002;
    k.box(0.0006, 0.009, 0.0032, ex, -D * 0.22, 0, C.BLK);
    k.box(0.0006, 0.009, 0.0032, ex, 0, 0, C.BLK);
    k.box(0.0006, 0.012, 0.0045, ex, D * 0.25, 0, C.BLK);
    k.box(W * 0.12, D * 0.18, 0.0004, W * 0.32, 0, H / 2 + 0.0002, C.GLASS);
    for (let i = 0; i < 4; i++) k.box(0.002, 0.0015, 0.0005, W * 0.28 + i * 0.003, 0, H / 2 + 0.0004, 0x3ad06a);
  };

  // TF-Luna (35 × 21.25 × 13.5): +Z 가 렌즈 면. o.lens: 렌즈도 그림
  B.tfluna = (k, W, D, H, o = {}) => {
    const body = new T.ExtrudeGeometry(rounded(W - 0.002, D - 0.002, 0.002), { depth: H - 0.002, bevelEnabled: true, bevelThickness: 0.001, bevelSize: 0.001, bevelSegments: 2, curveSegments: 6 });
    k.add(body, C.BLK, 0, 0, -H / 2 + 0.001);
    k.box(W * 0.9, D * 0.82, 0.0004, 0, 0, H / 2 + 0.0002, 0x26292d);
    // 렌즈 둘: 지름 10.5, 중심 간격 10.5 (Benewake 도면)
    if (o.lens !== false) for (const sx of [-1, 1]) {
      k.cyl(0.00525, 0.001, sx * 0.00525, 0, H / 2 + 0.0005, 'z', C.DARK, 24);
      k.cyl(0.0042, 0.0004, sx * 0.00525, 0, H / 2 + 0.0012, 'z', sx < 0 ? 0x3b2a4a : 0x1d2a3a, 24);
    }
    k.box(0.008, 0.0045, 0.003, 0, D / 2 - 0.004, -H / 2 - 0.0012, C.WHITE);    // 뒤쪽 6핀 커넥터
    for (const sx of [-1, 1]) k.cyl(0.0012, 0.0006, sx * (W / 2 - 0.0025), 0, -H / 2 - 0.0002, 'z', C.STEEL, 10);
  };

  // 1.3 인치 OLED 모듈: 기판 + 검은 화면 + 4핀 머리핀. +Z 가 화면 쪽. o.screen === false 면 화면은 모델 것을 씀
  B.oled = (k, W, D, H, o = {}) => {
    const z0 = -H / 2, th = Math.min(H, 0.0012);
    const sh = new T.Shape(); { const a = W / 2, b = D / 2;
      sh.moveTo(-a, -b); sh.lineTo(a, -b); sh.lineTo(a, b); sh.lineTo(-a, b); sh.closePath();
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) { const h = new T.Path(); h.absarc(sx * (a - 0.002), sy * (b - 0.002), 0.001, 0, 2 * PI, true); sh.holes.push(h); } }
    k.prism(sh, th, z0, C.PCB);
    if (o.screen !== false) {
      k.box(W * 0.95, D * 0.6, Math.max(0.0012, H - th - 0.0004), 0, -D * 0.06, z0 + th + Math.max(0.0012, H - th - 0.0004) / 2, C.GLASS);
      k.box(W * 0.82, D * 0.42, 0.0002, 0, -D * 0.06, H / 2 + 0.0001, 0x0f2a3a);
    }
    for (let i = 0; i < 4; i++) k.box(0.0009, 0.0009, 0.007, (i - 1.5) * 0.00254, D / 2 - 0.0016, z0 - 0.0035 + th, C.GOLD);
    k.box(0.0102, 0.0025, 0.0025, 0, D / 2 - 0.0016, z0 - 0.0013, C.BLK);
  };

  // 서보 (MG996R 40.7 × 19.7 × 42.9 / MG90S 22.8 × 12.2 × 22.5): +Z 가 출력축 쪽. 날개는 몸통보다 길게 나옴
  B.servo = (k, W, D, H, o = {}) => {
    const big = W > 0.03, z0 = -H / 2;
    const earZ = z0 + H * (big ? 0.62 : 0.64), earL = W * (big ? 1.34 : 1.42), earT = big ? 0.0025 : 0.002;
    const topH = H * 0.14;
    k.box(W, D, H - topH, 0, 0, z0 + (H - topH) / 2, o.color || C.BLK);
    const sh = new T.Shape(); { const a = earL / 2, b = D / 2;
      sh.moveTo(-a, -b); sh.lineTo(a, -b); sh.lineTo(a, b); sh.lineTo(-a, b); sh.closePath();
      for (const sx of [-1, 1]) for (const sy of big ? [-0.5, 0.5] : [0]) { const h = new T.Path(); h.absarc(sx * (a - (big ? 0.0035 : 0.0025)), sy * D * 0.5, big ? 0.0022 : 0.0012, 0, 2 * PI, true); sh.holes.push(h); } }
    k.prism(sh, earT, earZ, o.color || C.BLK);
    const ox = W / 2 - D / 2;
    k.cyl(D / 2, topH, ox, 0, H / 2 - topH / 2, 'z', o.color || C.BLK, 28);
    k.box(W - D / 2, D * 0.82, topH * 0.7, -D / 4, 0, H / 2 - topH + topH * 0.35, o.color || C.BLK);
    k.cyl(big ? 0.003 : 0.0024, big ? 0.004 : 0.003, ox, 0, H / 2 + (big ? 0.002 : 0.0015), 'z', C.WHITE, 14);
    k.box(0.0006, D * 0.6, H * 0.25, -W / 2 - 0.0003, 0, z0 + H * 0.3, C.WHITE);   // 표 붙임
    for (const [i, c] of [C.ORANGE, C.RED, 0x6b4a2a].entries()) k.cyl(0.0006, 0.01, -W / 2 - 0.004, (i - 1) * 0.0013, z0 + H * 0.12, 'x', c, 8);
  };

  // 축 엔코더 (지름 38 mm 형): +Z 가 축 쪽. 알루미늄 몸통, 앞 플랜지, 검은 뒤 뚜껑, 옆으로 케이블
  B.encoder = (k, W, D, H, o = {}) => {
    const r = Math.min(W, D) / 2, z0 = -H / 2;
    k.cyl(r * 0.97, H * 0.18, 0, 0, z0 + H * 0.09, 'z', C.BLK, 40);
    k.cyl(r, H * 0.62, 0, 0, z0 + H * 0.18 + H * 0.31, 'z', C.ALU, 40);
    k.cyl(r * 0.98, 0.0005, 0, 0, z0 + H * 0.5, 'z', C.ALU2, 40);
    const fl = new T.Shape(); fl.absarc(0, 0, r * 0.98, 0, 2 * PI, false);
    for (let i = 0; i < 3; i++) { const a = 2 * PI * i / 3 + PI / 6, h = new T.Path(); h.absarc(r * 0.78 * Math.cos(a), r * 0.78 * Math.sin(a), 0.0014, 0, 2 * PI, true); fl.holes.push(h); }
    k.prism(fl, H * 0.14, z0 + H * 0.8, C.ALU2, 32);
    k.cyl(r * 0.52, H * 0.06, 0, 0, z0 + H * 0.97, 'z', C.ALU2, 28);
    k.cyl(0.004, 0.01, r + 0.004, 0, z0 + H * 0.2, 'x', C.BLK, 14);    // 케이블 고정구
  };

  // 타이밍 풀리 (HTD 5M·GT2): +Z 가 허브 쪽. 이 개수 o.n
  B.pulley = (k, W, D, H, o = {}) => {
    const R = Math.min(W, D) / 2, n = o.n || 20, z0 = -H / 2;
    const fl = R, ro = R * (o.flange === false ? 1 : 0.9), ri = ro - Math.min(0.0021, ro * 0.12);
    const hubL = H * (o.hub === undefined ? 0.3 : o.hub), beltW = H - hubL - (o.flange === false ? 0 : 0.002);
    const bore = Math.min(0.004, R * 0.25);
    let z = z0;
    if (o.flange !== false) { const s = new T.Shape(); s.absarc(0, 0, fl, 0, 2 * PI, false); const h = new T.Path(); h.absarc(0, 0, bore, 0, 2 * PI, true); s.holes.push(h); k.prism(s, 0.001, z, C.ALU2, 40); z += 0.001; }
    const t = toothed(n, ro, ri, bore);
    if (n > 40) for (let i = 0; i < 6; i++) { const a = 2 * PI * i / 6, h = new T.Path(); h.absarc(ri * 0.62 * Math.cos(a), ri * 0.62 * Math.sin(a), ri * 0.17, 0, 2 * PI, true); t.holes.push(h); }
    k.prism(t, beltW, z, C.ALU, 6); z += beltW;
    if (o.flange !== false) { const s = new T.Shape(); s.absarc(0, 0, fl, 0, 2 * PI, false); const h = new T.Path(); h.absarc(0, 0, bore, 0, 2 * PI, true); s.holes.push(h); k.prism(s, 0.001, z, C.ALU2, 40); z += 0.001; }
    if (hubL > 0) {
      const hr = Math.min(ri * 0.85, Math.max(bore * 2.4, 0.007));
      const s = new T.Shape(); s.absarc(0, 0, hr, 0, 2 * PI, false); const h = new T.Path(); h.absarc(0, 0, bore, 0, 2 * PI, true); s.holes.push(h);
      k.prism(s, hubL, z, C.ALU, 28);
      k.cyl(0.0015, 0.0012, 0, hr, z + hubL / 2, 'y', C.BLK, 10);   // 고정 나사
    }
  };

  // 커플링. o.type: 'flange' (원판 + 허브, 볼트 구멍 4) | 'disk' (허브 둘 + 가운데 판) | 'helical' (홈이 감긴 원통) | 'jaw'
  B.coupling = (k, W, D, H, o = {}) => {
    const R = Math.min(W, D) / 2, z0 = -H / 2;
    if (o.type === 'flange') {
      const s = new T.Shape(); s.absarc(0, 0, R, 0, 2 * PI, false);
      for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2, h = new T.Path(); h.absarc(R * 0.72 * Math.cos(a), R * 0.72 * Math.sin(a), R * 0.11, 0, 2 * PI, true); s.holes.push(h); }
      const h = new T.Path(); h.absarc(0, 0, 0.004, 0, 2 * PI, true); s.holes.push(h);
      k.prism(s, H * 0.3, z0, C.STEEL, 36);
      const s2 = new T.Shape(); s2.absarc(0, 0, R * 0.5, 0, 2 * PI, false); const h2 = new T.Path(); h2.absarc(0, 0, 0.004, 0, 2 * PI, true); s2.holes.push(h2);
      k.prism(s2, H * 0.7, z0 + H * 0.3, C.STEEL, 28);
      k.cyl(0.0016, 0.0014, 0, R * 0.5, z0 + H * 0.65, 'y', C.BLK, 10);
      return;
    }
    if (o.type === 'jaw') {
      for (const s of [-1, 1]) k.cyl(R, H * 0.4, 0, 0, s * H * 0.3, 'z', C.ALU, 32);
      k.cyl(R * 0.92, H * 0.2, 0, 0, 0, 'z', o.spider || 0xd23a3a, 28);
      return;
    }
    k.cyl(R, H, 0, 0, 0, 'z', C.ALU, 36);
    if (o.type === 'disk') {
      for (const s of [-1, 1]) k.cyl(R * 1.002, H * 0.04, 0, 0, s * H * 0.06, 'z', C.DARK, 36);
      for (const s of [-1, 1]) k.cyl(R * 1.004, H * 0.012, 0, 0, s * H * 0.33, 'z', C.DARK, 36);
    } else for (let i = 0; i < 5; i++) k.cyl(R * 1.004, H * 0.025, 0, 0, -H * 0.2 + i * H * 0.1, 'z', C.DARK, 36);
    for (const s of [-1, 1]) k.cyl(0.0014, 0.001, 0, R + 0.0003, s * H * 0.38, 'y', C.BLK, 10);
  };

  // 필로우 블록 베어링 KP08 (길이 55, 높이 29, 축 높이 15, 폭 13, 볼트 간격 42). -Z 가 밑면, X 가 길이
  B.kp08 = (k, W, D, H, o = {}) => {
    const z0 = -H / 2, sc = H / 0.029, hc = z0 + 0.015 * sc, rh = 0.0135 * sc;
    const sh = new T.Shape(); { const a = W / 2, t = 0.0065 * sc;
      sh.moveTo(-a, z0); sh.lineTo(a, z0); sh.lineTo(a, z0 + t); sh.lineTo(rh * 0.95, z0 + t + 0.003 * sc);
      sh.absarc(0, hc, rh, Math.atan2(z0 + t + 0.003 * sc - hc, rh * 0.95), PI - Math.atan2(z0 + t + 0.003 * sc - hc, rh * 0.95), false);
      sh.lineTo(-a, z0 + t); sh.closePath();
      const h = new T.Path(); h.absarc(0, hc, 0.011 * sc, 0, 2 * PI, true); sh.holes.push(h); }
    // XZ 면 모양을 Y 로 밀기: 평면 도형은 XY 에서 만들어 Z 로 밀므로 돌려서 씀
    const g = new T.ExtrudeGeometry(sh, { depth: D, bevelEnabled: false, curveSegments: 20 });
    // rotateX(+90°) 로 (x, y, z) → (x, -z, y): 도형의 y 가 Z 로, 밀기 방향 z 가 -Y 로 감
    g.translate(0, 0, -D / 2); g.rotateX(PI / 2);
    k.add(g, C.ZINC);
    for (const sx of [-1, 1]) k.cyl(0.0035 * sc, 0.0008, sx * 0.021 * sc, 0, z0 + 0.0065 * sc + 0.0004, 'z', C.DARK, 14);   // 볼트 구멍 자리
    const ring = new T.Shape(); ring.absarc(0, 0, 0.011 * sc, 0, 2 * PI, false); const hh = new T.Path(); hh.absarc(0, 0, 0.004, 0, 2 * PI, true); ring.holes.push(hh);
    const rg = new T.ExtrudeGeometry(ring, { depth: D * 1.25, bevelEnabled: false, curveSegments: 24 });
    rg.translate(0, 0, -D * 0.625); rg.rotateX(PI / 2); rg.translate(0, 0, hc);
    k.add(rg, C.STEEL);
    k.cyl(0.0012, 0.0012, 0, 0, hc + 0.011 * sc + 0.0005, 'z', C.BLK, 10);   // 그리스 니플 자리
  };

  // 전해 콘덴서: +Z 가 윗면 (은색 안전변 + 줄무늬)
  B.cap = (k, W, D, H, o = {}) => {
    const r = Math.min(W, D) / 2;
    k.cyl(r, H * 0.97, 0, 0, -H * 0.015, 'z', o.color || C.CAPB, 28);
    k.cyl(r * 0.9, 0.0006, 0, 0, H / 2 - 0.0003, 'z', C.ALU, 28);
    k.box(0.0004, r * 0.6, H * 0.9, r * 0.98, 0, -H * 0.02, 0xb6c2d6);
    for (const sx of [-1, 1]) k.cyl(0.0004, 0.006, sx * r * 0.4, 0, -H / 2 - 0.003, 'z', C.STEEL, 8);
  };

  // 비상정지 버섯 버튼 (지름 40 mm): +Z 가 누르는 쪽
  B.estopBtn = (k, W, D, H, o = {}) => {
    const r = Math.min(W, D) / 2, z0 = -H / 2;
    k.cyl(r * 0.72, H * 0.2, 0, 0, z0 + H * 0.1, 'z', C.YEL, 32);
    k.cyl(r * 0.45, H * 0.2, 0, 0, z0 + H * 0.3, 'z', C.RED, 28);
    k.cyl(r, H * 0.15, 0, 0, z0 + H * 0.475, 'z', C.RED, 36, r * 0.98);
    // 둥근 머리: 밑 반지름 rb, 높이 h 인 구의 일부
    const rb = r * 0.98, h = Math.min(H * 0.45, rb * 0.9), Rs = (rb * rb + h * h) / (2 * h), th = Math.asin(rb / Rs);
    const dome = new T.SphereGeometry(Rs, 32, 10, 0, 2 * PI, 0, th);
    dome.rotateX(PI / 2); dome.translate(0, 0, z0 + H * 0.55 - Rs * Math.cos(th));
    k.add(dome, C.RED);
  };
  // 비상정지 상자 (보호 덮개 일체형): 노란 상자, 앞면 둘레 보호 테
  B.estopBox = (k, W, D, H, o = {}) => {
    const z0 = -H / 2;
    k.add(new T.ExtrudeGeometry(rounded(W - 0.004, D - 0.004, 0.006), { depth: H - 0.004, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 2, curveSegments: 6 }), C.YEL, 0, 0, z0 + 0.002);
    for (const a of [0, PI]) { const s = new T.Shape(); s.absarc(0, 0, Math.min(W, D) * 0.44, a + 0.35, a + PI - 0.35, false); s.absarc(0, 0, Math.min(W, D) * 0.38, a + PI - 0.35, a + 0.35, true); k.prism(s, 0.016, H / 2, C.YEL, 16); }
    k.box(W * 0.5, 0.0004, H * 0.15, 0, -D / 2 - 0.0002, z0 + H * 0.2, C.BLK);
    k.cyl(0.006, 0.008, 0, D / 2 + 0.004, z0 + H * 0.25, 'y', C.DARK, 16);   // 케이블 글랜드
  };

  // 커버 달린 토글 스위치: +Z 가 앞쪽. 빨간 보호 덮개를 덮은 모습
  B.toggle = (k, W, D, H, o = {}) => {
    const z0 = -H / 2;
    k.box(W, D, H * 0.3, 0, 0, z0 + H * 0.15, C.BLK);
    k.cyl(0.0032, H * 0.12, 0, 0, z0 + H * 0.36, 'z', C.STEEL, 16);
    const cv = new T.ExtrudeGeometry(rounded(W * 0.9, D * 0.95, 0.002), { depth: H * 0.58, bevelEnabled: false, curveSegments: 6 });
    k.add(cv, o.color || 0xd8261c, 0, 0, z0 + H * 0.3);
    k.cyl(0.0015, W * 0.95, 0, -D * 0.44, z0 + H * 0.34, 'x', C.STEEL, 10);
    k.box(W * 0.5, 0.0004, H * 0.2, 0, D * 0.475 + 0.0002, z0 + H * 0.65, C.WHITE);
  };
  // 누름 버튼 (지름 16 mm): +Z 가 누르는 쪽. 은색 테 + 색 단추
  B.button = (k, W, D, H, o = {}) => {
    const r = Math.min(W, D) / 2, z0 = -H / 2;
    k.cyl(r, H * 0.35, 0, 0, z0 + H * 0.175, 'z', C.ALU, 28);
    k.cyl(r * 0.72, H * 0.35, 0, 0, z0 + H * 0.35 + H * 0.175, 'z', o.color || C.BLK, 24);
    k.cyl(r * 0.6, H * 0.3, 0, 0, z0 + H * 0.85, 'z', o.color || C.BLK, 24, r * 0.55);
  };

  // 슬롯형 포토 인터럽터 모듈: 기판 + U 자 홈. +Z 가 홈이 열린 쪽
  B.photo = (k, W, D, H, o = {}) => {
    const z0 = -H / 2, L = W >= D, a = L ? W : D, b = L ? D : W, bx = (w, d, h, x, y, z, c) => k.box(L ? w : d, L ? d : w, h, L ? x : y, L ? y : x, z, c);
    bx(a, b, 0.0016, 0, 0, z0 + 0.0008, C.PCB);
    const gap = Math.min(0.005, a * 0.22), post = (a * 0.55 - gap) / 2, ph = H - 0.0016;
    bx(a * 0.55, b * 0.8, ph * 0.35, a * 0.18, 0, z0 + 0.0016 + ph * 0.175, C.BLK);
    for (const s of [-1, 1]) bx(post, b * 0.8, ph * 0.65, a * 0.18 + s * (gap / 2 + post / 2), 0, z0 + 0.0016 + ph * 0.35 + ph * 0.325, C.BLK);
    bx(0.0028, b * 0.75, 0.0085, -a / 2 + 0.002, 0, z0 + 0.0016 + 0.0043, C.BLK);
  };

  // 작은 센서 기판 (AS5600·VL53L0X·TMC2209·적외선 센서): 기판 + 칩 + 머리핀
  B.board = (k, W, D, H, o = {}) => {
    const z0 = -H / 2, th = Math.min(0.0016, H * 0.6), L = W >= D;
    k.box(W, D, th, 0, 0, z0 + th / 2, o.color || C.PCB);
    k.box(Math.min(W, D) * 0.3, Math.min(W, D) * 0.3, Math.max(0.0006, (H - th) * 0.5), 0, 0, z0 + th + Math.max(0.0006, (H - th) * 0.5) / 2, o.chip || C.BLK);
    if (o.pins) { const n = o.pins, a = L ? W : D;
      for (let i = 0; i < n; i++) { const t = -a / 2 + a * (i + 0.5) / n;
        k.cyl(0.0007, th * 1.04, L ? t : W / 2 - 0.0014, L ? -(D / 2 - 0.0014) : t, z0 + th / 2, 'z', C.GOLD, 8); } }
    if (o.heat) k.box(Math.min(W, D) * 0.6, Math.min(W, D) * 0.6, H - th, 0, 0, z0 + th + (H - th) / 2, C.ALU2);
  };

  // 롤러 레버 마이크로 스위치 (약 20 × 10 × 6): +Z 가 레버 쪽
  B.microsw = (k, W, D, H, o = {}) => {
    const z0 = -H / 2, L = W >= D;
    k.box(W, D, H * 0.6, 0, 0, z0 + H * 0.3, C.BLK);
    for (const s of [-0.28, 0.28]) k.cyl(0.0012, 0.0005, L ? s * W : 0, L ? 0 : s * D, z0 + H * 0.6 + 0.0003, 'z', C.DARK, 8);
    k.box(L ? W * 0.9 : 0.0005, L ? 0.0005 : D * 0.9, 0.003, L ? W * 0.05 : 0, L ? 0 : D * 0.05, z0 + H * 0.6 + 0.0015, C.STEEL);
    k.cyl(0.0025, Math.min(W, D) * 0.5, L ? W * 0.45 : 0, L ? 0 : D * 0.45, z0 + H * 0.85, L ? 'y' : 'x', C.WHITE, 14);
    for (let i = 0; i < 3; i++) k.box(0.0008, 0.0035, 0.0006, L ? (i - 1) * W * 0.3 : 0, 0, z0 - 0.0018, C.ALU);
  };

  // 웜기어 감속 모터 몸통 (JGY-370): 알루미늄 상자 + 출력축 쪽 볼트 구멍. +Z 가 출력축 쪽
  B.wormbox = (k, W, D, H, o = {}) => {
    const z0 = -H / 2;
    k.prism(chamfer(W, D, Math.min(W, D) * 0.08), H, z0, C.ALU2);
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) k.cyl(0.0018, 0.0006, sx * W * 0.36, sy * D * 0.36, H / 2 + 0.0003, 'z', C.DARK, 10);
    k.cyl(Math.min(W, D) * 0.2, 0.002, 0, 0, H / 2 + 0.001, 'z', C.ALU, 24);
  };

  // 알루미늄 프로파일 (2020·2040). Z 가 길이 방향, 단면은 X × Y (2040 은 긴 쪽이 Y)
  B.profile = (k, W, D, H, o = {}) => {
    const n = Math.round(Math.max(W, D) / Math.min(W, D)) >= 2 ? 2 : 1;
    const g = new T.ExtrudeGeometry(tslot(n), { depth: H, bevelEnabled: false, curveSegments: 10 });
    g.translate(0, 0, -H / 2);
    const u = Math.min(W, D) / 0.02;
    g.scale(u, u, 1);
    if (W > D * 1.5) g.rotateZ(PI / 2);
    k.add(g, o.color || C.ALU);
  };

  // MGN12 리니어 레일 (폭 12, 높이 8): Z 길이, Y 높이 방향 위. 위에 블록은 따로
  B.rail = (k, W, D, H, o = {}) => {
    const s = new T.Shape(), a = W / 2, b = D / 2, g = Math.min(0.0015, D * 0.18);
    s.moveTo(-a, -b); s.lineTo(a, -b); s.lineTo(a, b - D * 0.55); s.lineTo(a - g, b - D * 0.45); s.lineTo(a, b - D * 0.3); s.lineTo(a, b);
    s.lineTo(-a, b); s.lineTo(-a, b - D * 0.3); s.lineTo(-a + g, b - D * 0.45); s.lineTo(-a, b - D * 0.55); s.closePath();
    const geo = new T.ExtrudeGeometry(s, { depth: H, bevelEnabled: false }); geo.translate(0, 0, -H / 2);
    k.add(geo, C.STEEL);
    for (let z = -H / 2 + 0.0125; z < H / 2; z += 0.025) k.cyl(0.003, 0.0004, 0, b + 0.0002, z, 'y', C.DARK, 12);
  };

  // 유성 감속기 (NEMA23 용, 23HS30-2904S-MG10): 원기둥 자리. +Z 가 출력축 쪽. 둥근 몸통 + 출력 쪽 사각 플랜지 + 키 달린 축
  B.gearhead = (k, W, D, H, o = {}) => {
    const r = Math.min(W, D) / 2, z0 = -H / 2, s = Math.min(0.057, r * 1.9);
    k.prism(chamfer(s, s, s * 0.08), H * 0.15, z0, C.BLK);
    k.cyl(r * 0.92, H * 0.55, 0, 0, z0 + H * 0.15 + H * 0.275, 'z', C.BLK, 40);
    k.cyl(r * 0.94, 0.0015, 0, 0, z0 + H * 0.45, 'z', C.DARK, 40);
    const sp = 0.025;
    k.prism(chamfer(s, s, s * 0.08, [[sp, sp, 0.0025], [-sp, sp, 0.0025], [sp, -sp, 0.0025], [-sp, -sp, 0.0025]]), H * 0.12, z0 + H * 0.7, C.BLK);
    k.cyl(0.02, H * 0.04, 0, 0, z0 + H * 0.84, 'z', C.ALU2, 32);
    k.cyl(0.007, H * 0.14, 0, 0, z0 + H * 0.93, 'z', C.STEEL, 20);
    k.box(0.005, 0.003, H * 0.1, 0, 0.0065, z0 + H * 0.93, C.DARK);
  };
  // MGN12H 블록: 강철 몸통 + 양 끝 검은 덮개·빨간 씰. Z 가 레일 방향
  B.carriage = (k, W, D, H, o = {}) => {
    const cap = Math.min(0.0045, H * 0.1);
    k.box(W, D, H - 2 * cap - 0.002, 0, 0, 0, C.STEEL);
    for (const s of [-1, 1]) {
      k.box(W * 0.96, D * 0.92, cap, 0, -D * 0.04, s * (H / 2 - 0.001 - cap / 2), C.BLK);
      k.box(W * 0.9, D * 0.85, 0.001, 0, -D * 0.06, s * (H / 2 - 0.0005), C.RED);
    }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.cyl(0.0013, 0.0005, sx * W * 0.3, D / 2 + 0.00025, sz * H * 0.2, 'y', C.DARK, 10);
  };

  // ---------- 상자 자리에 맞추기 ----------
  const AX = { '+x': [1, 0, 0], '-x': [-1, 0, 0], '+y': [0, 1, 0], '-y': [0, -1, 0], '+z': [0, 0, 1], '-z': [0, 0, -1] };
  const IDX = { x: 0, y: 1, z: 2 };
  // size: 부품 자리 전체 크기 [x, y, z] (m), z: 기본 Z 가 갈 방향 ('+x' 등), x: 기본 X 가 갈 방향 (없으면 남은 것 중 긴 쪽)
  function make(kind, size, z = '+z', x, o = {}) {
    const fn = B[kind]; if (!fn) return null;
    const zi = IDX[z[1]];
    if (!x) {
      const rest = [0, 1, 2].filter(i => i !== zi);
      const long = size[rest[0]] >= size[rest[1]] ? rest[0] : rest[1];
      x = '+' + 'xyz'[long];
    }
    const vz = new T.Vector3(...AX[z]), vx = new T.Vector3(...AX[x]), vy = vz.clone().cross(vx);
    const yi = [Math.abs(vy.x), Math.abs(vy.y), Math.abs(vy.z)].indexOf(1);
    const W = size[IDX[x[1]]], D = size[yi], H = size[zi];
    const k = new Kit();
    fn(k, W, D, H, o);
    const geo = k.done();
    geo.applyMatrix4(new T.Matrix4().makeBasis(vx, vy, vz));
    geo.userData.detail = kind;
    return geo;
  }

  // ---------- MuJoCo 모델 (나무 퍼팅 로봇 1·2): 형상 이름 → 실제 모양 ----------
  // 모터·드라이버는 구동 방식 샘플에 따라 다름
  const MOTOR = {
    belt3: { finish: 'black', enc: 0.0185 }, direct: { finish: 'black', enc: 0.0185 }, nema34: { finish: 'black', enc: 0.026 },
    belt3d: { finish: 'silver' }, directd: { finish: 'black' }, nema34d: { finish: 'black' }, belt3o: { finish: 'silver' },
  };
  const DRIVER = { belt3: 'dm', direct: 'dm', nema34: 'dm', directd: 'dm', nema34d: 'dm', belt3d: 'tb', belt3o: 'tb', worm: 'bts' };
  // z: 기본 Z 방향을 정하는 규칙. 'to:이름|이름' (그 형상 쪽), 'out' (몸 바깥쪽, 세워진 면이면 위), 'up', 'cyl' (원기둥 축, 부호는 to 로)
  const MJ = {
    motor: d => d === 'worm' ? { k: 'wormbox', z: 'to:motor_shaft|lift_arm' } : { k: 'stepper', o: MOTOR[d] || {}, z: 'to:motor_shaft|coupling|motor_pulley' },
    e_driver: d => ({ k: 'driver', o: { style: DRIVER[d] || 'dm' }, z: 'thin', away: 'out' }),
    e_arduino: () => ({ k: 'uno', z: 'thin', away: 'out' }),
    e_buck: () => ({ k: 'buck', z: 'thin', away: 'out' }),
    e_buck12: () => ({ k: 'buck', z: 'thin', away: 'out' }),
    e_boost: () => ({ k: 'boost', z: 'thin', away: 'out' }),
    e_pd_trigger: () => ({ k: 'pd', z: 'thin', away: 'out' }),
    e_powerbank: () => ({ k: 'powerbank', z: 'thin', away: 'out' }),
    e_lidar: () => ({ k: 'tfluna', o: { lens: false }, z: 'to:e_lidar_lens_0', toward: true }),
    e_oled: () => ({ k: 'oled', o: { screen: false }, z: 'to:e_oled_screen', toward: true }),
    e_servo: () => ({ k: 'servo', z: 'to:t_servo_link', toward: true }),
    e_hook_servo: () => ({ k: 'servo', z: 'to:lift_hook', toward: true }),
    encoder: () => ({ k: 'encoder', z: 'cyl:encoder_coupling|encoder_shaft|axle' }),
    motor_pulley: () => ({ k: 'pulley', o: { n: 20 }, z: 'cyl:motor' }),
    axle_pulley: d => (/^(belt3|belt3d|belt3o)$/.test(d) ? { k: 'pulley', o: { n: 60 }, z: 'cyl:flange|motor' } : { k: 'pulley', o: { n: 20, hub: 0.25 }, z: 'cyl:flange' }),
    encoder_pulley: () => ({ k: 'pulley', o: { n: 20, hub: 0.25 }, z: 'cyl:encoder' }),
    flange: () => ({ k: 'coupling', o: { type: 'flange' }, z: 'cyl:shoulder_bar' }),
    coupling: d => ({ k: 'coupling', o: { type: /34/.test(d) ? 'jaw' : 'disk' }, z: 'cyl:motor' }),
    encoder_coupling: () => ({ k: 'coupling', o: { type: 'helical' }, z: 'cyl:encoder' }),
    bearing_front: () => ({ k: 'kp08', z: 'base' }),
    bearing_rear: () => ({ k: 'kp08', z: 'base' }),
    e_capacitor: () => ({ k: 'cap', z: 'cyl:e_driver', away: true }),
    e_estop_button: () => ({ k: 'estopBtn', z: 'cyl:e_estop_box', away: true }),
    e_estop_box: () => ({ k: 'estopBox', z: 'to:e_estop_button', toward: true }),
    e_arm_switch: () => ({ k: 'toggle', z: 'thin', away: 'panel' }),
    e_button_up: () => ({ k: 'button', o: { color: 0x2a63b5 }, z: 'cyl:e_panel_box', away: true }),
    e_button_down: () => ({ k: 'button', o: { color: 0x2a63b5 }, z: 'cyl:e_panel_box', away: true }),
    e_home_sensor: () => ({ k: 'photo', z: 'thin', away: 'out' }),
  };
  const qv = (q, v) => new T.Vector3(...v).applyQuaternion(new T.Quaternion(q[1], q[2], q[3], q[0]));
  const qinv = (q, v) => new T.Vector3(...v).applyQuaternion(new T.Quaternion(q[1], q[2], q[3], q[0]).invert());

  // geoms: 그 모델의 형상 목록 (이름으로 이웃을 찾음), drive: 샘플 키
  function mujoco(g, geoms, drive) {
    const f = MJ[g.name]; if (!f) return null;
    const spec = f(drive); if (!spec || !B[spec.k]) return null;
    if (g.type !== 5 && g.type !== 6) return null;
    const byName = mujoco._idx && mujoco._idx.list === geoms ? mujoco._idx.map : (mujoco._idx = { list: geoms, map: Object.fromEntries(geoms.map(x => [x.name, x])) }).map;
    const cylG = g.type === 5;
    const size = cylG ? [2 * g.size[0], 2 * g.size[0], 2 * g.size[1]] : g.size.map(s => 2 * s);
    const local = name => { for (const n of name.split('|')) { const o = byName[n]; if (o && o !== g) return qinv(g.quat, o.pos.map((p, i) => p - g.pos[i])); } return null; };
    const center = () => { const c = byName.column || byName.spine || byName.h_back; return c ? c.pos : [0, 0.42, 0]; };
    let z;
    const rule = spec.z;
    if (rule.startsWith('cyl')) {
      let s = 1;
      const v = rule.includes(':') ? local(rule.split(':')[1]) : null;
      if (v) s = Math.sign(v.z) || 1;
      if (spec.away) s = -s;
      z = s > 0 ? '+z' : '-z';
    } else if (rule.startsWith('to:')) {
      const v = local(rule.slice(3));
      if (!v) return null;
      const a = [Math.abs(v.x), Math.abs(v.y), Math.abs(v.z)], i = a.indexOf(Math.max(...a));
      let s = Math.sign([v.x, v.y, v.z][i]) || 1; if (spec.away === true) s = -s;
      z = (s > 0 ? '+' : '-') + 'xyz'[i];
    } else if (rule === 'base') {
      // 축(얇은 방향)에 수직인 두 방향 중 세계 위쪽에 가까운 쪽을 Z(위). 밑면이 아래
      const i0 = size.indexOf(Math.min(...size));
      let best = null;
      for (const i of [0, 1, 2]) if (i !== i0 && size[i] < Math.max(...size)) best = i;
      if (best === null) best = [0, 1, 2].find(i => i !== i0);
      const w = qv(g.quat, AX['+' + 'xyz'[best]]);
      z = (w.z >= 0 ? '+' : '-') + 'xyz'[best];
    } else {                       // 'thin': 가장 얇은 방향
      const i = size.indexOf(Math.min(...size));
      const w = qv(g.quat, AX['+' + 'xyz'[i]]);
      let s = 1;
      if (Math.abs(w.z) > 0.7) s = Math.sign(w.z);
      else {
        let ref = center();
        if (spec.away === 'panel' && byName.e_panel_box) ref = byName.e_panel_box.pos;
        const u = new T.Vector3(g.pos[0] - ref[0], g.pos[1] - ref[1], spec.away === 'panel' ? g.pos[2] - ref[2] : 0);
        s = Math.sign(w.dot(u)) || 1;
      }
      z = (s > 0 ? '+' : '-') + 'xyz'[i];
    }
    return make(spec.k, size, z, cylG ? '+x' : undefined, spec.o || {});
  }

  window.PARTS3D = { make, mujoco, kinds: Object.keys(B), C };
})();
