// Paragi HQ: 3D world. Research ball, holographic map, districts, hex pads, roads with energy pulses, feeds.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export const STATUS = {
  needs: { c: '#ff6a6a', l: 'Needs you' },
  run: { c: '#8fe3c0', l: 'Running' },
  build: { c: '#f1cd86', l: 'Testing' },
  idle: { c: '#7b8292', l: 'No report yet' },
  working: { c: '#f1cd86', l: 'Working' },
  review: { c: '#b9c8ff', l: 'To review' },
  done: { c: '#565c6a', l: 'Done' },
  sched: { c: '#cbbcff', l: 'Scheduled' },
  plan: { c: '#7b8292', l: 'Planned' },
  skill: { c: '#aab6cc', l: 'Skill' },
  link: { c: '#e9edf5', l: 'Link' },
  log: { c: '#8d93a1', l: 'Update' },
  new: { c: '#e9edf5', l: 'New idea' },
  researched: { c: '#f1cd86', l: 'Researched' },
  parked: { c: '#7b8292', l: 'Parked' },
  open: { c: '#8fe3c0', l: 'Open' },
  draft: { c: '#b9c8ff', l: 'Draft' },
  commit: { c: '#8d93a1', l: 'Commit' },
};
export const st = k => STATUS[k] || STATUS.idle;

export const BALL_Y = 34;
const BALL_R = 12;
const PROJ_GAP = 46; // centre-to-centre spacing of project pads in a district
const KID_GAP = 3.5; // spacing of sub-project hex pads
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

const HEX_DIRS = [0, 1, 2, 3, 4, 5].map(i => [Math.cos(i * Math.PI / 3), Math.sin(i * Math.PI / 3)]);
// Hex spiral: positions on a hex grid, ring by ring (ring 0 is the centre). Grows to any number of items.
export function hexSpiral(n, gap, startRing = 0) {
  const out = [];
  if (startRing === 0) { out.push([0, 0]); }
  for (let k = Math.max(1, startRing); out.length < n; k++) {
    let p = [HEX_DIRS[4][0] * k, HEX_DIRS[4][1] * k];
    for (let i = 0; i < 6 && out.length < n; i++) for (let j = 0; j < k && out.length < n; j++) {
      out.push([p[0] * gap, p[1] * gap]);
      p = [p[0] + HEX_DIRS[i][0], p[1] + HEX_DIRS[i][1]];
    }
  }
  return out.slice(0, n);
}

const KIND_ORDER = ['repo', 'pr', 'engine', 'schedule', 'thread', 'agent', 'idea', 'commit', 'update', 'skill', 'link'];

// ---------- layout: districts on a ring around the core, projects on a hex spiral, children on a hex spiral round each project
export function layout(data) {
  const D = data.districts;
  const byD = Object.fromEntries(D.map(d => [d.id, []]));
  data.projects.forEach(p => (byD[p.district] = byD[p.district] || []).push(p));
  const nodes = { districts: [], projects: [], kids: [] };
  const spans = D.map(d => {
    const ps = byD[d.id] || [];
    const lead = ps.find(p => p.id === d.lead) || ps[0];
    const ordered = lead ? [lead, ...ps.filter(p => p !== lead)] : [];
    const pos = hexSpiral(ordered.length, PROJ_GAP);
    const r = Math.max(52, ...pos.map(([x, z]) => Math.hypot(x, z) + 40));
    return { d, ordered, pos, r };
  });
  const n = D.length;
  const maxR = Math.max(...spans.map(s => s.r));
  const ring = n < 2 ? 0 : Math.max(200, (maxR * 2 + 50) / (2 * Math.sin(Math.PI / n)));
  spans.forEach((s, i) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / n;
    const c = new THREE.Vector3(Math.cos(a) * ring, 0, Math.sin(a) * ring);
    const dn = { type: 'district', id: s.d.id, ref: s.d, pos: c, r: s.r, angle: a, projects: [] };
    nodes.districts.push(dn);
    s.ordered.forEach((p, j) => {
      const pp = new THREE.Vector3(c.x + s.pos[j][0], 0, c.z + s.pos[j][1]);
      const lead = j === 0;
      const pr = lead ? 12 : 8.5;
      const pn = { type: 'project', id: p.id, ref: p, pos: pp, r: pr, lead, district: dn, kids: [] };
      dn.projects.push(pn);
      nodes.projects.push(pn);
      const kids = [...p.children].sort((a, b) => KIND_ORDER.indexOf(a.kind) - KIND_ORDER.indexOf(b.kind));
      const startRing = Math.ceil((pr + 3.2) / KID_GAP);
      hexSpiral(kids.length, KID_GAP, startRing).forEach(([x, z], k) => {
        const kn = { type: 'kid', id: kids[k].id, ref: kids[k], pos: new THREE.Vector3(pp.x + x, 0, pp.z + z), project: pn };
        pn.kids.push(kn);
        nodes.kids.push(kn);
      });
    });
  });
  nodes.extent = ring + maxR;
  return nodes;
}

// ---------- shaders
const PULSE_VS = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
const PULSE_FS = `uniform float uTime,uSpeed,uSpacing,uOpacity,uLen,uTube; uniform vec3 uColor; varying vec2 vUv;
void main(){ float u=vUv.x*uLen; float across= uTube>0.5 ? 1.0 : 1.0-abs(vUv.y*2.0-1.0);
  float base=0.22*across + smoothstep(0.80,1.0,across)*0.45;
  float s=fract((u-uTime*uSpeed)/uSpacing)*uSpacing; float head=exp(-pow((s-uSpacing*0.92)/1.2,2.0));
  float tail=smoothstep(uSpacing*0.45,uSpacing*0.92,s)*step(s,uSpacing*0.92)*0.55;
  float p=(head*1.6+tail)*across; float a=(base+p)*uOpacity; gl_FragColor=vec4(uColor*a,a); }`;

const GROUND_VS = `varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
const GROUND_FS = `uniform float uReveal,uRevealR,uExtent,uTime; uniform vec3 uTarget; varying vec3 vW;
float grid(vec2 p,float s,float w){ vec2 g=abs(fract(p/s-0.5)-0.5)/fwidth(p/s); return 1.0-min(min(g.x,g.y)/w,1.0); }
float dots(vec2 p,float s,float rad){ vec2 q=(fract(p/s)-0.5)*s; float d=length(q); return 1.0-smoothstep(rad,rad+fwidth(d)*1.5,d); }
void main(){ float r=length(vW.xz); float minor=dots(vW.xz,8.0,0.32)*1.6, major=grid(vW.xz,80.0,1.0)*0.35;
  float fade=1.0-smoothstep(uExtent*0.75,uExtent*1.6,r); float near=1.0-smoothstep(60.0,420.0,length(vW.xz-uTarget.xz));
  float ring=exp(-pow((r-uRevealR)/10.0,2.0))*(1.0-uReveal*0.85);
  float rings=smoothstep(0.985,1.0,sin(r*0.06-uTime*0.6)*0.5+0.5)*0.12*fade;
  vec3 col=vec3(0.78,0.81,0.88);
  float a=((minor*0.05+major*0.11)*(0.45+near*0.55)*fade*step(r,uRevealR+4.0)+ring*0.8+rings*uReveal)*0.9;
  gl_FragColor=vec4(col*a,a); }`;

const BEAM_VS = `varying vec2 vUv; varying vec3 vN,vV; void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.0); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`;
const BEAM_FS = `uniform float uTime,uOpacity; uniform vec3 uColor; varying vec2 vUv; varying vec3 vN,vV;
void main(){ float f=abs(dot(vN,vV)); float core=pow(f,2.5); float y=vUv.y;
  float fall=pow(1.0-y,1.6); float lines=0.75+0.25*sin(y*60.0-uTime*3.0);
  float a=core*fall*lines*uOpacity; gl_FragColor=vec4(uColor*a,a); }`;

const POINTS_VS = `uniform float uTime,uSize,uPix; attribute float aSeed; varying float vA;
void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); gl_Position=projectionMatrix*mv;
  float tw=0.6+0.4*sin(uTime*1.7+aSeed*40.0); vec3 c=(modelViewMatrix*vec4(0.0,0.0,0.0,1.0)).xyz;
  float back=smoothstep(-6.0,10.0,c.z-mv.z); vA=tw*mix(1.0,0.28,back);
  gl_PointSize=uSize*uPix*(140.0/-mv.z); }`;
const POINTS_FS = `uniform vec3 uColor; uniform float uOpacity; varying float vA;
void main(){ vec2 d=gl_PointCoord-0.5; float r=length(d); if(r>0.5) discard; float a=pow(1.0-r*2.0,1.8)*vA*uOpacity; gl_FragColor=vec4(uColor*a,a); }`;

const DISC_FS = `uniform float uOpacity; uniform vec3 uColor; varying vec2 vUv; void main(){ float r=length(vUv-0.5)*2.0; float a=(smoothstep(1.0,0.2,r)*0.35+smoothstep(0.9,1.0,r)*smoothstep(1.0,0.95,r))*uOpacity; gl_FragColor=vec4(uColor*a,a); }`;

const additive = (fs, vs, uniforms) => new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });

// flat ribbon along a polyline on the ground; uv.x = 0..1 along length
function ribbon(points, width) {
  const pos = [], uv = [], idx = [];
  let len = 0; const L = [0];
  for (let i = 1; i < points.length; i++) { len += points[i].distanceTo(points[i - 1]); L.push(len); }
  points.forEach((p, i) => {
    const a = points[Math.max(0, i - 1)], b = points[Math.min(points.length - 1, i + 1)];
    const dx = b.x - a.x, dz = b.z - a.z, m = Math.hypot(dx, dz) || 1;
    const nx = -dz / m * width / 2, nz = dx / m * width / 2;
    pos.push(p.x + nx, p.y, p.z + nz, p.x - nx, p.y, p.z - nz);
    uv.push(L[i] / len, 0, L[i] / len, 1);
    if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return { g, len };
}

function dotRing(r, y, n, mat) {
  const pts = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; pts.push(Math.cos(a) * r, y, Math.sin(a) * r); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); return new THREE.Points(g, mat);
}
function hexOutline(r, y = 0.2) {
  const pts = [];
  for (let i = 0; i <= 6; i++) { const a = i * Math.PI / 3; pts.push(new THREE.Vector3(Math.sin(a) * r, y, Math.cos(a) * r)); }
  return new THREE.BufferGeometry().setFromPoints(pts);
}

function ticks(r, n, len, y = 0) {
  const p = [];
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2, l = i % 10 === 0 ? len * 2.2 : len;
    p.push(Math.cos(a) * r, y, Math.sin(a) * r, Math.cos(a) * (r + l), y, Math.sin(a) * (r + l));
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); return g;
}

export class World {
  constructor(canvas) {
    this.canvas = canvas;
    const mobile = matchMedia('(max-width: 760px)').matches;
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: false });
    r.setPixelRatio(Math.min(devicePixelRatio || 1, mobile ? 2 : 1.75));
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 0.95;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#030304');
    this.scene.fog = new THREE.FogExp2('#030304', 0.0009);
    const pm = new THREE.PMREMGenerator(r);
    this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.5, 6000);
    this.composer = new EffectComposer(r);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), mobile ? 0.6 : 0.7, 0.5, 0.62);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    // colour grade: neutral whites and greys take the chosen Paragi tint, status colours keep their hue
    this.grade = new ShaderPass({
      uniforms: { tDiffuse: { value: null }, uTint: { value: new THREE.Color('#a9bcd6') }, uGain: { value: 0.92 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform sampler2D tDiffuse; uniform vec3 uTint; uniform float uGain; varying vec2 vUv;
        void main(){ vec4 c = texture2D(tDiffuse, vUv); float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
          float sat = max(c.r, max(c.g, c.b)) - min(c.r, min(c.g, c.b)); float m = 1.0 - smoothstep(0.06, 0.3, sat);
          vec3 g = mix(c.rgb, l * uTint * 1.08, m); g = g / (1.0 + g * 0.18); gl_FragColor = vec4(g * uGain, c.a); }`,
    });
    this.composer.addPass(this.grade);
    this.bloomBase = this.bloom.strength;
    this.time = 0;
    this.pulseMats = [];
    this.anim = [];
    this.reveal = 0; // 0 = sphere only, 1 = map fully built
    this.buildStatic();
  }

  resize(w, h) {
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.pix = this.renderer.getPixelRatio();
    if (this.ballPts) this.ballPts.material.uniforms.uPix.value = this.pix * (h / 900);
    if (this.dust) this.dust.material.uniforms.uPix.value = this.pix * (h / 900);
  }

  // things that never change with data: ground, core plinth, research ball, dust
  buildStatic() {
    const S = this.scene;
    const gm = this.groundMat = new THREE.ShaderMaterial({ vertexShader: GROUND_VS, fragmentShader: GROUND_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { uReveal: { value: 0 }, uRevealR: { value: 0 }, uExtent: { value: 600 }, uTime: { value: 0 }, uTarget: { value: new THREE.Vector3() } } });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(5000, 5000), gm);
    ground.rotation.x = -Math.PI / 2;
    S.add(ground);
    this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

    // core plinth
    const chrome = this.chrome = new THREE.MeshPhysicalMaterial({ color: '#9ea4ae', metalness: 1, roughness: 0.26, clearcoat: 0.5, clearcoatRoughness: 0.25, envMapIntensity: 0.85 });
    this.padMat = new THREE.MeshPhysicalMaterial({ color: '#4a4f58', metalness: 1, roughness: 0.32, clearcoat: 0.4, envMapIntensity: 0.7 });
    const core = this.core = new THREE.Group();
    const plinth = new THREE.Group(); plinth.add(dotRing(20, 0.3, 120, null)); plinth.add(dotRing(14, 0.3, 80, null)); plinth.add(dotRing(26, 0.3, 160, null));
    plinth.position.y = 0;
    core.add(plinth); this.plinth = plinth;
    const top = new THREE.Group(); top.position.y = 0;
    core.add(top); this.plinthTop = top;
    const tk = new THREE.LineSegments(ticks(26, 120, 1.4, 0.15), new THREE.LineBasicMaterial({ color: '#dfe3ea', transparent: true, opacity: 0.45 }));
    core.add(tk); this.coreTicks = tk;
    const tk2 = new THREE.LineSegments(ticks(34, 60, 0.8, 0.15), new THREE.LineBasicMaterial({ color: '#dfe3ea', transparent: true, opacity: 0.25 }));
    core.add(tk2); this.coreTicks2 = tk2;
    S.add(core);

    // research ball
    const ball = this.ball = new THREE.Group();
    ball.position.y = BALL_Y;
    // a ball made of light: a dense shell, a looser volume and a bright core, all points
    const NS = 7000, NV = 4000, NC = 1500, N = NS + NV + NC, P = new Float32Array(N * 3), seed = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      let r;
      if (i < NS) { const k = i, y = 1 - (k / (NS - 1)) * 2, rr = Math.sqrt(1 - y * y), t = k * Math.PI * (3 - Math.sqrt(5)); r = BALL_R * (1 + (Math.random() - 0.5) * 0.04); P.set([Math.cos(t) * rr * r, y * r, Math.sin(t) * rr * r], i * 3); }
      else { const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, rr = Math.sqrt(1 - u * u); r = i < NS + NV ? BALL_R * Math.cbrt(Math.random()) * 0.96 : BALL_R * 0.32 * Math.pow(Math.random(), 1.6); P.set([Math.cos(th) * rr * r, u * r, Math.sin(th) * rr * r], i * 3); }
      seed[i] = Math.random();
    }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(P, 3)); pg.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    this.ballPts = new THREE.Points(pg, additive(POINTS_FS, POINTS_VS, { uTime: { value: 0 }, uSize: { value: 0.85 }, uPix: { value: 1 }, uColor: { value: new THREE.Color('#f2f5fb') }, uOpacity: { value: 0.95 } }));
    ball.add(this.ballPts);
    const wire = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(BALL_R * 1.04, 2)), new THREE.LineBasicMaterial({ color: '#cfd6e2', transparent: true, opacity: 0.0 }));
    wire.visible = false; ball.add(wire); this.ballWire = wire;
    const inner = new THREE.Mesh(new THREE.IcosahedronGeometry(BALL_R * 0.42, 1), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.0, depthWrite: false }));
    ball.add(inner); this.ballCore = inner;
    const innerEdges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(BALL_R * 0.43, 1)), new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.0 }));
    innerEdges.visible = false; inner.add(innerEdges);
    this.rings = [];
    [[1.32, 0.42, 0.25, 0.65], [1.52, -0.7, 0.9, 0.4], [1.75, 1.2, -0.35, 0.28]].forEach(([s, rx, rz, o], i) => {
      const g = new THREE.Group(); g.rotation.set(rx, 0, rz);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(BALL_R * s, i === 0 ? 0.07 : 0.045, 6, 220), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: o }));
      ring.rotation.x = Math.PI / 2; g.add(ring);
      const t = new THREE.LineSegments(ticks(BALL_R * s + 0.5, i === 0 ? 180 : 90, i === 0 ? 0.6 : 0.4), new THREE.LineBasicMaterial({ color: '#e6eaf2', transparent: true, opacity: o * 0.7 }));
      g.add(t);
      // a bright node travelling round the ring
      const node = new THREE.Mesh(new THREE.SphereGeometry(i === 0 ? 0.42 : 0.3, 12, 12), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
      g.add(node);
      ball.add(g); this.rings.push({ g, node, r: BALL_R * s, speed: [0.35, -0.22, 0.15][i], phase: i * 2 });
    });
    // scan band
    this.scan = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 6, 160), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9 }));
    this.scan.rotation.x = Math.PI / 2; ball.add(this.scan);
    this.scanDisc = new THREE.Mesh(new THREE.CircleGeometry(1, 96), additive(DISC_FS, PULSE_VS, { uOpacity: { value: 0.35 }, uColor: { value: new THREE.Color('#dfe6f2') } }));
    this.scanDisc.rotation.x = -Math.PI / 2; ball.add(this.scanDisc);
    S.add(ball);
    // light beam from plinth to ball and up into the sky
    this.beamMat = additive(BEAM_FS, BEAM_VS, { uTime: { value: 0 }, uOpacity: { value: 0.5 }, uColor: { value: new THREE.Color('#e9eef8') } });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 5.5, BALL_Y - BALL_R + 2, 32, 1, true), this.beamMat);
    beam.position.y = (BALL_Y - BALL_R + 2) / 2; beam.rotation.y = Math.PI; S.add(beam);
    const beamUpMat = additive(BEAM_FS, BEAM_VS, { uTime: { value: 0 }, uOpacity: { value: 0.28 }, uColor: { value: new THREE.Color('#e9eef8') } });
    const up = new THREE.Mesh(new THREE.CylinderGeometry(9, 1.2, 260, 32, 1, true), beamUpMat);
    up.position.y = BALL_Y + BALL_R + 130; S.add(up); this.beamUp = beamUpMat;
    // ambient dust
    const DN = 9000, DP = new Float32Array(DN * 3), DS = new Float32Array(DN);
    for (let i = 0; i < DN; i++) { const a = Math.random() * Math.PI * 2, rr = 30 + Math.pow(Math.random(), 0.55) * 1500; DP.set([Math.cos(a) * rr, Math.pow(Math.random(), 1.4) * 420 - 20, Math.sin(a) * rr], i * 3); DS[i] = Math.random(); }
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(DP, 3)); dg.setAttribute('aSeed', new THREE.BufferAttribute(DS, 1));
    this.dust = new THREE.Points(dg, additive(POINTS_FS, POINTS_VS, { uTime: { value: 0 }, uSize: { value: 1.6 }, uPix: { value: 1 }, uColor: { value: new THREE.Color('#b9c4d8') }, uOpacity: { value: 0.6 } }));
    S.add(this.dust);
    // satellites: one per district, orbiting the ball in sphere mode
    this.sats = new THREE.Group(); ball.add(this.sats);
    S.add(new THREE.AmbientLight('#ffffff', 0.25));
    const key = new THREE.DirectionalLight('#ffffff', 1.4); key.position.set(200, 400, 150); S.add(key);
  }

  // everything built from the data; safe to call again when data changes
  build(data, nodes) {
    if (this.map) { this.scene.remove(this.map); this.map.traverse(o => { o.geometry?.dispose?.(); if (o.material && o.material !== this.chrome && o.material !== this.padMat) o.material.dispose?.(); }); }
    this.pulseMats = []; this.anim = [];
    const M = this.map = new THREE.Group();
    this.scene.add(M);
    this.nodes = nodes;
    this.groundMat.uniforms.uExtent.value = nodes.extent;

    const lineMat = (c, o) => new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: o });
    const pulse = (len, color, speed, spacing, opacity, tube = 0) => {
      const m = additive(PULSE_FS, PULSE_VS, { uTime: { value: 0 }, uSpeed: { value: speed }, uSpacing: { value: spacing }, uOpacity: { value: opacity }, uLen: { value: len }, uTube: { value: tube }, uColor: { value: new THREE.Color(color) } });
      this.pulseMats.push(m); return m;
    };

    nodes.districts.forEach(dn => {
      const g = new THREE.Group(); g.position.copy(dn.pos); M.add(g); dn.obj = g;
      // a district is an orbit drawn in light: a dark floor, a dotted ring and a faint inner ring
      const fill = new THREE.Mesh(new THREE.CircleGeometry(dn.r, 64), new THREE.MeshBasicMaterial({ color: '#050609', transparent: true, opacity: 0.6, depthWrite: false }));
      fill.rotation.x = -Math.PI / 2; fill.position.y = 0.04; g.add(fill);
      g.add(dotRing(dn.r, 0.25, Math.round(dn.r * 2.2), this.ringMat));
      g.add(dotRing(dn.r * 0.62, 0.2, Math.round(dn.r * 1.0), this.ringMatFaint));
      const edge = new THREE.Mesh(new THREE.RingGeometry(dn.r + 2.2, dn.r + 2.5, 96, 1), new THREE.MeshBasicMaterial({ color: '#cfd8e8', transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }));
      edge.rotation.x = -Math.PI / 2; edge.position.y = 0.06; g.add(edge);
      // four compass ticks on the outer ring
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; const t = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 4), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.6, side: THREE.DoubleSide })); t.rotation.x = -Math.PI / 2; t.rotation.z = a; t.position.set(Math.sin(a) * (dn.r + 2.4), 0.08, Math.cos(a) * (dn.r + 2.4)); g.add(t); }
      // trunk road: district lead to the core
      const dir = dn.pos.clone().setY(0).normalize();
      const a = dn.pos.clone().addScaledVector(dir, -14); const b = dir.clone().multiplyScalar(36);
      a.y = b.y = 0.25;
      const rb = ribbon([a, b], 4.2);
      const rm = pulse(rb.len, '#f4f6fb', 30, 60, 1.0);
      const road = new THREE.Mesh(rb.g, rm);
      M.add(road); dn.road = road; this.closeFade(rm, 1.0, 0.25);
    });

    this.ringMat = new THREE.PointsMaterial({ color: '#e3e9f4', size: 0.7, sizeAttenuation: true, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false });
    this.ringMatFaint = new THREE.PointsMaterial({ color: '#c3cce0', size: 0.5, sizeAttenuation: true, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false });
    this.holoMat = this.holoMat || new THREE.PointsMaterial({ color: '#e6ebf5', size: 0.55, sizeAttenuation: true, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
    nodes.projects.forEach(pn => {
      const p = pn.ref, sc = new THREE.Color(st(p.status).c);
      const g = new THREE.Group(); g.position.copy(pn.pos); M.add(g); pn.obj = g;
      // each project is a candlestick drawn in light: height grows with how much is going on inside
      const h = (pn.lead ? 15 : 10) + Math.min(pn.kids.length, 30) * 0.35, w = pn.r * (pn.lead ? 0.4 : 0.46);
      const lo = h * 0.22, hi = h * 0.82, bh = hi - lo;
      const tint = sc.clone().lerp(new THREE.Color('#ffffff'), p.status === 'idle' ? 0.55 : 0.3);
      const boxG = new THREE.BoxGeometry(w, bh, w);
      const body = new THREE.Mesh(boxG, new THREE.MeshBasicMaterial({ color: tint, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      body.position.y = lo + bh / 2; g.add(body);
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(boxG), lineMat(tint, 0.9)); edges.position.y = body.position.y; g.add(edges);
      // inner bars, like a chart's volume lines
      for (let k = 1; k < 4; k++) { const bar = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-w / 2, lo + bh * k / 4, w / 2 + 0.01), new THREE.Vector3(w / 2, lo + bh * k / 4, w / 2 + 0.01)]), lineMat(tint, 0.22)); g.add(bar); }
      const wick = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.3, 0), new THREE.Vector3(0, lo, 0), new THREE.Vector3(0, hi, 0), new THREE.Vector3(0, h, 0)]), lineMat('#e9eef7', 0.75)); g.add(wick);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(pn.lead ? 0.7 : 0.5, 16, 12), new THREE.MeshBasicMaterial({ color: tint, toneMapped: false })); tip.position.y = h; g.add(tip);
      g.add(dotRing(pn.r, 0.18, Math.round(pn.r * 3), this.ringMat));
      const halo = new THREE.Mesh(new THREE.RingGeometry(pn.r + 1.4, pn.r + 1.75, 64, 1), new THREE.MeshBasicMaterial({ color: sc, transparent: true, opacity: p.status === 'idle' ? 0.22 : 0.42, side: THREE.DoubleSide, depthWrite: false }));
      halo.rotation.x = -Math.PI / 2; halo.position.y = 0.2; g.add(halo);
      pn.halo = halo; pn.body = body; pn.h = h; pn.edges = edges;
      if (p.status === 'needs') {
        const ping = new THREE.Mesh(new THREE.RingGeometry(0.94, 1, 64, 1), new THREE.MeshBasicMaterial({ color: sc, transparent: true, opacity: 0.8, side: THREE.DoubleSide, depthWrite: false }));
        ping.rotation.x = -Math.PI / 2; ping.position.y = 0.3; g.add(ping);
        this.anim.push((t, d) => { const k = (t * 0.45 + pn.pos.x * 0.01) % 1; ping.scale.setScalar(pn.r + 2 + k * 14); ping.material.opacity = 0.75 * (1 - k) * Math.min(1, Math.max(0, (d - 130) / 200)); ping.visible = d > 130; });
      }
      if (pn.lead) {
        const bm = additive(BEAM_FS, BEAM_VS, { uTime: { value: 0 }, uOpacity: { value: 0.22 }, uColor: { value: new THREE.Color('#e9eef8') } });
        const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 2.2, 90, 24, 1, true), bm);
        beam.position.y = h + 45; g.add(beam); this.anim.push((t, d) => { bm.uniforms.uTime.value = t; bm.uniforms.uOpacity.value = 0.22 * Math.min(1, Math.max(0, (d - 160) / 300)); beam.visible = d > 160; });
      }
      // branch road: project to its district lead
      if (!pn.lead) {
        const L = pn.district.projects[0];
        const a = pn.pos.clone(), b = L.pos.clone();
        const dir = b.clone().sub(a).normalize();
        a.addScaledVector(dir, pn.r + 2.5); b.addScaledVector(dir, -(L.r + 2.5)); a.y = b.y = 0.22;
        const rb = ribbon([a, b], 1.5);
        const bm2 = pulse(rb.len, '#e8ecf4', 16, 30, 0.8);
        M.add(new THREE.Mesh(rb.g, bm2)); this.closeFade(bm2, 0.8, 0.3);
        // thread to the core: every project is wired straight back to the centre
        const dir2 = pn.pos.clone().setY(0).normalize();
        const s0 = dir2.clone().multiplyScalar(30), s1 = pn.pos.clone().addScaledVector(dir2, -(pn.r + 2)); s0.y = s1.y = 0.18;
        const sr = ribbon([s0, s1], 0.45);
        const sm = pulse(sr.len, '#dfe5f0', 26, 70, 0.32);
        M.add(new THREE.Mesh(sr.g, sm)); this.closeFade(sm, 0.32, 0.15);
      }
    });

    // feeds between projects: raised arcs
    const byId = Object.fromEntries(nodes.projects.map(p => [p.id, p]));
    (data.feeds || []).forEach(f => {
      const A = byId[f.from], B = byId[f.to]; if (!A || !B) return;
      const a = A.pos.clone().setY(A.h), b = B.pos.clone().setY(B.h);
      const mid = a.clone().add(b).multiplyScalar(0.5); mid.y += 10 + a.distanceTo(b) * 0.22;
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      const len = curve.getLength();
      const fm = pulse(len, '#cfd8ea', 20, 24, 0.6, 1);
      M.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.22, 6), fm));
      // flows stay readable up close but stop glaring across the view
      this.anim.push((t, d) => { fm.uniforms.uOpacity.value = (fm.userData.base ?? 0.6) * (0.22 + 0.78 * Math.min(1, Math.max(0, (d - 120) / 320))) * Math.min(1, this.reveal * 1.5); });
    });

    // (core arcs and skill threads removed: the spokes on the ground already show what links to what)
    // sub-projects: glowing orbs floating on fine stems, brighter when they need you
    const K = nodes.kids.length;
    if (K) {
      const orbG = new THREE.SphereGeometry(0.62, 18, 14);
      const orbM = new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false });
      const orbs = new THREE.InstancedMesh(orbG, orbM, K);
      const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3(), c = new THREE.Color();
      const stems = [], rail = [];
      nodes.kids.forEach((kn, i) => {
        const k = kn.ref, hh = { needs: 3.4, working: 3, review: 2.8, run: 2.6, sched: 2.4, open: 2.6, done: 1.4, log: 1.4, commit: 1.4 }[k.status] || 2;
        kn.h = hh; kn.i = i;
        const sz = k.status === 'done' || k.status === 'log' || k.status === 'commit' ? 0.7 : k.status === 'needs' ? 1.25 : 1;
        m.compose(v.copy(kn.pos).setY(hh), q, s.set(sz, sz, sz)); orbs.setMatrixAt(i, m);
        c.set(st(k.status).c); if (sz < 1) c.multiplyScalar(0.5); else if (k.status === 'needs') c.multiplyScalar(1.5);
        orbs.setColorAt(i, c);
        stems.push(kn.pos.x, 0.05, kn.pos.z, kn.pos.x, hh - 0.6, kn.pos.z);
      });
      nodes.projects.forEach(pn => pn.kids.forEach(kn => rail.push(pn.pos.x, 0.12, pn.pos.z, kn.pos.x, 0.12, kn.pos.z)));
      orbs.instanceMatrix.needsUpdate = true; orbs.instanceColor.needsUpdate = true;
      const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(stems, 3));
      const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.Float32BufferAttribute(rail, 3));
      const KG = this.kidG = new THREE.Group(); KG.add(orbs, new THREE.LineSegments(sg, lineMat('#c9d2e2', 0.28))); M.add(KG); this.kidOrbs = orbs;
      M.add(new THREE.LineSegments(rg, lineMat('#9aa3b5', 0.07)));
      // small dotted footprints under each orb
      const foot = []; nodes.kids.forEach(kn => { for (let j = 0; j < 10; j++) { const a = j / 10 * Math.PI * 2; foot.push(kn.pos.x + Math.cos(a) * 1.1, 0.08, kn.pos.z + Math.sin(a) * 1.1); } });
      const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(foot, 3));
      KG.add(new THREE.Points(fg, this.ringMatFaint));
    }

    // satellites on the ball: one chrome chip per district
    while (this.sats.children.length) this.sats.remove(this.sats.children[0]);
    nodes.districts.forEach((dn, i) => {
      const chip = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.35, 6), this.chrome);
      const a = i / nodes.districts.length * Math.PI * 2;
      chip.position.set(Math.cos(a) * BALL_R * 1.32, 0, Math.sin(a) * BALL_R * 1.32);
      chip.rotation.x = Math.PI / 2;
      this.sats.add(chip); dn.sat = chip;
    });
    this.sats.rotation.set(0.42, 0, 0.25);
    this.setReveal(this.reveal);
  }

  // roads dim when the camera is close, so a close-up isn't sliced by glowing streaks
  closeFade(m, base, floor) {
    this.anim.push((t, d) => { m.uniforms.uOpacity.value = (m.userData.base ?? base) * (floor + (1 - floor) * Math.min(1, Math.max(0, (d - 60) / 220))) * Math.min(1, this.reveal * 1.5); });
  }

  setReveal(k) {
    this.reveal = k;
    if (!this.map) return;
    const e = k < 1 ? 1 - Math.pow(1 - k, 3) : 1, ext = this.nodes?.extent || 600;
    this.map.visible = k > 0.001;
    // build outwards from the core: each pad rises when the reveal wave reaches it
    const rise = (obj, pos) => { if (!obj) return; const w = Math.min(1, Math.max(0, (e * 1.35 - pos.length() / ext * 0.35 - 0.0) / 0.65)); const s = w * w * (3 - 2 * w); obj.scale.y = Math.max(0.001, s); };
    this.nodes?.districts.forEach(d => rise(d.obj, d.pos));
    this.nodes?.projects.forEach(p => rise(p.obj, p.pos));
    if (this.kidG) this.kidG.scale.y = Math.max(0.001, Math.min(1, Math.max(0, (e - 0.55) / 0.45)));
    this.pulseMats.forEach(m => { if (m.userData.base == null) m.userData.base = m.uniforms.uOpacity.value; m.uniforms.uOpacity.value = m.userData.base * Math.min(1, Math.max(0, (e - 0.25) / 0.6)); });
    this.groundMat.uniforms.uReveal.value = e;
    this.groundMat.uniforms.uRevealR.value = e * (this.nodes?.extent || 600) * 1.6;
  }

  tick(dt, sphereMode, camD = 500) {
    const t = (this.time += REDUCED ? 0 : dt);
    this.pulseMats.forEach(m => (m.uniforms.uTime.value = t));
    this.anim.forEach(f => f(t, camD));
    if (this.holoMat) { this.holoMat.opacity = 0.55 * Math.min(1, Math.max(0, (camD - 80) / 120)); }
    this.groundMat.uniforms.uTime.value = t;
    this.ballPts.material.uniforms.uTime.value = t;
    this.dust.material.uniforms.uTime.value = t;
    this.beamMat.uniforms.uTime.value = t; this.beamUp.uniforms.uTime.value = t;
    const spin = REDUCED ? 0 : 1;
    this.ball.rotation.y += dt * 0.18 * spin;
    this.ballWire.rotation.y -= dt * 0.1 * spin;
    this.ballCore.rotation.x += dt * 0.12 * spin; this.ballCore.rotation.y += dt * 0.2 * spin;
    this.rings.forEach(r => { const a = t * r.speed + r.phase; r.node.position.set(Math.cos(a) * r.r, 0, Math.sin(a) * r.r); r.g.rotation.y += dt * r.speed * 0.3 * spin; });
    this.sats.rotation.y += dt * 0.12 * spin;
    this.coreTicks.rotation.y += dt * 0.05 * spin; this.coreTicks2.rotation.y -= dt * 0.03 * spin;
    const sy = Math.sin(t * 0.9) * BALL_R * 0.92, sr = Math.sqrt(Math.max(0.01, BALL_R * BALL_R - sy * sy)) * 1.02;
    this.scan.position.y = sy; this.scan.scale.set(sr, sr, 1); this.scanDisc.position.y = sy; this.scanDisc.scale.set(sr, sr, 1);
    this.sats.visible = sphereMode || this.reveal < 0.5;
    this.plinth.visible = this.plinthTop.visible = this.reveal > 0.15; // the ball floats free until the map is built
    const cd = this.camera.position.distanceTo(this.ball.position);
    this.ballCore.visible = cd > 20; // fly through the ball cleanly
    this.ballPts.material.uniforms.uOpacity.value = Math.min(1, Math.max(0.15, (cd - 8) / 20));
  }

  render() { this.composer.render(); }
  setTune({ tint, glow, gain }) {
    if (tint) this.grade.uniforms.uTint.value.set(tint);
    if (gain != null) this.grade.uniforms.uGain.value = gain;
    if (glow != null) this.bloom.strength = this.bloomBase * glow;
  }

  // world point under a screen point, on the ground plane
  groundAt(ndcX, ndcY) {
    const ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
    const p = new THREE.Vector3(); return ray.ray.intersectPlane(this.groundPlane, p) ? p : null;
  }
}
export { THREE };
