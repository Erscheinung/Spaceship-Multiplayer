import * as THREE from 'three';
import { KitBuilder, seeded } from '../kit.js';
import { Masonry } from './masonry.js';

const TAU = Math.PI * 2;
const wood = [2,2], brass = [6,6], ink = [7,6], plaster = [2,1], tile = [0,2];
const blossom = [4,2,2,2], planter = [6,2,2,2];
const silk = [3,270,168,236], letter = [185,274,144,92], lamp = [344,274,158,104];
const pane = [184,387,104,120], plain = [340,411,130,70];
const cream = [1,.81,.5], cherry = [.92,.095,.09], teal = [.02,.36,.41];

function paint() {
  const sheet = document.createElement('canvas');
  sheet.width = sheet.height = 512;
  const c = sheet.getContext('2d');
  const rect = (x,y,w,h,color) => { c.fillStyle = color; c.fillRect(x,y,w,h); };
  function path(points, color, width, fill = false) {
    c.beginPath();
    for (const [x,y] of points) c.lineTo(x,y);
    if (fill) { c.fillStyle = color; c.fill(); }
    else { c.lineWidth = width; c.strokeStyle = color; c.stroke(); }
  }
  const gold = '#ffc96b', dark = '#381f38';
  for (const [i, name] of ['Nightjar Radio','Comet Coffee','Moss & Moon'].entries()) {
    c.save(); c.translate(0,i*88);
    rect(0,0,512,84,dark);
    rect(3,3,506,78,gold);
    rect(6,6,500,72,['#193452','#76253c','#155052'][i]);
    rect(8,9,496,3,'#ffffff36');
    c.setLineDash([6,4]);
    for (const y of [10,74]) path([[10,y],[502,y]],'#efad61',1.5);
    c.setLineDash([]);
    for (const x of [26,486]) {
      path([[x-13,42],[x-4,38],[x,23],[x+4,38],[x+13,42],[x+4,46],[x,61],[x-4,46]],gold,0,true);
    }
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = 'bold 61px Georgia, serif';
    c.fillStyle = dark; c.fillText(name,257,47,407);
    c.fillStyle = '#fff4c6'; c.fillText(name,256,44,407);
    c.restore();
  }

  const satin = c.createLinearGradient(0,0,174,0);
  for (const [t,col] of [[0,'#9d6565'],[.08,'#ecc39f'],[.35,'#fffdf6'],[.7,'#fff1db'],[1,'#be8280']]) satin.addColorStop(t,col);
  rect(0,267,175,245,satin);
  for (let x=3;x<172;x+=5) rect(x,268,1,242,'#76615c13');
  c.setLineDash([4,3]);
  for (const x of [8,166]) path([[x,269],[x,508]],'#765055',1.5);
  rect(76,395,58,43,'#e4aa8380');
  path([[76,395],[134,395],[134,438],[76,438],[76,395]],'#764550',2);
  c.setLineDash([]);
  // Folded letter with a vermilion wax seal.
  rect(182,271,150,98,dark); rect(187,276,140,88,'#fff1c1');
  path([[187,362],[253,310],[326,362]],'#da985f',4);
  path([[187,278],[257,336],[326,278]],'#a34d3b',5);
  path([[187,278],[257,330],[326,278]],'white',0,true);
  c.fillStyle = '#da3230'; c.beginPath(); c.arc(257,328,12,0,TAU); c.fill();
  // Paper ribs, arched glazing and the plain dye swatch.
  rect(341,270,164,111,'#ffcd7c');
  for (let y=279;y<378;y+=12) rect(342,y,162,2,'#c16d3d8c');
  for (let x=345;x<505;x+=39) rect(x,270,3,111,'#ad4c2c');
  c.beginPath(); c.arc(236,439,52,Math.PI,TAU);
  c.lineTo(288,508); c.lineTo(184,508); c.closePath();
  c.fillStyle = '#ffe4a0'; c.fill(); c.lineWidth = 9; c.strokeStyle = dark; c.stroke();
  path([[236,387],[236,508]],dark,5); path([[184,439],[288,439]],dark,6);
  for (const x of [199,273]) path([[236,439],[x,402]],dark,4);
  rect(308,396,200,110,'white');
  const map = new THREE.CanvasTexture(sheet);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

// A single batch for the silk, address ribbon and moving paper. The wave
// runs from the lowest lamp up both sides to the windows above the bell.
function festival() {
  const b = new KitBuilder({grid:512, inset:0}), params = [];
  const uniforms = { clock:{value:0}, delivered:{value:0}, still:{value:0}, shop:{value:0}, dusk:{value:0} };
  const mat = new THREE.MeshBasicMaterial({map:paint(), vertexColors:true, side:THREE.DoubleSide, alphaTest:.45});
  function panel(mode, phase, a,b0,c,d, swatch, color, rep, free) {
    b.quad(a,b0,c,d,swatch,color,{rep});
    for (const k of [0,1,2,0,2,3]) params.push(mode,phase,free?.[k] ?? 0);
  }
  mat.customProgramCacheKey = () => 'postlands-paper';
  mat.onBeforeCompile = shader => {
    Object.assign(shader.uniforms,uniforms);
    shader.vertexShader = `
      attribute vec3 role;
      uniform float clock, delivered, still, shop, dusk;
      varying vec3 dye;
    ` + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      float kind = role.x, phase = role.y;
      float wave = smoothstep(phase*.76, phase*.76+.24, delivered);
      float sway = (1.-still)*role.z;
      float wind = sin(clock*3.7+phase*11.);
      dye = vec3(mix(.91,.37,dusk)+.24*delivered);
      if (kind < .5) {
        vMapUv.y -= shop * (88./512.);
        dye = vec3(.94 + .37*wave);
      } else if (kind < 1.5) {
        dye = mix(vec3(.065,.12,.21),vec3(3.8,1.7,.74),wave);
      } else if (kind < 2.5) {
        dye = mix(vec3(.053,1.26,1.52),vec3(3.8,1.4,.26),wave);
      } else if (kind < 3.5) {
        transformed.x += sway*(.35+.22*wind+.69*delivered);
        transformed.y += sway*(.14*wind+.66*delivered);
        transformed.z += sway*(.4*wind+.55*delivered);
      } else if (kind < 4.5) {
        transformed.y += sway*(.12 + .56*delivered)*wind;
        transformed.z += sway*(.19+.78*delivered)*cos(clock*4.+phase*11.);
        dye += .33;
      }
    `);
    shader.fragmentShader = 'varying vec3 dye;\n' + shader.fragmentShader.replace('#include <color_fragment>',
      '#include <color_fragment>\n diffuseColor.rgb *= dye;');
  };
  function finish() {
    const g = b.geometry();
    g.setAttribute('role',new THREE.Float32BufferAttribute(params,3));
    g.computeBoundingSphere(); g.boundingSphere.radius += 2;
    return new THREE.Mesh(g,mat);
  }
  return {panel,finish,uniforms};
}

function rod(b, a, end, r, fabric=brass, sides=5) {
  const start = new THREE.Vector3(...a), finish = new THREE.Vector3(...end);
  const axis = finish.clone().sub(start).normalize();
  const u = new THREE.Vector3(0,0,1);
  if (Math.abs(axis.z)>.93) u.set(0,1,0);
  u.cross(axis).normalize();
  const v = new THREE.Vector3().crossVectors(axis,u);
  const offset = t => u.clone().multiplyScalar(r*Math.cos(t)).addScaledVector(v,r*Math.sin(t));
  for (let i=0;i<sides;i++) {
    const p=offset(TAU*i/sides), q=offset(TAU*(i+1)/sides);
    b.quad(p.clone().add(start),q.clone().add(start),q.add(finish),p.add(finish),fabric);
  }
}

function lathe(b,x,y,z,profile,swatch,sides=10,color) {
  const p = (a,[h,r]) => [x+Math.sin(a)*r,y+h,z+Math.cos(a)*r];
  for (let i=0;i<sides;i++) for (let j=1;j<profile.length;j++) {
    const a=TAU*i/sides, t=TAU*(i+1)/sides, lo=profile[j-1], hi=profile[j];
    b.quad(p(a,lo),p(t,lo),p(t,hi),p(a,hi),swatch,color);
  }
}

function aerostat(b,panel) {
  // Broad scalloped gores. Each seam carries a bridle down to the gondola.
  const profile = [[36,1.8],[37,4.6],[40,8.7],[44,11],[48,11.7],[52,11],[55.5,8.8],[58,5.4],[59.1,1.9],[59.35,0]];
  const p = (i,j) => {
    const [y,r]=profile[j], a=TAU*i/36, k=i%2 ? 1.02 : 1;
    return [1.25*r*k*Math.sin(a),y,r*k*Math.cos(a)];
  };
  for (let i=0;i<36;i++) {
    const index=Math.floor(i/2);
    for (let j=0;j<profile.length-1;j++) {
      const a=p(i,j), d=p(i,j+1);
      const col=index%2 ? cherry : cream;
      const shade = (.51+.49*Math.min(1,j/5))*(.88+.12*Math.cos(i*.174+.9));
      // A few hand repairs on the lower gores. Unpatched silk samples
      // the upper half of the same swatch.
      const u=(i%2)*.5, m=index%5===2?1:index%7===0?.78:.43;
      panel(5,0,a,p(i+1,j),p(i+1,j+1),d,silk,col.map(k=>k*shade),
        [u,j*m/9,u+.5,(j+1)*m/9]);
      if (!(i%2)) rod(b,a,d,.071,brass,4);
      if (j===3 || j===5) rod(b,a,p(i+1,j),.103,brass,5);
    }
    if (!(i%2)) {
      // Knotted gold scallops between the vertical load tapes.
      const a=p(i,5), mid=p(i+1,4), end=p(i+2,5);
      mid[1]+=.83;
      mid[0]*=1.012; mid[2]*=1.012;
      rod(b,a,mid,.089,brass,4);
      rod(b,mid,end,.089,brass,4);
      lathe(b,...mid,[[-.34,0],[0,.22],[.24,0]],brass,6);
    }
    if (i%3===0) {
      const a=i*TAU/36;
      rod(b,p(i,3),[7.9*Math.sin(a),26.62,3.34*Math.cos(a)],.083,wood);
    }
  }
  lathe(b,0,36,0,[[-.1,0],[0,2.2],[.65,2.4],[.84,2.4]],brass,18);
  // The dispatch guild seal sits proud of the silk on both broad faces.
  for (const s of [-1,1]) {
    const front=12.07*s;
    for (let i=0;i<28;i++) {
      const circ=(k,r,z)=>[r*Math.sin(k*TAU/28),47.6+r*Math.cos(k*TAU/28),z];
      const a=circ(i,3.6,front), d=circ(i+1,3.6,front);
      panel(5,0,a,d,[0,47.6,front],[0,47.6,front],plain,[.018,.069,.132]);
      rod(b,a,d,.135,brass,5);
      b.quad(a,d,circ(i+1,3.6,front-1.44*s),circ(i,3.6,front-1.44*s),wood);
    }
    const z=front+.06*s;
    panel(5,0,[-2.32,46.13,z],[2.32,46.13,z],[2.32,49.07,z],[-2.32,49.07,z],letter);
    for (const side of [-1,1]) for (let k=0;k<3;k++) {
      const x=side*(7.4-k*.93), y=48.93-k*1.02;
      panel(5,0,[side*3.42,y-.88,front-.13*s],[x,y+.01,front-1.17*s],
        [x+side*.83,y+.85,front-1.49*s],[side*3.42,y-.14,front-.13*s],silk,[1.3,.88,.31]);
    }
  }
}

function cottage(b,panel) {
  // A clinker-built hull, turned up at each end and trimmed in brass.
  const sections=[[-9.6,1.5,1],[-7.5,.4,3.4],[-5,0,3.9],[5,0,3.9],[7.5,.4,3.4],[9.6,1.5,1]];
  for (let j=1;j<sections.length;j++) {
    const point=([x,y,z],h,s)=>[x,25+y+h,s*z*(.53+.26*h)];
    const left=sections[j-1],right=sections[j];
    for (const s of [-1,1]) {
      for (const h of [0,.35,.83,1.35,1.62]) {
        const end=h+(h===0?.35:h===.35?.48:h===.83?.52:.27);
        b.quad(point(left,h,s),point(right,h,s),point(right,end,s),point(left,end,s),
          h===0||h===1.35?brass:wood);
      }
      rod(b,point(left,1.9,s),point(right,1.9,s),.14,brass);
    }
    for (const h of [0,1.88]) b.quad(point(left,h,-1),point(right,h,-1),point(right,h,1),point(left,h,1),wood);
    for (const end of [left,right]) if (Math.abs(end[0])===9.6)
      b.quad(point(end,0,-1),point(end,0,1),point(end,1.88,1),point(end,1.88,-1),wood);
  }
  b.box(0,29.25,0,11.3,4.8,5.95,plaster,[.8,.72,.72]);
  for (const s of [-1,1]) {
    const z=s*3.55;
    b.quad([-6.35,31.25,z],[6.35,31.25,z],[6.35,34.1,0],[-6.35,34.1,0],tile);
    rod(b,[-6.42,31.22,z],[6.42,31.22,z],.2,wood);
    const x=s*5.65;
    b.quad([x,31.55,-3],[x,31.55,3],[x,34.1,0],[x,34.1,0],plaster);
    for (const t of [-1,1]) rod(b,[s*6.35,31.25,t*3.55],[s*6.35,34.1,0],.14,wood);
    for (const x of [-5.56,-1.87,1.87,5.56]) b.box(x,29.22,3*s,.26,4.76,.27,wood);
    for (const x of [-3.73,0,3.73]) {
      const f=s*3.04;
      panel(1,1,[x-1.1,27.68,f],[x+1.1,27.68,f],[x+1.1,30.71,f],[x-1.1,30.71,f],pane);
      b.box(x,27.68,s*3.18,2.57,.25,.56,wood);
      for(const t of [-1,1]) b.box(x+1.29*t,28.86,s*3.1,.36,2.24,.23,wood,[.42,.88,.85]);
      b.quad([x-1.63,26.72,s*3.56],[x+1.63,26.72,s*3.56],[x+1.63,28.57,s*3.56],[x-1.63,28.57,s*3.56],planter);
    }
    // Projecting dormer over the centre sorting window.
    b.quad([-2,31.25,z],[2,31.25,z],[0,33.36,z],[0,33.36,z],plaster);
    for(const t of [-1,1]) {
      rod(b,[2.14*t,31.19,z],[0,33.5,z],.165,wood);
      b.quad([2.14*t,31.19,z],[0,33.5,z],[0,33.5,s*.74],[2.14*t,31.19,s*.74],tile);
    }
    for (let i=0;i<3;i++) {
      const x=s*(6.29+i*.91), y=27.22+.26*i, z=1.56-i*1.36;
      lathe(b,x,y,z,[[0,.43],[.31,.73],[1.08,.65],[1.48,.21],[1.7,.38],[1.74,0]],plaster,9,i===1?[.89,.63,.45]:cream);
      lathe(b,x,y,z,[[1.39,.33],[1.54,.29]],wood,8);
    }
    for (let i=0;i<4;i++) {
      const x=s*(4.5+i*1.24),y=26.83+.12*i, z=3.91-i*.21;
      b.quad([x-1.62,y-3.1-i%2,z],[x+1.62,y-3.1-i%2,z],[x+1.62,y+.6,z],[x-1.62,y+.6,z],blossom);
    }
    rod(b,[s*8,27.33,0],[s*8,32.7,0],.11,wood);
    rod(b,[s*8,32.58,0],[s*12.1,13.8,0],.083,brass);
    for (let i=0;i<8;i++) {
      const a=i/8, d=a+.092;
      const p=t=>[s*(8+4.1*t),32.58-18.78*t,0];
      const [x,y]=p(a+.046), tip=[x+1.4*s,y-1.3,.34];
      panel(3,i*.11,p(a),p(d),tip,tip,silk,[cherry,teal,cream][i%3],undefined,[0,0,1,1]);
    }
    rod(b,[s*7.5,25.85,1.8],[s*12.81,12,0],.123,wood);
    rod(b,[s*8.26,26.65,2.4],[s*8.26,20.16,1.52],.09,brass);
  }
  rod(b,[-6.6,34.17,0],[6.6,34.17,0],.24,brass);
  b.box(-4.32,33.76,-.85,1,3.4,1.13,[3,1]);
  b.box(-4.32,35.38,-.85,1.32,.36,1.41,tile);
}

function garland(b,panel) {
  const rng=seeded(217), p=(a,r,z)=>[r*Math.sin(a),9+r*Math.cos(a),z];
  const phase=a=>Math.abs(1-2*a/TAU);
  const segments=96;
  for (let i=0;i<segments;i++) {
    const a=TAU*i/segments, d=TAU*(i+1)/segments;
    const tuck=Math.max(0,1-Math.abs(i-48)/6), next=Math.max(0,1-Math.abs(i-47)/6);
    rod(b,p(a,13-.31*tuck,0),p(d,13-.31*next,0),.28-.13*tuck,wood,6);
    rod(b,p(a,13.31-.50*tuck,.02),p(d,13.31-.50*next,.02),.088,brass,4);
    panel(2,phase(a),p(a,12.48,.69),p(d,12.48,.69),p(d,12.92,.69),p(a,12.92,.69),plain);
    // The bottom knot passes directly over the deck. Leave the fringe
    // and hanging lights off this short span between the balustrades.
    if (i>=42 && i<=54) continue;
    if (i%2===0) {
      const [x,y]=p(a,13.33,0), r=rng.range(.79,1.38);
      b.quad([x-r,y-r,.32],[x+r,y-r,.32],[x+r,y+r,.32],[x-r,y+r,.32],planter);
    }
    if (i%6===0) {
      const [x,y]=p(a,13.95,0);
      rod(b,p(a,13.12,0),[x,y+.72,.47],.091,brass);
      lathe(b,x,y,.47,[[-1,0],[-.8,.37],[-.64,.4]],brass,8);
      lathe(b,x,y,.47,[[.63,.42],[.82,.39],[.94,0]],ink,8);
      const sides=8;
      for (let j=0;j<sides;j++) {
        const q=(k,h)=>[x+Math.sin(TAU*k/sides)*(h?.36:.64),y+h*.7,.47+Math.cos(TAU*k/sides)*(h?.36:.64)];
        for(const h of [-1,0]) panel(1,phase(a),q(j,h),q(j+1,h),q(j+1,h+1),q(j,h+1),lamp,
          [1.16,.92,.7],[j/8,(h+1)*.5,(j+1)/8,(h+2)*.5]);
      }
      rod(b,[x,y-.94,.47],[x,y-1.45,.47],.073,[3,2]);
    } else if(i%6===3) {
      const [x,y]=p(a,13.62,0), t=.43*Math.sin(5*a);
      const q=(u,v)=>[x+u*Math.cos(t)-v*Math.sin(t),y+u*Math.sin(t)+v*Math.cos(t),.86];
      rod(b,p(a,13,0),q(-.56,.42),.05,wood,4);
      panel(4,i/96,q(-.76,-.48),q(.76,-.48),q(.76,.48),q(-.76,.48),letter,undefined,undefined,[.23,1,.89,0]);
    }
  }
  // Sewn address sling. Curvature follows the crown, leaving the centre open.
  const point=(u,h)=>[(u-.5)*18.6,20.93-1.42*(2*u-1)**2+h,1.61+.58*Math.sin(u*Math.PI)];
  for(let j=0;j<24;j++) {
    const u=j/24,v=(j+1)/24;
    panel(0,1,point(u,-1.57),point(v,-1.57),point(v,1.57),point(u,1.57),[1,1,510,82],undefined,[u,0,v,1]);
  }
}

export function createPostStop(material) {
  const group = new THREE.Group(), b = new Masonry(), bell = new Masonry();
  const {panel,finish,uniforms} = festival();
  aerostat(b,panel);
  cottage(b,panel);
  garland(b,panel);
  lathe(bell,0,0,0,[[-2.38,0],[-2.26,.27],[-1.89,.24],[-1.87,1.07],[-1.68,1.13],[-1.44,.87],[-.61,.68],[-.3,.4],[-.25,.18],[0,.15]],brass,16);
  const chime=bell.mesh(material,{shadow:false}), hull=b.mesh(material,{shadow:false}), paper=finish();
  chime.position.set(0,25.06,2);
  group.add(hull,paper,chime);
  return {
    group,
    update({time,lit,district,night,calm}) {
      uniforms.clock.value=time;
      uniforms.delivered.value=lit;
      uniforms.shop.value=district;
      uniforms.dusk.value=night;
      uniforms.still.value=calm?1:0;
      chime.rotation.z=calm?0:lit*.59*Math.sin(time*8.6);
    },
    dispose() {
      group.removeFromParent();
      hull.geometry.dispose(); chime.geometry.dispose(); paper.geometry.dispose();
      paper.material.map.dispose(); paper.material.dispose();
    }
  };
}
