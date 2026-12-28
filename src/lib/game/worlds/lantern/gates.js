// Sections are 24 m long. The market loggia is three bays deep, with
// the main barrel vault over its far bay. No arch springs inside the lane.
import { white } from './blocks.js';

const gold=[1,.61,.21],iron=[.082,.06,.065],umber=[.62,.48,.43];
const cream=[1,.91,.79],coral=[1,.27,.21],wine=[.74,.09,.066];

function carriageLight(b,s,z,detail) {
  const x=s*15.19, arm=s*14.3, h=10.48;
  b.slab(x,h-.84,z+.08,.45,1.64,.25,27,iron);
  b.beam([x,h,z],[arm,h,z+2.36],.136,27,iron);
  b.beam([x,h-.83,z],[arm,h,z+1.87],.106,27,iron);

  const X=s*15.29,Z=z+2.28;
  b.beam([arm,h,z+2.28],[X,h,z+2.28],.126,27,iron);
  b.beam([X,h,z+2.28],[X,h-1.14,z+2.28],.095,27,iron);
  b.ring(X,h-.88,Z,.18,.16,.18,6,27,gold);
  // Painted glass panels set in a tapered, dark bronze cage.
  const n=detail?6:4, r=1.26;
  b.ring(X,5.18,Z,.17,.51,.92,n,17,umber);
  b.ring(X,5.68,Z,1.03,.19,1.04,n,27,iron);
  b.ring(X,5.86,Z,.88,2.55,r,n,16,[3.5,.067,.023]);
  b.ring(X,8.4,Z,1.36,.21,1.36,n,27,iron);
  b.ring(X,8.61,Z,1.36,.69,.36,n,17,umber);
  b.ring(X,9.29,Z,.33,.26,.14,n,27,gold);
  if(detail) for(let j=0;j<n;j++) {
    const a=2*Math.PI*j/n,dx=Math.sin(a),dz=Math.cos(a);
    b.beam([X+.89*dx,5.83,Z+.89*dz],[X+r*dx,8.47,Z+r*dz],.072,27,iron);
  }
  b.ring(X,5.63,Z,1.04,.09,1.04,n,27,gold);
  b.ring(X,8.47,Z,1.37,.08,1.37,n,27,gold);
  b.ring(X,4.84,Z,.085,.43,.27,n,17);
}

function pier(b,s,z,wood,detail,light) {
  const x=s*16.06;
  for(let j=0;j<6;j++)
    b.slab(x,-3.68+j*5.88,z,3.98,5.88,3.55,wood?14:10,white,j===5?11:-1,wood?14:10,false);
  for(const y of [-3.64,-2.5,10.74,20.51,30.38]) {
    b.slab(x,y,z,4.39,y===-3.64?1.16:.49,3.95,wood?14:10,cream);
  }
  for(const y of [1.1,13.04,22.27]) {
    b.panel(x,y,z+1.81,3.33,6.36,wood?6:4);
    b.slab(x,y-.16,z+1.91,3.41,.22,.44,11);
    b.panel(s*14.014,y,z,3.05,6.28,wood?1:0,white,Math.PI/2);
  }
  if(detail) for(const d of [-1,1]) {
    b.slab(x+d*1.72,-2.18,z+1.81,.4,32.57,.26,wood?14:10,cream);
    b.beam([s*14.08,25.38,z],[s*14.08,30.61,z+d*4.65],.22,14);
  }
  if(light)carriageLight(b,s,z+1.89,detail);
}

// Lateral arches are hollow on the street side. Full-height shops, the red
// tram and the trading counters remain visible through the openings.
function loggia(b,s,detail) {
  const count=detail?14:8;
  const arch=(j,x,v)=>[s*x,10.96+v+(8.57+v)*Math.sin(j*Math.PI/count),10.22*Math.cos(j*Math.PI/count)];
  for(let j=0;j<count;j++) {
    const a=arch(j,13.98,0),c=arch(j+1,13.98,0);
    const u=arch(j,13.98,1.05),v=arch(j+1,13.98,1.05);
    b.face(a,c,v,u,11,j%2?cream:white);
    b.face(a,arch(j,18,0),arch(j+1,18,0),c,10,umber);
    if(detail)b.beam(a,u,.025,27,iron);
    b.face(u,v,[v[0],21,v[2]],[u[0],21,u[2]],10);
  }
  b.slab(s*16,20.98,0,4.31,.61,24,11);
  for(let j=-1;j<=1;j++) {
    b.panel(s*14.01,21.59,j*7.99,8,8.96,j===0?5:0,cream,Math.PI/2);
    b.panel(s*13.92,21.6,j*7.99,8,1.62,31,white,Math.PI/2);
    if(detail)b.panel(s*13.84,21.77,j*7.99,5.46,1.47,22,white,Math.PI/2);
  }
  b.slab(s*15.99,30.52,0,4.43,.59,24,14);
  b.hip(s*15.99,31.1,0,4.68,1.66,24,1.12,23.98,12);
}

function garland(b,z,y,detail) {
  const at=u=>[1.536*u,y+.044*u*u,z];
  for(let j=-9;j<9;j++){
    const tip=at(j+.5);tip[1]-=1.63;
    const a=at(j),c=at(j+1);
    b.face(a,c,[c[0],c[1]-.09,z],[a[0],a[1]-.09,z],14);
    b.face(at(j+.04),at(j+.96),tip,tip,16,[cream,coral,white,gold,wine][(j+10)%5]);
    if(detail&&(j+9)%4===0)b.panel(a[0],a[1]-2.07,z+.09,1.18,2.07,18);
  }
}

function vault(b,z,depth,rail,detail) {
  const count=detail?28:14, h=rail?3.48:6.33, top=32.99+h;
  const pt=(j,d,r=0)=>{
    const a=Math.PI*j/count;
    return [(14.22+r)*Math.cos(a),31.35+(h+r)*Math.sin(a),z+d];
  };
  for(let j=0;j<count;j++) {
    const a=pt(j,0),c=pt(j+1,0),u=pt(j,0,1.48),v=pt(j+1,0,1.48);
    b.face(a,c,v,u,11,j%2?cream:[.85,.76,.7]);
    b.face(u,v,[v[0],top,v[2]],[u[0],top,u[2]],10);
    b.face(a,pt(j,-depth),pt(j+1,-depth),c,rail?10:14,umber);
    if(!rail&&detail)b.beam(a,pt(j,-depth),.105,14,umber);
    b.face(pt(j,-depth),pt(j+1,-depth),[c[0],top,z-depth],[a[0],top,z-depth],10);
    if(detail){
      b.beam(a,u,.032,27,iron);
      for(const k of [0.13,.52,.95])b.beam(pt(j,-depth*k),pt(j+1,-depth*k),.178,14);
    }
  }
  b.slab(0,top,z-depth*.5,35.87,.57,depth+.43,11);
  for(let j=-2;j<=2;j++)b.panel(j*6.94,top+.57,z+.19,6.94,1.51,31);
  if(rail){
    b.slab(0,top+.53,z-depth*.5,35.8,.35,3.97,17);
    for(const x of [-10.4,0,10.4]){
      b.slab(x,top+.89,z-depth*.5,10.26,3.37,3.62,8,white,17,7);
      b.hip(x,top+4.26,z-depth*.5,10.32,.49,3.75,9.64,2.38,17);
    }
    for(const x of [-16.9,16.9])b.slab(x,top+.45,z-depth*.5,.16,6.01,.16,27,iron);
    b.slab(0,top+6.34,z-depth*.5,33.93,.085,.085,27,iron);
  }else{
    b.slab(0,top+.48,z-depth*.5,35.24,4.63,depth,4,cream,14,5);
    b.hip(0,top+5.1,z-depth*.5,36.69,3.52,depth+1,30,.33,12);
    b.slab(0,top+8.52,z-depth*.5,30.58,.38,.52,14);
  }
  for(const s of [-1,1])b.slab(s*16.12,31.01,z-depth/2,4.32,top-30.97,depth,10);
  garland(b,z+.19,32.63,detail);
}

export function crossing(b,i,detail) {
  if(i>=5&&i<=7) {
    for(const s of [-1,1]) {
      loggia(b,s,detail);
      pier(b,s,12,false,detail,i===6);
      if(i===7)pier(b,s,-12,false,detail,false);
    }
    if(i===7)vault(b,7,11,false,detail);
  } else if(i===1){
    for(const s of [-1,1])pier(b,s,0,false,detail,true);
    vault(b,2.19,4.38,true,detail);
  } else if(i===11) {
    for(const s of [-1,1]){
      for(const z of [-9,9])pier(b,s,z,true,detail,z===9);
      b.slab(s*16,30.87,0,4.5,4.18,21.6,6,white,14,14);
      for(const h of [10.88,21.2]) {
        b.slab(s*16,h,0,4.4,.61,18,14);
        b.panel(s*13.89,h+.61,0,17.9,1.47,31,white,Math.PI/2);
      }
    }
    for(const z of [-9,-3,3,9]){
      b.slab(0,31.32,z,35.6,1.15,.65,14);
      for(const s of [-1,1])b.beam([s*15,32.41,z],[0,38.28,z],.35,14);
    }
    b.hip(0,32.22,0,37.82,6.31,23.72,.46,22.7,13);
    b.slab(0,38.39,0,.75,.63,23.21,17);
    garland(b,9.38,32.67,detail);
  }
}
