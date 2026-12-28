import * as THREE from 'three';
export const INK = 0x2a2540;
let rampTexture;
export const ramp = () => { if (!rampTexture) { rampTexture = new THREE.DataTexture(new Uint8Array([128, 128, 200, 255]), 4, 1, THREE.RedFormat); rampTexture.magFilter = rampTexture.minFilter = THREE.NearestFilter; rampTexture.needsUpdate = true; } return rampTexture; };

// Construction only. All patches in one moving assembly share an indexed buffer.
// Each grid owns its perimeter so adjacent panels can have distinct bevel normals.
const sample = (value, u, v) => typeof value === 'function' ? value(u, v) : value;
const tau = Math.PI * 2;
const signedPow = (x, exponent) => Math.abs(x) < 1e-9 ? 0 : Math.sign(x) * Math.pow(Math.abs(x), exponent);

function surfaceBuilder() {
  const vertices = [], colors = [], finish = [], index = [], shadow = [], seams = [];
  const tint = new THREE.Color();
  function vertex(point, color, kind, parameter, tag) {
    vertices.push(...point);
    tint.set(color);
    colors.push(tint.r, tint.g, tint.b);
    finish.push(kind, parameter, tag);
  }
  function grid(nu, nv, at, color, kind = 0, param = 0, tag = 0) {
    const start = vertices.length / 3, width = nu + 1;
    for (let j = 0; j <= nv; j++) {
      const v = j / nv;
      for (let i = 0; i <= nu; i++) {
        const u = i / nu;
        vertex(at(u, v), sample(color, u, v), sample(kind, u, v), sample(param, u, v), sample(tag, u, v));
        if (i && j) {
          const d = start + j * width + i, a = d - width - 1;
          index.push(a, a + 1, d, a, d, d - 1);
        }
      }
      const a = start + j * width, b = a + nu;
      if (nu > 2 && Math.abs(vertices[a*3] - vertices[b*3]) +
        Math.abs(vertices[a*3+1] - vertices[b*3+1]) + Math.abs(vertices[a*3+2] - vertices[b*3+2]) < 1e-6) seams.push(a, b);
    }
    // Reuse the posed vertices, but skip fine trim and sub-texel curvature
    // in the 1024px directional shadow map. Always keep both patch endpoints.
    if (nu >= 7 && nv >= 3) {
      const du = Math.max(2,Math.floor(nu/7)), dv = nv >= 8 ? 3 : 2;
      for (let j=0; j<nv; j+=dv) for (let i=0; i<nu; i+=du) {
        const a = start+j*width+i, b = a+Math.min(du,nu-i);
        const step = Math.min(dv,nv-j)*width;
        shadow.push(a,b,b+step,a,b+step,a+step);
      }
    }
  }
  function tri(a, b, c, color, kind = 0, param = 0, tag = 0) {
    const base = vertices.length / 3;
    for (const p of [a, b, c]) vertex(p, color, kind, param, tag);
    index.push(base, base + 1, base + 2);
  }
  function loft(stations, sides, color, kind = 0, param = 0, tag = 0, power = 1) {
    const last = stations.length - 1;
    grid(sides, last, (u, v) => {
      const [z, rx, ry, y = 0, x = 0] = stations[Math.round(v * last)];
      return [x + rx * signedPow(Math.cos(tau*u), power), y + ry * signedPow(Math.sin(tau*u), power), z];
    }, color, kind, param, tag);
  }
  // Parallel transport avoids a sudden twist where a line runs vertically.
  function tube(count, sides, path, radius, color, kind = 0, param = 0, tag = 0) {
    const pts = Array.from({ length: count + 1 }, (_, i) => new THREE.Vector3(...path(i/count)));
    const axis = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3();
    grid(sides, count, (u, t) => {
      const i = Math.round(t * count), center = pts[i];
      if (u === 0) {
        axis.subVectors(pts[Math.min(count,i+1)], pts[Math.max(0,i-1)]).normalize();
        if (i === 0 || Math.abs(a.dot(axis)) > .999) {
          if (Math.abs(axis.y) < .9) a.set(0,1,0); else a.set(1,0,0);
        }
        b.crossVectors(axis, a).normalize();
        a.crossVectors(b, axis).normalize();
      }
      const r = sample(radius,t), x = r*Math.cos(u*tau), y = r*Math.sin(u*tau);
      return [center.x+a.x*x+b.x*y, center.y+a.y*x+b.y*y, center.z+a.z*x+b.z*y];
    }, (_, t) => sample(color,t), (_, t) => sample(kind,t), (_, t) => sample(param,t), (_, t) => sample(tag,t));
  }
  // Profile runs aft along the brass sleeve, rolls in over the lip and
  // returns down the dark bore. z is the plane of the nacelle opening.
  function turbine(x,y,z,radius,annular = false) {
    const sides = annular ? 44 : 32;
    const ring = (profile, kind = 1) => {
      const last = profile.length - 1;
      const station = v => profile[Math.round(v*last)];
      grid(sides, last, (u,v) => {
        const [depth, r] = station(v);
        return [x+radius*r*Math.cos(tau*u), y+radius*r*Math.sin(tau*u),z+radius*depth];
      }, (u,v) => {
        const tint = station(v)[2];
        return typeof tint === 'function' ? tint(u) : tint;
      }, kind, (u,v) => station(v)[3] ?? 1);
    };
    const alloy = annular ? 0xbc6941 : 0xd59866;
    ring([[-.27,.97,0x271c32],[-.19,1.02,0x392438],[-.16,1.027,alloy],
      [-.12,1.03,0xffcf83],[.055,1.02,alloy],[.085,1.01,0x462937],
      [.10,1.01,0x17162c],[.125,1,alloy],[.15,.96,0xffdda6],
      [.15,.91,0x864934],[.137,.88,0x120f25]]);
    ring([[.137,.88,0x35253c],[.045,.84,0x0c1028],[.018,.82,0x292746],
      [.025,.76,0x181830],[.056,.74,0x534565]],5);
    const luma = u => new THREE.Color(0x488aff).lerp(new THREE.Color(0xc02fff),
      THREE.MathUtils.smoothstep(Math.sin(tau*u),-.86,.45));
    if (annular) {
      ring([[.056,.74,luma,.55],[.07,.708,luma,1.9],[.073,.668,luma,4.4],
        [.06,.635,luma,1.3],[.033,.614,luma,.65]],6);
      ring([[.033,.614,0x534078],[.008,.605,0x201742],[.004,.53,0x181330],
        [.003,.51,0x30205a],[.002,.495,0x140e29],[.001,.001,0x04051a]],5);
    } else {
      gauge(x,y,z,radius);
      ring([[.056,.74,0x008599],[.066,.70,0x26eafa],[.041,.67,0x06445b],
        [.025,.30,0x078596],[.04,.001,0x081329]],6);
      for (let i=0; i<16; i++) {
        const a = i*tau/16;
        const point = (r,angle,d) => [x+r*radius*Math.cos(a+angle),y+r*radius*Math.sin(a+angle),z+radius*d];
        const inner = point(.24,0,.11), outer = point(.66,.20,.064);
        tri(inner,outer,point(.63,.395,.04),0x14849c,3,.82);
        tri(inner,outer,point(.30,.145,.11),0x52e4fd,3,1.4);
      }
      ring([[.085,.29,0x0e4569],[.15,.25,0x21cce9],[.18,.18,0x8afcff],[.195,.001,0xd9ffff]],3);
    }
  }
  function gauge(x,y,z,radius) {
    const arc = (u,v) => {
      const a = Math.PI*(.73-.46*u), r = radius*(.938+.044*v);
      return [x+r*Math.cos(a),y+r*Math.sin(a),z+.156*radius];
    };
    grid(28,1,(u,v)=>arc(u,v*1.76-.38),0x241834,5);
    grid(28,1,(u,v)=>{
      const p=arc(u,v);
      p[2]+=.004;
      return p;
    },0x96ebff,4,u=>u);
  }
  // At assembly time, project small markings onto the tessellated skin.
  // Freeze the triangle range so a decal never projects onto itself.
  function skin() {
    const end = index.length;
    return (x,z,lift=.005) => {
      let top = -Infinity;
      for (let i=0;i<end;i+=3) {
        const a=index[i]*3, b=index[i+1]*3, c=index[i+2]*3;
        const dx=x-vertices[a], dz=z-vertices[a+2];
        const ux=vertices[b]-vertices[a], uz=vertices[b+2]-vertices[a+2];
        const vx=vertices[c]-vertices[a], vz=vertices[c+2]-vertices[a+2];
        const det=ux*vz-uz*vx;
        if (Math.abs(det)<1e-10) continue;
        const u=(dx*vz-dz*vx)/det, v=(dz*ux-dx*uz)/det;
        if (u>=-1e-6 && v>=-1e-6 && u+v<=1.000001)
          top=Math.max(top,vertices[a+1]*(1-u-v)+vertices[b+1]*u+vertices[c+1]*v);
      }
      return [x,(Number.isFinite(top)?top:0)+lift,z];
    };
  }
  function geometry() {
    const g = new THREE.BufferGeometry();
    g.setIndex(index);
    g.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    g.setAttribute('pigment', new THREE.Float32BufferAttribute(colors, 3));
    g.setAttribute('surface', new THREE.Float32BufferAttribute(finish, 3));
    g.computeVertexNormals();
    if (shadow.length) {
      g.setIndex(index.concat(shadow));
      g.setDrawRange(0,index.length);
    }
    const normal = g.attributes.normal, average = new THREE.Vector3(), other = new THREE.Vector3();
    for (let i = 0; i < seams.length; i += 2) {
      const a = seams[i], b = seams[i+1];
      average.fromBufferAttribute(normal,a).add(other.fromBufferAttribute(normal,b)).normalize();
      normal.setXYZ(a,average.x,average.y,average.z);
      normal.setXYZ(b,average.x,average.y,average.z);
    }
    return g;
  }
  return { grid, tri, loft, tube, turbine, gauge, skin, geometry };
}

const controls = `
uniform float clockTime, turn, lift, surge, abilityGlow, progress, elapsed, direction, charge, night, shield;
uniform vec3 accent;`;

const varyings = `
varying vec3 vNormal, vEye, vPaint;
varying vec2 vFinish;`;

const surfaceInputs = 'attribute vec3 pigment, surface;\n';
const pose = deform => `
  vec3 p = position, n = normal, paint = pigment;
  float kind = surface.x, param = surface.y, tag = surface.z;
  ${deform}
`;

// The shadow map must follow the moving feathers and wings too.
function shadowMaterial(uniforms, deform) {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  m.customProgramCacheKey = () => deform;
  m.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = controls + surfaceInputs + shader.vertexShader.replace(
      '#include <begin_vertex>', pose(deform) + 'vec3 transformed = p;'
    );
  };
  return m;
}

function bodyMaterial(uniforms, deform) {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide, uniforms,
    vertexShader: controls + varyings + surfaceInputs + `
      void main() {
        ` + pose(deform) + `
        vNormal = normalMatrix * n;
        vPaint = paint;
        vFinish = vec2(kind,param);
        vec4 view = modelViewMatrix * vec4(p,1.);
        vEye = -view.xyz;
        gl_Position = projectionMatrix * view;
      }`,
    fragmentShader: controls + varyings + `
      // Painted sky and sunset bands reflected in the clearcoat. View space
      // keeps the key and fill readable through hairpins and fast rolls.
      void main() {
        vec3 N = normalize(vNormal), V = normalize(vEye);
        if (dot(N,V) < 0.) N = -N;
        vec3 R = reflect(-V,N);
        float facing = clamp(dot(N,V),0.,1.);
        float grazing = 1.-facing;
        float rim = grazing*grazing*grazing;
        float key = dot(N,vec3(-.58,.81,.08));
        float kind = vFinish.x, value = vFinish.y;
        float featherHeat = kind > 7.5 ? value : 0.;
        if (kind > 7.5) kind = 0.;
        float metal = step(.5,kind);
        float band = R.y + .28*R.x - .14*R.x*R.x;
        float line = 1.-smoothstep(.012,.094,abs(band-.41));
        float sun = max(0.,dot(R,normalize(vec3(-.56,.55,-.62))));
        float shine = .30*pow(sun,16.) + 1.6*pow(sun,115.);
        vec3 day = vec3(1.,.86,.72);
        vec3 sky = mix(vec3(.32,.58,1.),vec3(.17,.30,.77),night);
        vec3 warm = mix(vec3(1.,.52,.24),vec3(1.,.35,.15),night);
        vec3 light = mix(vec3(.21,.18,.29),day,.08+.92*smoothstep(-.28,.95,key));
        light += .12*sky*max(N.y,0.);
        // Blue overhead fill and peach lantern bounce. Keep the value floor
        // proportional to lacquer colour, preserving dark seams and recesses.
        light *= mix(vec3(1.),vec3(.66,.76,.98),night);
        light += night*vec3(.108,.097,.096);
        vec3 c = vPaint * light;
        float reflected = smoothstep(-.15,.31,band)*(1.-smoothstep(.32,.86,band));
        c *= .88+.14*reflected;
        c += (.12+.23*metal)*line*warm + shine*mix(day,sky,night);
        c += (.065+.16*metal)*sky*pow(max(0.,R.y),4.);
        c += warm*.42*pow(max(0.,dot(R,vec3(.92,.35,.16))),18.);
        c += (.15+.25*metal)*rim*mix(warm,sky,smoothstep(-.6,.5,R.x));
        if (kind > 1.5) {
          if (kind < 2.5) {
            float clouds = .035*sin(11.*R.x+4.*R.z)+.014*sin(26.*R.x-9.*R.z);
            float horizon = smoothstep(.16,.22,band+clouds);
            c = vPaint*(.1+.48*horizon) + sky*(.008+.085*horizon+.42*rim);
            c += warm*(.70-.42*night)*(1.-smoothstep(.0,.082,abs(band+clouds-.18)));
            c += (shine*1.5+.14*line)*day;
            c += sky*.32*pow(max(0.,R.y),12.);
            float skyLine = R.y+.24*R.x-.055*sin(7.*R.x+R.z);
            c += (1.-smoothstep(.0,.065,abs(skyLine-.79)))*vec3(.24,.48,.80);
            c += (1.-smoothstep(.0,.018,abs(skyLine-.86)))*vec3(.39,.58,.85);
          } else if (kind < 3.5) {
            c = vPaint*value;
          } else if (kind < 4.5) {
            float fill = 1.-smoothstep(charge-.008,charge+.008,value);
            c = mix(vec3(.012,.023,.046), (vPaint*.38+accent*.68)*2.35,fill*step(.001,charge));
          } else if (kind < 5.5) c = vPaint*(.48+.35*max(0.,key));
          else if (kind < 6.5) c = vPaint * value * (1.+.35*surge+1.35*abilityGlow);
          else c = vPaint*(.55+.25*sin(clockTime*3.7)+1.9*abilityGlow);
        }
        if (kind < 2.5) {
          // A narrow ink keyline by day gives way to reflected light at night.
          float width = clamp(fwidth(facing)*.72,.025,.16);
          float edge = 1.-smoothstep(.005,.05+width,facing);
          c = mix(c,vec3(.032,.019,.046),edge*(1.-.84*night));
          float moon = smoothstep(-.52,.63,N.y-.36*N.x);
          vec3 edgeLight = mix(vec3(1.,.44,.18),vec3(.54,.82,1.),moon);
          // Keep the copper and coral readable even on edge-on airfoils.
          float enamel = smoothstep(.19,.58,vPaint.r-vPaint.b);
          edgeLight = mix(edgeLight,vec3(1.,.40,.12),enamel*.77);
          float dark = 1.-smoothstep(.045,.38,max(max(vPaint.r,vPaint.g),vPaint.b));
          vec3 bounce = vec3(.023,.041,.126)*dark*(.45+.55*moon);
          c += night*(bounce + edgeLight*(.18*rim+.22*rim*rim+.10*edge)) *
              (kind < 1.5 ? 1. : .53);
        }
        c += featherHeat*vec3(1.28,.43,.04);
        float shimmer = .5+.5*cos(vEye.y*11.+vEye.x*4.+clockTime*13.);
        c += shield*(.025+.27*rim+.11*shimmer)*mix(accent,vec3(.62,.88,1.),.58);
        gl_FragColor = vec4(c,1.);
        #include <colorspace_fragment>
      }`
  });
}

// A transparent flame envelope. Analytic radial falloff produces a white
// filament, a saturated mixing layer and a very soft outer plume in one draw.
function plume(uniforms, rx, ry, length, hex, coreHex) {
  const g = new THREE.CylinderGeometry(.04,1,1,20,10,true);
  g.rotateX(Math.PI/2); g.translate(0,0,.5);
  const m = new THREE.ShaderMaterial({
    uniforms: { ...uniforms, extent: { value: new THREE.Vector3(rx,ry,length) },
      sheath: { value: new THREE.Color(hex) }, hot: { value: new THREE.Color(coreHex) } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: controls + `
      uniform vec3 extent;
      varying vec3 localEye, localPos;
      void main() {
        float t = position.z;
        float flutter = .045*sin(clockTime*37.) + .030*sin(clockTime*61.+t*4.);
        vec3 p = position;
        p.xy *= (1.25+.45*sin(t*3.14)+flutter);
        vec3 dims = extent*vec3(1.40,1.40,1.10+1.06*surge+.40*abilityGlow+flutter);
        vec4 view = modelViewMatrix*vec4(p*dims,1.);
        localEye = (-view.xyz * mat3(modelViewMatrix))/dims;
        localPos = p;
        gl_Position = projectionMatrix*view;
      }`,
    fragmentShader: controls + `
      uniform vec3 sheath, hot;
      varying vec3 localEye, localPos;
      void main() {
        vec3 ray = normalize(localEye);
        float d = -dot(localPos.xy,ray.xy)/max(.001,dot(ray.xy,ray.xy));
        float t = clamp(localPos.z+d*ray.z,0.,1.);
        if (abs(ray.z) > .001) d = (t-localPos.z)/ray.z;
        float r = length(localPos.xy+ray.xy*d);
        float f = 1.-t;
        float haze = exp(-2.35*r*r/max(.08,f));
        float core = exp(-18.*r*r/max(.04,f));
        float flicker = .94+.06*sin(47.*clockTime-t*16.);
        vec3 c = mix(sheath,accent,.095)*haze*(1.08+.34*surge) + hot*core*f*1.12;
        float fade = 1.-smoothstep(.58,1.27,r/max(.05,f));
        gl_FragColor = vec4(c,fade*pow(f,.8)*flicker*(.92+.08*abilityGlow));
        #include <colorspace_fragment>
      }`
  });
  const mesh = new THREE.Mesh(g,m);
  mesh.frustumCulled = false;
  return mesh;
}

export function createAirframe(color) {
  const group = new THREE.Group(), root = new THREE.Group();
  group.add(root);
  const uniforms = { accent: { value: new THREE.Color(color) } };
  // Mix the pilot's enamel into the chosen panels once at construction.
  // Keep the original value differences between pearl, lacquer and indigo.
  const pilot = uniforms.accent.value;
  const peak = Math.max(.01,pilot.r,pilot.g,pilot.b);
  function livery(baseHex,amount) {
    const base = new THREE.Color(baseHex);
    const value = Math.max(base.r,base.g,base.b);
    const dye = pilot.clone().multiplyScalar((.085+.915*value)/peak);
    return base.lerp(dye,amount);
  }
  for (const key of ['clockTime','turn','lift','surge','abilityGlow','progress','elapsed','direction','charge','night','shield']) {
    uniforms[key] = { value: key === 'charge' ? 1 : 0 };
  }
  const batches = [];
  let mail;
  function batch(parent = root, deform = '', castShadow = true) {
    const builder = surfaceBuilder();
    batches.push({ parent, builder, deform, castShadow });
    return builder;
  }
  function jet(x,y,z,rx,ry,length,hex,coreHex = 0xffffff) {
    const mesh = plume(uniforms,rx,ry,length,hex,coreHex);
    mesh.position.set(x,y,z);
    root.add(mesh);
    return mesh;
  }
  function finish(animate) {
    for (const { parent, builder, deform, castShadow } of batches) {
      const mesh = new THREE.Mesh(builder.geometry(), bodyMaterial(uniforms,deform));
      const { geometry } = mesh, full = geometry.drawRange.count;
      mesh.castShadow = castShadow && Number.isFinite(full);
      if (mesh.castShadow) {
        if (deform) mesh.customDepthMaterial = shadowMaterial(uniforms,deform);
        mesh.onBeforeShadow = () => geometry.setDrawRange(full,geometry.index.count-full);
        mesh.onAfterShadow = () => geometry.setDrawRange(0,full);
      }
      parent.add(mesh);
    }
    batches.length = 0;
    function update(state) {
      const running = state.ability > 0 && state.duration > 0;
      const elapsed = running ? state.abilityTime : 0;
      const phase = running ? THREE.MathUtils.clamp(elapsed/state.duration,0,1) : 0;
      const edge = Math.min(.28,state.duration*.2);
      const glow = running ? THREE.MathUtils.smoothstep(Math.min(elapsed,state.ability),0,edge) : 0;
      uniforms.clockTime.value = state.time;
      uniforms.turn.value = state.vx/15;
      uniforms.lift.value = state.vy/10;
      uniforms.surge.value = THREE.MathUtils.clamp(state.surge,0,1);
      uniforms.direction.value = state.abilityDir;
      uniforms.abilityGlow.value = glow;
      uniforms.progress.value = phase;
      uniforms.elapsed.value = elapsed;
      uniforms.charge.value = state.charge;
      uniforms.shield.value = state.invulnerable ? 1 : 0;
      uniforms.night.value = state.night;
      if (mail) mail.visible = glow > 0;
      animate?.(state, glow, phase);
    }
    function dispose() {
      group.removeFromParent();
      const resources = new Set();
      group.traverse(obj => {
        if (obj.geometry) resources.add(obj.geometry);
        if (obj.material) resources.add(obj.material);
        if (obj.customDepthMaterial) resources.add(obj.customDepthMaterial);
      });
      for (const resource of resources) resource.dispose();
      group.clear();
    }
    return { group, update, dispose };
  }
  return { group, root, batch, jet, finish, livery, hauler: b => {
    addHaulerRear(b, batch, root, jet, livery);
    mail = new THREE.Group();
    mail.visible = false;
    root.add(mail);
    addMailOrbit(batch,mail);
  },
    courier: b => addCourierTrim(b) };
}

// Orbit only the centres. Keep each letter facing aft so its folded flap
// remains readable on either side of the orbit and on the far arc.
function addMailOrbit(batch,mail) {
  const letters = batch(mail, `
    float a = tag + elapsed*2.65;
    float bank = .36*sin(a*3.+elapsed);
    p.xy = mat2(cos(bank),sin(bank),-sin(bank),cos(bank))*p.xy;
    p *= abilityGlow;
    p += vec3(2.83*cos(a), .16 + 1.10*sin(a), -.12-1.92*sin(a))*abilityGlow;
  `,false);
  for(let i=0;i<8;i++) {
    const tag = i*tau/8;
    const rect = (x,y,z,tint) => letters.grid(1,1,(u,v)=>[(2*u-1)*x,(2*v-1)*y,z],tint,3,1,tag);
    rect(.225,.154,0,0x502a39);
    rect(.205,.136,.005,0xffe6b6);
    letters.tri([-.207,.134,.01],[.207,.134,.01],[0,-.064,.01],0x823633,3,1,tag);
    letters.tri([-.20,.14,.015],[.20,.14,.015],[0,-.031,.015],0xfff6da,3,1,tag);
    letters.grid(8,1,(u,v)=>[.047*v*Math.cos(tau*u),-.032+.047*v*Math.sin(tau*u),.021],0xd72d35,3,1,tag);
  }
}

// Kestrel's rear assembly. Each blade is lofted around its own tapered spine.
// The tag supplies the hinge index so the whole fan can move in one draw.
function addHaulerRear(b, batch, root, jet, livery) {
  const vanes = batch(root, `
    float i = abs(tag)-1.;
    float s = sign(tag);
    float fan = abilityGlow*smoothstep(.041*i,.041*i+.24,elapsed);
    float brake = clamp(-lift+.22*(1.-surge),0.,1.);
    float swing = fan*(.43-.15*i)+.12*s*turn-.095*brake;
    swing += (.016+.04*brake)*sin(clockTime*7.2-i*.85+s*turn);
    float a = swing*s;
    mat2 rot = mat2(cos(a),sin(a),-sin(a),cos(a));
    vec2 pivot = vec2(s*1.018,.045-i*.043);
    vec2 blade = p.xy-pivot;
    float span = clamp(length(blade),0.,1.);
    p.xy = pivot + rot*blade*(1.+fan*.13);
    n.xy = rot*n.xy;
    p.z += (.12*fan+.09*brake)*max(0.,abs(p.x)-1.);
    if (kind < .5) {
      kind = 8.;
      param = fan*(.22+.51*span+.31*pow(.5+.5*cos(8.*elapsed-i*.68-span*4.),3.));
    }
  `);
  const pearl = 0xffe8c8, coal = 0x302334, bronze = 0xcc8541;
  for (const s of [-1,1]) {
    for (let i=0;i<6;i++) {
      const angle = -.055+i*.173, ca = Math.cos(angle), sa = Math.sin(angle);
      const x0 = 1.018, y0 = .045-i*.043, z0 = .59+i*.162;
      const length = 1.065-.075*i;
      const feather = (u,v) => {
        const w = .113*Math.pow(Math.sin(Math.PI*(.08+.92*u)),.72)*(1.15-.43*u);
        const along = u*length, across = w*Math.cos(v*tau)+.05*Math.sin(Math.PI*u);
        return [s*(x0+along*ca+across*sa), y0-along*sa+across*ca,
          z0+(.50-.035*i)*u+Math.sin(v*tau)*w*.52+.06*Math.sin(Math.PI*u)];
      };
      vanes.grid(10,10,feather,(u,v) => {
        if (u < .08) return bronze;
        if (v === 0 || v === .5 || v === 1) return 0xa2643e;
        return v < .5 ? pearl : 0xedbd92;
      },0,0,s*(i+1));
      vanes.tube(9,4,t=>feather(t,.5),t=>.009*(1-.68*t),coal,5,0,s*(i+1));
      b.loft([[z0-.069,.045,.06,y0,s*x0],[z0-.052,.073,.069,y0,s*x0],
        [z0+.035,.073,.069,y0,s*x0],[z0+.053,.047,.052,y0,s*x0]],8,bronze,1,0,0,.6);
    }
  }
  addCargoBay(b,jet,livery);
}

function addCargoBay(b, jet, livery) {
  const cream = livery(0xffe1bd,.085), porcelain = 0xfff2da, ink = 0x322539, trim = 0xb76a38;
  // Shallow steps pressed into the rear door, with a recessed delivery slot.
  function panel(x,y,profile, power=.46, sides=20) {
    b.loft(profile.map(([z,w,h])=>[z,w*(x===0?1.12:1),h,y,x]),sides,
      (_,v)=>profile[Math.round(v*(profile.length-1))][3],0,0,0,power);
  }
  panel(0,-.023,[
    [.49,.54,.38,cream],[.92,.585,.47,porcelain],[1.12,.565,.456,cream],
    [1.14,.568,.46,ink],[1.168,.565,.453,ink],[1.185,.554,.446,porcelain],
    [1.44,.504,.404,cream],[1.56,.45,.365,cream],[1.58,.43,.35,ink],
    [1.593,.416,.332,ink],[1.608,.402,.322,trim],[1.635,.38,.304,cream],
    [1.663,.335,.263,cream],[1.674,.001,.001,cream]
  ],.48,28);
  panel(0,-.155,[[1.665,.27,.052,trim],[1.68,.262,.049,ink],
    [1.692,.248,.038,0x161833],[1.694,.001,.001,ink]],.38,12);
  b.grid(16,1,(u,v)=>[(u-.5)*.48,-.17+v*.036,1.698],0xffda77,4,u=>u);
  for (const s of [-1,1]) {
    b.grid(1,1,(u,v)=>[s*(.246+.019*u),-.17+v*.038,1.698],0xff851e,7);
    const x = s*.814;
    panel(x,-.103,[
      [-.92,.012,.015,ink],[-.6,.182,.15,cream],[-.08,.242,.267,porcelain],
      [.39,.256,.296,cream],[.41,.26,.3,ink],[.436,.261,.304,ink],
      [.46,.264,.31,livery(0xffce9e,.4)],[.87,.268,.316,cream],
      [.91,.269,.317,ink],[.938,.267,.317,ink],[.96,.267,.319,porcelain],
      [1.38,.237,.302,cream],[1.485,.218,.28,cream],[1.508,.206,.265,trim],
      [1.526,.201,.258,ink],[1.547,.177,.23,ink],[1.56,.158,.213,trim],
      [1.54,.143,.19,0x48232a],[1.505,.12,.16,0x160f2c],[1.50,.001,.001,ink]
    ],.42,20);
    b.loft([[1.514,.136,.180,-.119,x],[1.548,.132,.155,-.132,x],
      [1.556,.100,.122,-.138,x],[1.56,.002,.002,-.14,x]],16,
      (_,v)=>v<.3 ? 0xf3740d : v<.6 ? 0xffae1f : 0xffef9d,3,(_,v)=>.85+1.2*v,0,.36);
    for (let j=0;j<4;j++) {
      const z=.54+j*.072;
      b.tube(5,5,u=>[x+(u-.5)*.26,.212-.020*(2*u-1)**2,z],.018,ink,5);
    }
    for (const y of [-.206,.16]) {
      b.loft([[1.64,.022,.022,y,s*.313],[1.67,.022,.022,y,s*.313],
        [1.676,.008,.008,y,s*.313]],8,trim,1);
    }
    jet(x,-.138,1.558,.103,.14,1.97,0xff760d,0xffde69);
  }
}

// Hand-laid enamel swallow and blossom sprig on the courier's curved spine.
function addCourierTrim(b) {
  const skin = b.skin(), gold = 0xb57029, blue = 0x114983, navy = 0x172a53;
  function leaf(x,z,dx,dz,width,c,lift) {
    const len=Math.hypot(dx,dz);
    b.grid(7,2,(u,v)=>{
      const w = width*Math.sin(u*Math.PI)*(v-.5)/len;
      return skin(x+dx*u-w*dz,z+dz*u+w*dx,lift);
    },c,0);
  }
  b.tube(18,5,u=>skin(-.24+.45*u,.67+.165*u-.064*Math.sin(u*Math.PI)),.012,gold,1);
  for (const [x,z,s] of [[-.17,.663,-1],[.115,.737,1]]) {
    leaf(x,z,.045*s,-.105,.034,gold,.009);
    leaf(x,z,.098*s,.018,.036,gold,.009);
    for(let i=0;i<5;i++) {
      const angle=i*tau/5;
      leaf(x,z,Math.cos(angle)*.053,Math.sin(angle)*.065,.04,0xf45e56,.017);
    }
  }
  leaf(-.21,.46,.29,.196,.105,navy,.014);
  leaf(-.24,.29,.285,.32,.152,blue,.021);
  leaf(-.215,.35,.251,.228,.042,0x32a8d9,.028);
  leaf(-.167,.81,.309,-.31,.063,navy,.018);
  leaf(-.079,.87,.125,-.255,.046,blue,.02);
  leaf(-.113,.69,.253,-.169,.155,blue,.031);
  leaf(-.077,.69,.202,-.113,.082,0xffb559,.038);
  leaf(.042,.546,.133,-.035,.126,navy,.042);
  leaf(.081,.53,.029,-.014,.026,0xfbe2a4,.05);
  leaf(.143,.51,.102,.02,.043,gold,.044);
  for(const s of [-1,1]) {
    b.tube(24,4,t=>skin(s*(.36-.20*t*t),-.31+1.34*t,.009),.006,0x80452d,5);
    b.tube(18,5,t=>skin(s*.395*t,-.03-.175*t*t,.012),.014,0xcf985c,1);
  }
}
