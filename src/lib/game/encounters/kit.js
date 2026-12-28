import * as THREE from 'three';

// The encounter kit deliberately keeps all construction in plain typed-array
// friendly lists.  Encounter artists can assemble a character with a few
// calls, while pooled copies share the resulting geometry and one material.
const TAU = Math.PI * 2;
const EPSILON = 1e-7;
const ATLAS_CELL = 64;
const ATLAS_COLUMNS = 5;
const ATLAS_ROWS = 2;
const ATLAS_WIDTH = ATLAS_CELL * ATLAS_COLUMNS;
const ATLAS_HEIGHT = ATLAS_CELL * ATLAS_ROWS;
const DECAL_TILES = Object.freeze({
  stamp: [0, 0], wing: [1, 0], letter: [2, 0], dial: [3, 0], seal: [4, 0],
  wood: [0, 1], paper: [1, 1], star: [2, 1], halo: [3, 1]
});

function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }

function color(value) {
  // Color accepts numeric sRGB hex values and already converts them to Three's
  // linear working space when ColorManagement is enabled.
  return new THREE.Color(value == null ? 0xffffff : value);
}

function point(value) {
  if (value?.isVector3) return [value.x, value.y, value.z];
  return [Number(value?.[0] ?? 0), Number(value?.[1] ?? 0), Number(value?.[2] ?? 0)];
}

function rotateZ(p, angle) {
  if (!angle) return p;
  const c = Math.cos(angle), s = Math.sin(angle);
  return [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]];
}

function signedArea(points) {
  let area = 0;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    area += points[j][0] * points[i][1] - points[i][0] * points[j][1];
  }
  return area * 0.5;
}

function cross2(a, b, c) {
  return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
}

function inTriangle(p, a, b, c) {
  const ab = cross2(a, b, p), bc = cross2(b, c, p), ca = cross2(c, a, p);
  const positive = ab >= -EPSILON && bc >= -EPSILON && ca >= -EPSILON;
  const negative = ab <= EPSILON && bc <= EPSILON && ca <= EPSILON;
  return positive || negative;
}

// Ear clipping is small, deterministic, and handles the concave plates used
// by the encounter silhouettes without pulling an addon into the runtime.
function triangulate(points) {
  if (points.length < 3) return [];
  const ccw = signedArea(points) >= 0;
  const remaining = Array.from({ length: points.length }, (_, i) => ccw ? i : points.length - 1 - i);
  const triangles = [];
  let guard = points.length * points.length;
  while (remaining.length > 3 && guard-- > 0) {
    let clipped = false;
    for (let i = 0; i < remaining.length; i++) {
      const ia = remaining[(i + remaining.length - 1) % remaining.length];
      const ib = remaining[i];
      const ic = remaining[(i + 1) % remaining.length];
      const a = points[ia], b = points[ib], c = points[ic];
      if (cross2(a, b, c) <= EPSILON) continue;
      let contains = false;
      for (const id of remaining) {
        if (id === ia || id === ib || id === ic) continue;
        if (inTriangle(points[id], a, b, c)) { contains = true; break; }
      }
      if (contains) continue;
      triangles.push([ia, ib, ic]);
      remaining.splice(i, 1);
      clipped = true;
      break;
    }
    if (!clipped) break;
  }
  if (remaining.length === 3) triangles.push([remaining[0], remaining[1], remaining[2]]);
  // A self-intersecting or numerically pathological polygon should not make a
  // character disappear.  A fan is a conservative fallback for that rare case.
  if (!triangles.length && points.length >= 3) {
    for (let i = 1; i < points.length - 1; i++) triangles.push([0, i, i + 1]);
  }
  return triangles;
}

function makeAtlas() {
  const tileNames = ['stamp', 'wing', 'letter', 'dial', 'seal', 'wood', 'paper', 'star', 'halo'];
  if (typeof document !== 'undefined' && document.createElement) {
    const canvas = document.createElement('canvas');
    canvas.width = ATLAS_WIDTH; canvas.height = ATLAS_HEIGHT;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (const name of tileNames) {
        const [tx, ty] = DECAL_TILES[name];
        const x = tx * ATLAS_CELL, y = ty * ATLAS_CELL, c = ATLAS_CELL;
        ctx.save(); ctx.translate(x, y);
        if (name === 'halo') {
          const gradient = ctx.createRadialGradient(c / 2, c / 2, 1, c / 2, c / 2, c * .49);
          gradient.addColorStop(0, 'rgba(255,245,175,1)');
          gradient.addColorStop(.32, 'rgba(255,171,57,.86)');
          gradient.addColorStop(.7, 'rgba(255,104,35,.25)');
          gradient.addColorStop(1, 'rgba(255,67,34,0)');
          ctx.fillStyle = gradient; ctx.fillRect(0, 0, c, c);
          ctx.restore(); continue;
        }
        ctx.strokeStyle = 'rgba(33,24,50,.9)'; ctx.fillStyle = 'rgba(255,239,190,.92)';
        ctx.lineWidth = 3;
        if (name === 'stamp') {
          ctx.fillRect(8, 8, 48, 48); ctx.strokeRect(8, 8, 48, 48);
          ctx.strokeStyle = '#ef816c'; ctx.lineWidth = 2; ctx.strokeRect(14, 14, 36, 36);
          ctx.beginPath(); ctx.arc(32, 32, 10, 0, TAU); ctx.stroke();
        } else if (name === 'wing') {
          ctx.fillStyle = 'rgba(240,116,150,.9)'; ctx.beginPath();
          ctx.moveTo(32, 54); ctx.bezierCurveTo(4, 42, 6, 12, 30, 22);
          ctx.bezierCurveTo(38, 10, 54, 20, 32, 54); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(14, 30); ctx.lineTo(42, 39); ctx.moveTo(12, 39); ctx.lineTo(40, 47); ctx.stroke();
        } else if (name === 'letter') {
          ctx.fillRect(7, 14, 50, 36); ctx.strokeRect(7, 14, 50, 36);
          ctx.beginPath(); ctx.moveTo(8, 16); ctx.lineTo(32, 35); ctx.lineTo(56, 16); ctx.stroke();
        } else if (name === 'dial') {
          ctx.fillStyle = '#f4b565'; ctx.beginPath(); ctx.arc(32, 32, 23, 0, TAU); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(32, 32); ctx.lineTo(45, 20); ctx.stroke(); ctx.fillStyle = '#302143';
          ctx.beginPath(); ctx.arc(32, 32, 4, 0, TAU); ctx.fill();
        } else if (name === 'seal') {
          ctx.fillStyle = '#d54f58'; ctx.beginPath(); ctx.arc(32, 32, 21, 0, TAU); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#ffe7a4'; ctx.font = 'bold 22px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('N', 32, 33);
        } else if (name === 'wood') {
          ctx.fillStyle = '#a86042'; ctx.fillRect(4, 4, 56, 56); ctx.strokeRect(4, 4, 56, 56);
          ctx.strokeStyle = 'rgba(255,210,132,.7)'; ctx.lineWidth = 2;
          for (let i = 10; i < 58; i += 12) { ctx.beginPath(); ctx.moveTo(i, 6); ctx.quadraticCurveTo(i - 6, 32, i + 2, 58); ctx.stroke(); }
        } else if (name === 'paper') {
          ctx.fillStyle = '#fff2cf'; ctx.fillRect(7, 7, 50, 50); ctx.strokeRect(7, 7, 50, 50);
          ctx.strokeStyle = '#da796b'; ctx.lineWidth = 2;
          for (let i = 16; i < 48; i += 10) { ctx.beginPath(); ctx.moveTo(14, i); ctx.lineTo(50, i); ctx.stroke(); }
        } else if (name === 'star') {
          ctx.fillStyle = '#ffe58e'; ctx.beginPath();
          for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 12 : 25; ctx.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r); }
          ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        ctx.restore();
      }
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.needsUpdate = true;
      texture.userData.canvas = canvas;
      return texture;
    }
  }
  // Node/test fallback: keep the exact atlas dimensions and provide the same
  // cell semantics without touching the DOM or a canvas implementation.
  const data = new Uint8Array(ATLAS_WIDTH * ATLAS_HEIGHT * 4);
  const set = (x, y, r, g, b, a = 255) => {
    const i = (y * ATLAS_WIDTH + x) * 4; data[i] = r; data[i + 1] = g; data[i + 2] = b; data[i + 3] = a;
  };
  for (let y = 0; y < ATLAS_HEIGHT; y++) for (let x = 0; x < ATLAS_WIDTH; x++) {
    const tx = Math.floor(x / ATLAS_CELL), ty = Math.floor(y / ATLAS_CELL), lx = x % ATLAS_CELL, ly = y % ATLAS_CELL;
    const center = Math.hypot(lx - 31.5, ly - 31.5) / 31.5;
    if (tx === 3 && ty === 1) {
      const a = Math.round(clamp(1 - center, 0, 1) ** 1.8 * 255);
      set(x, y, 255, Math.round(184 - 70 * center), 58, a);
    } else {
      const ink = (lx < 4 || ly < 4 || lx > 59 || ly > 59) ? 38 : 245;
      set(x, y, ink, ink === 38 ? 29 : 222, ink === 38 ? 55 : 167, 255);
    }
  }
  const texture = new THREE.DataTexture(data, ATLAS_WIDTH, ATLAS_HEIGHT, THREE.RGBAFormat);
  texture.colorSpace = THREE.SRGBColorSpace; texture.needsUpdate = true;
  return texture;
}

function createMaterial(atlas) {
  const uniforms = {
    atlas: { value: atlas }, light: { value: 1 }, night: { value: 0 }, time: { value: 0 }
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexColors: true,
    // Encounter bodies stay in the opaque pass. Decal pixels are cut out in
    // the fragment shader, while pickup halos can use their own additive quad.
    transparent: false,
    depthWrite: true,
    side: THREE.DoubleSide,
    toneMapped: true,
    vertexShader: `
      attribute float glow, decal;
      varying vec3 vColor, vNormal, vView;
      varying vec2 vUv;
      varying float vGlow, vDecal;
      void main() {
        vColor = color; vUv = uv; vGlow = glow; vDecal = decal;
        vNormal = normalize(normalMatrix * normal);
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        vView = -view.xyz;
        gl_Position = projectionMatrix * view;
      }
    `,
    fragmentShader: `
      uniform sampler2D atlas;
      uniform float light, night, time;
      varying vec3 vColor, vNormal, vView;
      varying vec2 vUv;
      varying float vGlow, vDecal;
      void main() {
        vec3 N = normalize(vNormal), V = normalize(vView);
        if (dot(N, V) < 0.0) N = -N;
        float key = max(dot(N, normalize(vec3(-.46, .82, .25))), 0.0);
        float rim = pow(1.0 - max(dot(N, V), 0.0), 2.4);
        vec3 warm = vec3(1.0, .48, .18), cool = vec3(.30, .72, 1.0);
        vec3 cel = mix(vec3(.16, .13, .23), vec3(1.0, .88, .70), smoothstep(.08, .84, key));
        cel *= mix(vec3(1.0), vec3(.57, .67, .92), night);
        vec3 base = vColor * cel;
        vec4 paint = texture2D(atlas, vUv);
        if (vDecal > .5) base = mix(base, paint.rgb, paint.a * .88);
        vec3 halfDir = normalize(V + normalize(vec3(-.46, .82, .25)));
        float brassSpec = pow(max(dot(N, halfDir), 0.0), 32.0);
        base += brassSpec * warm * (.08 + .12 * (1.0 - night));
        float ink = 1.0 - smoothstep(.025, .18, max(dot(N, V), 0.0));
        base *= 1.0 - ink * (.14 * (1.0 - night));
        base += rim * mix(warm, cool, night) * (.18 + .26 * rim);
        // Emission follows the painted accent instead of washing every weak
        // point amber. A zero light uniform is a true dark setting for inactive copies.
        vec3 glowHue = vColor / max(max(vColor.r, max(vColor.g, vColor.b)), .001);
        float emission = max(vGlow, 0.0) * max(light, 0.0) * (.68 + .32 * night);
        base += emission * mix(glowHue, cool, night * .12) * (.82 + .42 * vGlow);
        if (vDecal > .5 && paint.a < .28) discard;
        gl_FragColor = vec4(base, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
  material.customProgramCacheKey = () => 'neon-wing-encounter-kit-v1';
  material.onBeforeRender = (_renderer, _scene, camera, geometry, object) => {
    uniforms.light.value = Number.isFinite(object?.userData?.light) ? object.userData.light : 1;
    uniforms.night.value = clamp(Number(object?.userData?.night ?? 0), 0, 1);
    uniforms.time.value = Number(object?.userData?.time ?? 0);
  };
  return material;
}

function createBuilder(material) {
  const positions = [], normals = [], uvs = [], colors = [], glows = [], decals = [];
  let built = null;
  const retired = [];

  const append = (p, n, c, uv = [0, 0], glow = 0, decal = 0) => {
    positions.push(p[0], p[1], p[2]); normals.push(n[0], n[1], n[2]);
    colors.push(c.r, c.g, c.b); uvs.push(uv[0], uv[1]); glows.push(glow); decals.push(decal);
  };
  const triangle = (a, b, c, normal, tint, glow = 0, uv = [[0, 0], [0, 0], [0, 0]], decal = 0) => {
    // Polar rows of an ellipsoid share a point. Avoid emitting those zero-area
    // triangles so the pooled budget reflects visible work and bounds stay
    // friendly to mobile rasterizers.
    const abx = b[0] - a[0], aby = b[1] - a[1], abz = b[2] - a[2];
    const acx = c[0] - a[0], acy = c[1] - a[1], acz = c[2] - a[2];
    const nx = aby * acz - abz * acy, ny = abz * acx - abx * acz, nz = abx * acy - aby * acx;
    if (nx * nx + ny * ny + nz * nz < 1e-14) return;
    const normalsForTriangle = Array.isArray(normal[0]) ? normal : [normal, normal, normal];
    append(a, normalsForTriangle[0], tint, uv[0], glow, decal);
    append(b, normalsForTriangle[1], tint, uv[1], glow, decal);
    append(c, normalsForTriangle[2], tint, uv[2], glow, decal);
  };
  const quad = (a, b, c, d, normal, tint, glow = 0, uv = [[0, 0], [1, 0], [1, 1], [0, 1]], decal = 0) => {
    const normalsForQuad = Array.isArray(normal[0]) ? normal : [normal, normal, normal, normal];
    triangle(a, b, c, [normalsForQuad[0], normalsForQuad[1], normalsForQuad[2]], tint, glow, [uv[0], uv[1], uv[2]], decal);
    triangle(a, c, d, [normalsForQuad[0], normalsForQuad[2], normalsForQuad[3]], tint, glow, [uv[0], uv[2], uv[3]], decal);
  };
  // Keep an already-issued mesh valid if an artist adds another construction
  // pass after calling mesh(). The next mesh() gets the rebuilt merged buffer;
  // retired buffers are released with the kit so pooled copies never dangle.
  const invalidates = () => { if (built) { retired.push(built); built = null; } };

  const b = {
    ball(x, y, z, rx, ry, rz, tintValue, sides = 8, rows = 5, rzAngle = 0, glow = 0) {
      invalidates();
      sides = Math.max(3, Math.floor(sides)); rows = Math.max(2, Math.floor(rows));
      const tint = color(tintValue), vertices = [];
      for (let row = 0; row <= rows; row++) {
        const phi = Math.PI * row / rows, sy = Math.cos(phi), radial = Math.sin(phi);
        for (let side = 0; side <= sides; side++) {
          const angle = TAU * side / sides + rzAngle;
          const local = [rx * radial * Math.cos(angle), ry * sy, rz * radial * Math.sin(angle)];
          vertices.push({ p: [x + local[0], y + local[1], z + local[2]], n: [local[0] / (rx * rx || 1), local[1] / (ry * ry || 1), local[2] / (rz * rz || 1)], u: side / sides, v: 1 - row / rows });
        }
      }
      for (const v of vertices) { const l = Math.hypot(...v.n) || 1; v.n = v.n.map(n => n / l); }
      const width = sides + 1;
      for (let row = 0; row < rows; row++) for (let side = 0; side < sides; side++) {
        const a = vertices[row * width + side], bb = vertices[row * width + side + 1];
        const c = vertices[(row + 1) * width + side + 1], d = vertices[(row + 1) * width + side];
        triangle(a.p, bb.p, c.p, [a.n, bb.n, c.n], tint, glow, [[a.u, a.v], [bb.u, bb.v], [c.u, c.v]]);
        triangle(a.p, c.p, d.p, [a.n, c.n, d.n], tint, glow, [[a.u, a.v], [c.u, c.v], [d.u, d.v]]);
      }
      return b;
    },

    box(x, y, z, w, h, d, bevel, tintValue, rzAngle = 0, glow = 0) {
      invalidates();
      const tint = color(tintValue), hx = Math.abs(w) / 2, hy = Math.abs(h) / 2, hz = Math.abs(d) / 2;
      // Rotate local offsets around the part centre, not around world origin.
      const q = (xx, yy, zz) => { const p = rotateZ([xx, yy, zz], rzAngle); return [x + p[0], y + p[1], z + p[2]]; };
      const qn = (nx, ny, nz) => rotateZ([nx, ny, nz], rzAngle);
      const bx = clamp(Math.abs(bevel || 0), 0, Math.min(hx, hy, hz) * .9);
      const face = (axis, sign) => {
        const a = axis === 0 ? [sign * hx, -hy + bx, -hz + bx] : axis === 1 ? [-hx + bx, sign * hy, -hz + bx] : [-hx + bx, -hy + bx, sign * hz];
        const c = axis === 0 ? [sign * hx, hy - bx, hz - bx] : axis === 1 ? [hx - bx, sign * hy, hz - bx] : [hx - bx, hy - bx, sign * hz];
        const p = axis === 0 ? [sign * hx, hy - bx, -hz + bx] : axis === 1 ? [-hx + bx, sign * hy, hz - bx] : [hx - bx, -hy + bx, sign * hz];
        const r = axis === 0 ? [sign * hx, -hy + bx, hz - bx] : axis === 1 ? [hx - bx, sign * hy, -hz + bx] : [-hx + bx, hy - bx, sign * hz];
        const normal = axis === 0 ? [sign, 0, 0] : axis === 1 ? [0, sign, 0] : [0, 0, sign];
        quad(q(...a), q(...p), q(...c), q(...r), qn(...normal), tint, glow);
      };
      if (!bx) {
        face(0, -1); face(0, 1); face(1, -1); face(1, 1); face(2, -1); face(2, 1);
        return b;
      }
      for (const axis of [0, 1, 2]) for (const sign of [-1, 1]) face(axis, sign);
      // Twelve chamfer strips join the six broad faces. Their normals are the
      // normalized bisectors, producing a painted bevel without extra draws.
      const edge = (a, sa, bb, sb, vary) => {
        const dims = [hx, hy, hz], half = dims[vary];
        const p0 = [0, 0, 0], p1 = [0, 0, 0], p2 = [0, 0, 0], p3 = [0, 0, 0];
        p0[a] = p1[a] = sa * dims[a]; p0[bb] = p1[bb] = sb * (dims[bb] - bx);
        p2[a] = p3[a] = sa * (dims[a] - bx); p2[bb] = p3[bb] = sb * dims[bb];
        p0[vary] = p3[vary] = -half + bx; p1[vary] = p2[vary] = half - bx;
        const n = [0, 0, 0]; n[a] = sa; n[bb] = sb; const nl = Math.hypot(...n); for (let i = 0; i < 3; i++) n[i] /= nl;
        quad(q(...p0), q(...p1), q(...p2), q(...p3), qn(...n), tint, glow);
      };
      edge(0, -1, 1, -1, 2); edge(0, -1, 1, 1, 2); edge(0, 1, 1, -1, 2); edge(0, 1, 1, 1, 2);
      edge(0, -1, 2, -1, 1); edge(0, -1, 2, 1, 1); edge(0, 1, 2, -1, 1); edge(0, 1, 2, 1, 1);
      edge(1, -1, 2, -1, 0); edge(1, -1, 2, 1, 0); edge(1, 1, 2, -1, 0); edge(1, 1, 2, 1, 0);
      // Corner caps are intentionally one triangle each; 12 + 24 + 8 = 44.
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
        const center = q(sx * hx, sy * hy, sz * hz), p1 = q(sx * hx, sy * (hy - bx), sz * (hz - bx));
        const p2 = q(sx * (hx - bx), sy * hy, sz * (hz - bx));
        const n = [sx, sy, sz], nl = Math.hypot(...n), unit = n.map(v => v / nl), rotated = qn(...unit);
        triangle(center, p1, p2, rotated, tint, glow);
      }
      return b;
    },

    plate(pointsValue, z, depth, bevel, tintValue, glow = 0) {
      invalidates();
      const raw = pointsValue?.map(point).filter(p => p.every(Number.isFinite));
      if (!raw || raw.length < 3) return b;
      const tint = color(tintValue), points = raw.map(p => [p[0], p[1]]), half = Math.abs(depth) / 2;
      const tris = triangulate(points), front = z + half, back = z - half;
      const winding = signedArea(points) >= 0 ? 1 : -1;
      const inset = clamp(Math.abs(bevel || 0), 0, Math.min(Math.abs(depth) * .45, .25));
      const centre = points.reduce((a, p) => [a[0] + p[0], a[1] + p[1]], [0, 0]).map(v => v / points.length);
      const inner = inset ? points.map(p => {
        const scale = Math.max(.05, 1 - inset / Math.max(0.01, Math.hypot(p[0] - centre[0], p[1] - centre[1])));
        return [centre[0] + (p[0] - centre[0]) * scale, centre[1] + (p[1] - centre[1]) * scale];
      }) : points;
      // The front surface is the inset polygon when beveled, leaving the
      // outer-to-inner strip as a real sloped edge rather than overlapping a
      // coplanar full-size face.
      const frontPoints = inset ? inner : points, frontTris = triangulate(frontPoints), frontZ = front - inset;
      for (const [ia, ib, ic] of frontTris) {
        const p = frontPoints[ia], q1 = frontPoints[ib], r = frontPoints[ic];
        // The visible front of an encounter plate always faces the pilot (+Z),
        // regardless of whether its author supplied clockwise or CCW points.
        triangle([p[0], p[1], frontZ], [q1[0], q1[1], frontZ], [r[0], r[1], frontZ], [0, 0, 1], tint, glow);
      }
      for (const [ia, ib, ic] of tris) {
        const p = points[ia], q1 = points[ib], r = points[ic];
        triangle([r[0], r[1], back], [q1[0], q1[1], back], [p[0], p[1], back], [0, 0, -1], tint, glow);
      }
      if (inset) {
        for (let i = 0; i < points.length; i++) {
          const j = (i + 1) % points.length;
          triangle([points[i][0], points[i][1], front], [points[j][0], points[j][1], front], [inner[j][0], inner[j][1], frontZ], [0, 0, 1], tint, glow);
          triangle([points[i][0], points[i][1], front], [inner[j][0], inner[j][1], frontZ], [inner[i][0], inner[i][1], frontZ], [0, 0, 1], tint, glow);
        }
      }
      for (let i = 0; i < points.length; i++) {
        const j = (i + 1) % points.length, a = points[i], bb = points[j], dx = bb[0] - a[0], dy = bb[1] - a[1], l = Math.hypot(dx, dy) || 1;
        const n = [dy / l, -dx / l, 0];
        quad([a[0], a[1], back], [bb[0], bb[1], back], [bb[0], bb[1], front], [a[0], a[1], front], n.map(v => v * winding), tint, glow);
      }
      return b;
    },

    tube(pointsValue, radius, tintValue, sides = 5, glow = 0) {
      invalidates();
      const pts = pointsValue?.map(point).filter(p => p.every(Number.isFinite));
      if (!pts || pts.length < 2) return b;
      const tint = color(tintValue), count = Math.max(3, Math.floor(sides)), rings = [];
      for (let i = 0; i < pts.length; i++) {
        const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(pts.length - 1, i + 1)];
        let tx = next[0] - prev[0], ty = next[1] - prev[1], tz = next[2] - prev[2], tl = Math.hypot(tx, ty, tz) || 1;
        tx /= tl; ty /= tl; tz /= tl;
        let ax = Math.abs(ty) < .9 ? 0 : 1, ay = Math.abs(ty) < .9 ? 1 : 0, az = 0;
        // a = normalize(axis x reference), b = axis x a
        let bx = ty * az - tz * ay, by = tz * ax - tx * az, bz = tx * ay - ty * ax, bl = Math.hypot(bx, by, bz) || 1;
        bx /= bl; by /= bl; bz /= bl;
        ax = by * tz - bz * ty; ay = bz * tx - bx * tz; az = bx * ty - by * tx;
        const ring = [];
        for (let side = 0; side <= count; side++) {
          const angle = TAU * side / count, ca = Math.cos(angle), sa = Math.sin(angle), r = Number(radius) || 0;
          const n = [ax * ca + bx * sa, ay * ca + by * sa, az * ca + bz * sa];
          ring.push({ p: [pts[i][0] + n[0] * r, pts[i][1] + n[1] * r, pts[i][2] + n[2] * r], n });
        }
        rings.push(ring);
      }
      for (let i = 0; i < rings.length - 1; i++) for (let side = 0; side < count; side++) {
        const a = rings[i][side], bb = rings[i][side + 1], c = rings[i + 1][side + 1], d = rings[i + 1][side];
        quad(a.p, bb.p, c.p, d.p, [a.n, bb.n, c.n, d.n], tint, glow);
      }
      return b;
    },

    ring(x, y, z, radius, thickness, tintValue, segments = 12, sides = 5, glow = 0) {
      invalidates();
      const tint = color(tintValue), seg = Math.max(3, Math.floor(segments)), sideCount = Math.max(3, Math.floor(sides)), rings = [];
      for (let i = 0; i <= seg; i++) {
        const u = TAU * i / seg, cu = Math.cos(u), su = Math.sin(u), row = [];
        for (let j = 0; j <= sideCount; j++) {
          const v = TAU * j / sideCount, cv = Math.cos(v), sv = Math.sin(v), r = radius + thickness * cv;
          row.push({ p: [x + r * cu, y + r * su, z + thickness * sv], n: [cv * cu, cv * su, sv] });
        }
        rings.push(row);
      }
      for (let i = 0; i < seg; i++) for (let j = 0; j < sideCount; j++) {
        const a = rings[i][j], bb = rings[i + 1][j], c = rings[i + 1][j + 1], d = rings[i][j + 1];
        quad(a.p, bb.p, c.p, d.p, [a.n, bb.n, c.n, d.n], tint, glow);
      }
      return b;
    },

    decal(kind, x, y, z, w, h, rzAngle = 0, glow = 0) {
      invalidates();
      const tile = DECAL_TILES[kind] || DECAL_TILES.stamp, left = tile[0] / ATLAS_COLUMNS, right = (tile[0] + 1) / ATLAS_COLUMNS;
      const top = 1 - (tile[1] + 1) / ATLAS_ROWS, bottom = 1 - tile[1] / ATLAS_ROWS;
      const tint = color(kind === 'halo' ? 0xffb34d : 0xffffff), p = [
        (() => { const q = rotateZ([-w / 2, -h / 2, 0], rzAngle); return [x + q[0], y + q[1], z]; })(),
        (() => { const q = rotateZ([w / 2, -h / 2, 0], rzAngle); return [x + q[0], y + q[1], z]; })(),
        (() => { const q = rotateZ([w / 2, h / 2, 0], rzAngle); return [x + q[0], y + q[1], z]; })(),
        (() => { const q = rotateZ([-w / 2, h / 2, 0], rzAngle); return [x + q[0], y + q[1], z]; })()
      ];
      quad(p[0], p[1], p[2], p[3], [0, 0, 1], tint, glow, [[left, top], [right, top], [right, bottom], [left, bottom]], 1);
      return b;
    },

    mesh() {
      if (!built) {
        built = new THREE.BufferGeometry();
        built.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        built.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
        built.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
        built.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
        built.setAttribute('glow', new THREE.Float32BufferAttribute(glows, 1));
        built.setAttribute('decal', new THREE.Float32BufferAttribute(decals, 1));
        built.computeBoundingBox(); built.computeBoundingSphere();
      }
      const mesh = new THREE.Mesh(built, material);
      mesh.castShadow = false; mesh.receiveShadow = false;
      mesh.userData.light = 1; mesh.userData.night = 0;
      return mesh;
    },

    get triangles() { return positions.length / 9; },
    get vertices() { return positions.length / 3; },
    get geometry() { return built; },
    dispose() { if (built) { retired.push(built); built = null; } for (const geometry of retired.splice(0)) geometry.dispose(); }
  };
  return b;
}

/**
 * Shared geometry/material kit for pooled encounters.
 *
 * `part(name)` intentionally returns a fresh builder: a named part is a
 * construction pass, not a pooled render object. Calling `builder.mesh()`
 * repeatedly creates new Mesh wrappers over the same lazy geometry/material.
 */
export function createKit() {
  const atlas = makeAtlas();
  const material = createMaterial(atlas);
  const builders = new Set();
  let disposed = false;
  return {
    part(_name = '') {
      if (disposed) throw new Error('Encounter kit has been disposed');
      const builder = createBuilder(material); builders.add(builder); return builder;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      for (const builder of builders) builder.dispose();
      builders.clear(); material.dispose(); atlas.dispose();
    }
  };
}

export { DECAL_TILES };
