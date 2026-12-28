import { white } from './blocks.js';

const bronze=[.32,.20,.12],coal=[.11,.09,.085],ivory=[1,.91,.8];
const brass=[1,.59,.18],red=[.88,.17,.12],blue=[.31,.63,.7];
const tau=2*Math.PI;

// The old station has a drum of tall fanlights, an oxidised gallery and
// a ribbed crown. Its base replaces two plots on the outside of a bend.
export function terminal(b,s,detail,i) {
  const x=s*29.21,n=detail?18:12,h=i===10?33:28;
  b.ring(x,-3.68,0,10.8,10.1,10.8,n,4);
  b.ring(x,6.42,0,10.8,.95,11.9,n,11);
  b.ring(x,7.37,0,11.9,1.32,9.77,n,17);
  const rise=(h-8.69)/4;
  for(let j=0;j<4;j++) {
    const y=8.69+j*rise;
    b.ring(x,y,0,9.66,rise,9.66,n,[0,11,2,5][j]);
    if(j===1||j===3)b.ring(x,y,0,10,.57,10,n,10);
    if(j===1){
      b.ring(x,y+.56,0,9.75,rise-.58,9.75,n,4);
      b.ring(x,y+rise-.6,0,9.74,.72,11.26,n,11);
      b.ring(x,y+rise+.12,0,11.26,.04,9.66,n,17);
      b.ring(x,y+rise+.16,0,11.25,1.68,11.25,n,31);
    }
  }
  b.ring(x,h,0,9.68,1.1,11.48,n,11);
  b.ring(x,h+1.1,0,11.48,.56,11.48,n,17);
  b.ring(x,h+1.66,0,11.48,.05,9.07,n,10);
  b.ring(x,h+1.71,0,11.41,1.44,11.41,n,31);
  b.ring(x,h+1.62,0,9.23,6.33,9.23,n,0);
  b.ring(x,h+7.95,0,9.23,.79,10.13,n,11);
  b.ring(x,h+8.74,0,10.13,1,9.54,n,12);
  const cap=(j,k)=>[x+9.54*Math.cos(j*tau/n)*Math.cos(k),h+9.74+8.5*Math.sin(k),9.54*Math.sin(j*tau/n)*Math.cos(k)];
  for(let j=0;j<n;j++) {
    const a=j*tau/n,dx=Math.cos(a),dz=Math.sin(a);
    for(let k=0;k<4;k++) {
      const t=k*.35,u=t+.35;
      b.face(cap(j,t),cap(j+1,t),cap(j+1,u),cap(j,u),17,j%2?ivory:white);
      if(detail&&!(j%2))b.beam(cap(j,t),cap(j,u),.105,27,brass);
    }
    if(j%2===0){
      b.ring(x+9.24*dx,h+1.69,9.24*dz,.31,6.33,.31,5,11);
      if(detail)b.panel(x+10.91*dx,h+1.69,10.91*dz,2.67,1.9,22,white,a+1.57);
    }
  }
  b.ring(x,h+18.06,0,1.99,.49,2.1,8,17);
  b.ring(x,h+18.55,0,1.8,3.72,1.8,8,0);
  b.ring(x,h+22.27,0,2.47,3.48,.28,8,12);
  b.ring(x,h+25.75,0,.25,3.35,.01,6,27,brass);
  // Twin flanking turrets at the carriage entrance.
  for(const z of [-8.14,8.14]){
    const X=s*22.46;
    b.ring(X,-3.66,z,2.68,11.6,2.68,8,10);
    b.ring(X,7.94,z,2.68,6.39,2.68,8,0);
    b.ring(X,14.33,z,3.16,4.86,.21,8,12);
    b.ring(X,19.19,z,.21,1.95,0,5,27,brass);
  }
}

export function crane(b,s,detail,wharf) {
  const x=s*22,z=-4.6,y=wharf?34.2:23.8;
  const hook=s*(wharf?2.1:14.92);
  b.slab(x,14.02,z,3.3,y-14.02,3.23,10);
  b.slab(x,y-.52,z,4.1,.72,4.16,14);
  b.ring(x,y,z,1.42,1.13,1.42,8,17);
  const top=[x,y+12.41,z], toe=[hook,y+14.37,z+7.32];
  for(const d of [-.71,.71]){
    const foot=[x+d,y+.84,z+d];
    b.beam(foot,top,.33,14);
    b.beam(foot,[x-s*3.49,y+12.9,z+3.6],.27,14);
  }
  const tail=[x+s*4.2,y+11.15,z-4.34];
  b.beam(tail,toe,.37,14);
  b.slab(tail[0],tail[1]-2.55,tail[2],2.35,2.65,2.36,17);
  b.beam(top,[x,y+16,z],.14,14);
  b.beam([x,y+16,z],toe,.053,27,coal);
  b.beam([x,y+16,z],tail,.053,27,coal);
  if(wharf){
    const mid=[x-s*9.82,y+13.42,z+3.65];
    b.beam([x,y+4.17,z],mid,.32,14);
    b.beam([x,y+16,z],mid,.078,27,coal);
    b.beam([x,y+7.17,z],[x-s*13.62,y+13.82,z+5.06],.17,14);
    b.beam([x,y+7.17,z],tail,.18,14);
    b.ring(x,y+16,z,.38,1.62,.02,6,27,brass);
  }
  const knot=[hook,y+8.26,toe[2]];
  b.beam(toe,knot,.062,27,coal);
  b.slab(hook,y+5.34,toe[2],2.22,1.94,2.22,14);
  b.beam([hook-1.08,y+5.39,toe[2]+1.15],[hook+1.08,y+7.2,toe[2]+1.15],.083,27,brass);
  for(const d of [-1,1]){
    b.beam(knot,[hook+d,y+7.24,toe[2]+1],.046,27,coal);
    if(detail)b.beam(knot,[hook+d,y+7.24,toe[2]-1],.046,27,coal);
    b.slab(hook+d*.72,y+5.29,toe[2],.13,2.06,2.32,27,bronze);
  }
}

// A second hillside street runs above the shops, with recessed stair towers.
export function terrace(b,s,i,detail) {
  const h=20+((i*7+(s+1)*2)%13), x=s*47.4;
  b.slab(x,-3.67,0,13,h+3.67,23.94,10,ivory,11,11,false);
  b.slab(x,h,0,15.28,1.14,24,11,white,10);
  b.panel(s*39.86,h+1.15,0,24,1.36,31,white,Math.PI/2);
  for(const k of [-1,1]) {
    const z=k*5.96,levels=1+((i+2*k+4)%3);
    for(let j=0;j<levels;j++)b.slab(x,h+1.12+j*5,z,8,5,10.7,(j+i)%2?2:0,white,-1,5,false);
    const y=h+1.12+5*levels;
    b.hip(x,y,z,9.3,3.16,11.51,.6,7.06,(i+k)%3?12:13);
    if(detail)b.panel(s*41.72,h+1.11,z,7.32,6.59,21);
    if(k===1&&i%2===0){
      b.ring(x,y,z,1.46,6.4,1.46,7,4);
      b.ring(x,y+6.4,z,1.85,3.62,.12,7,12);
    }
  }
}

export function square(b,s,detail,i){
  const x=s*(i===8?20.36:18.64),y=-3.66,n=detail?16:10;
  b.ring(x,y,0,4.46,.33,4.34,n,10);
  b.ring(x,y+.33,0,3.94,1.02,3.94,n,11);
  b.ring(x,y+1.35,0,4.11,.19,3.71,n,10);
  b.ring(x,y+1.38,0,3.81,.01,0,n,27,blue);
  b.ring(x,y+1.38,0,1.17,2.16,.5,8,11);
  b.ring(x,y+3.54,0,.51,1.06,2.37,n,17);
  b.ring(x,y+4.6,0,2.37,.06,0,n,27,blue);
  b.ring(x,y+4.66,0,.52,1.87,.13,7,27,brass);
  for(let j=0;j<(detail?10:5);j++) {
    const a=j*tau/(detail?10:5),p=(r,h)=>[x+Math.cos(a)*r,y+h,Math.sin(a)*r];
    b.beam(p(2.29,4.65),p(2.75,4.19),.062,28,blue);
    b.beam(p(2.75,4.19),p(3.19,1.39),.058,28,blue);
  }
}
export function stairs(b,s,detail) {
  const n=detail?18:10;
  for(let j=0;j<n;j++){
    const x=s*(14.41+(j+.5)*10/n), y=-3.66+(j+1)*6/n;
    b.slab(x,-3.68,0,10/n,y+3.68,6.76,10,ivory,11,10,false);
  }
  for(const k of [-1,1]){
    b.beam([s*14.3,-3.41,k*3.54],[s*24.57,2.78,k*3.54],.31,11);
    b.beam([s*14.3,-2.12,k*3.54],[s*24.57,4.06,k*3.54],.098,14);
    for(let j=0;j<=4;j++)b.slab(s*(14.36+j*2.53),-3.66+j*1.5,k*3.54,.26,1.64,.26,17);
    b.slab(s*21,-3.66,k*6.65,8.2,2.39,5.66,10);
    b.panel(s*17.44,-1.45,k*6.54,5.5,4.45,21);
  }
  b.slab(s*26,-3.67,0,3.22,6.05,8.03,10);
  b.panel(s*24.49,2.37,0,7.25,6.63,4,white,Math.PI/2);
  b.slab(s*26.93,2.33,0,4.76,6.87,8.19,11);
  b.hip(s*26.93,9.2,0,6,2.11,9.24,.34,6,12);
}

// Small fruit stand, with a linen runner thrown over a slatted crate.
export function produce(b,s,z,detail){
  const x=s*14.72,y=-3.66;
  b.slab(x,y,z,1.58,1.16,2.48,14);
  b.slab(x,y+.5,z,1.63,.77,.98,16,red);
  b.slab(x,y+1.24,z,1.65,.18,2.58,14);
  b.panel(x,y+1.22,z+1.27,1.59,.96,24);
  b.panel(s*13.88,y+1.19,z,2.48,1,24,white,Math.PI/2);
  const Z=z+2.04,n=detail?9:6;
  // Loose awning across the counter, with a valance and a rolled side curtain.
  if(z<-2) {
    const a=z-1.34,c=z+1.37;
    for(const t of [a,c]) {
      b.slab(s*17.51,y,t,.13,6.32,.14,14);
      b.slab(s*13.96,y,t,.11,4.84,.12,14);
      b.beam([s*17.51,2.62,t],[s*13.93,1.15,t],.087,14);
    }
    b.face([s*13.85,1.21,a],[s*13.85,1.21,c],[s*17.61,2.69,c],[s*17.61,2.69,a],16,s<0?ivory:[.95,.59,.52]);
    b.panel(s*13.85,.75,z,2.71,.49,30,ivory,Math.PI/2);
    b.panel(s*17.4,y+2.05,z,2.67,3.98,15,ivory,Math.PI/2);
  }
  b.ring(x,y,Z,.56,.85,.72,n,14);
  b.ring(x,y+.85,Z,.72,.77,.56,n,14);
  b.ring(x,y+1.62,Z,.56,.01,0,n,14);
  for(const dy of [.22,1.32])b.ring(x,y+dy,Z,.64,.117,.66,n,27,coal);
  if(detail) {
    for(let i=0;i<12;i++){
      const X=x+(i%3-1)*.44,K=z+(Math.floor(i/3)-1.5)*.53;
      const c=[brass,red,[.48,.69,.15]][i%3];
      b.ring(X,y+1.42,K,.17,.26,.257,5,27,c);
      b.ring(X,y+1.68,K,.257,.17,.04,5,27,c);
    }
  }
}
