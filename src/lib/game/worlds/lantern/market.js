import { terminal, crane, terrace, square, stairs, produce } from './quays.js';
import { crossing } from './gates.js';
import { seeded } from '../kit.js';
import { white } from './blocks.js';

const ink=[.115,.087,.105],iron=[.05,.19,.2],gold=[1,.59,.19],cream=[1,.94,.83],pink=[1,.59,.57],aqua=[.26,.73,.79];
const rose=[.85,.13,.105],ash=[.8,.77,.84];
const roof=[12,13,12,17,12];

function street(b) {
  const edge=(x,y,X,Y,t,len,col)=>{
    for(let i=0;i<12;i++) {
      const z=12-2*i,v=(i%len)/len;
      b.face([x,y,z],[X,Y,z],[X,Y,z-2],[x,y,z-2],t,col,0,v,1,v+1/len);
    }
  };
  edge(-9,-4,9,-4,35,6,white);
  for(const s of [-1,1]) {
    edge(s*9,-4,s*9.62,-4,10,2,white);
    edge(s*9.62,-4,s*13.25,-4,9,3,ash);
    edge(s*13.25,-4,s*13.61,-4,32,1,white);
    edge(s*13.61,-4,s*13.61,-3.66,10,1,ash);
    edge(s*13.61,-3.66,s*14.21,-3.66,10,1,white);
    edge(s*14.21,-3.66,s*24,-3.66,9,4,white);
    edge(s*24,-3.66,s*55,-3.66,10,6,ash);
  }
}

function lamp(b,x,y,z,h,t=18,tint=white) {
  b.panel(x,y,z,h*(t===18?.57:.66),h,t,tint);
  b.panel(x,y,z,h*.5,h,t,tint,Math.PI/2);
}

function tree(b,x,y,z,h,detail) {
  b.ring(x,y,z,.3,h*.72,.14,5,14);
  for(let i=0;i<(detail?4:2);i++) {
    const a=i*1.4;
    b.panel(x+.29*Math.sin(a),y+.39*h+.48*Math.sin(i*4),z+.75*Math.cos(a),Math.min(h*.85,5.46+.9*Math.abs(Math.sin(a))),h*.72,21,white,a);
  }
}
function stall(b,s,z,w,i,detail) {
  const x=s*16.1, a=z-w/2,c=z+w/2,t=i%4<2?16:15;
  const color=[white,pink,cream,white,[.55,.75,1],white][i%6];
  const h=.31+.29*(i%4), peak=h+1.34,inner=s*13.94,outer=s*18.38;
  for(const p of [a+.18,c-.18]) {
    b.slab(s*14.28,-3.66,p,.15,h+3.76,.16,14);
    if(detail)b.slab(s*17.87,-3.66,p,.19,h+3.76,.19,14);
    b.beam([s*14.18,h,p],[x,peak,p],.1,14);
    if(detail)b.beam([s*14.27,h-1.1,p],[s*15.53,h+.64,p],.075,14);
  }
  for(const k of [inner,outer]) {
    b.face([k,h,a],[k,h,c],[x,peak,c],[x,peak,a],t,color);
    b.face([k,h-.43,a],[k,h-.43,c],[k,h,c],[k,h,a],30,color);
  }
  b.face([inner,h,c],[outer,h,c],[x,peak,c],[x,peak,c],t,color);
  b.slab(x,peak,z,.13,.11,w+.24,14);
  if(i%4===0) {
    b.panel(s*14.42,h-1.55,c-.84,1.34,1.48,16,i%8?pink:aqua,Math.PI/2);
    b.panel(s*14.41,h-1.34,c-1.97,.83,1.35,16,cream,Math.PI/2);
  }
  b.slab(x,-3.66,z,2.26,1.07,w-.44,14,white,14,14,false);
  if(i%4===1) {
    b.panel(s*15.04,-3.66,z,w-.42,h+3.55,3,white,Math.PI/2);
    b.panel(s*14.65,-2.59,z,w*.78,1.52,22,white,Math.PI/2);
  } else if(i%4===2) {
    b.slab(s*15.42,-2.61,z,1,.44,w-.6,14);
    b.panel(s*14.78,-2.19,z,w-.42,1.48,22,white,Math.PI/2);
    for(const k of (detail?[-1,0,1]:[0]))lamp(b,s*14.6,h-1.32,z+k*w*.28,1.33,k?18:19);
  } else b.panel(s*14.87,-3.66,z,w-.38,1.94,24,[white,[.95,.66,.45],[.69,.9,.71]][i%3],Math.PI/2);
  if(i%4===1)b.panel(x,-3.66,c-.14,2.66,h+3.52,3);
  else if(i%4===2)b.panel(x,-2.62,c-.09,2.7,1.64,22);
  else b.panel(x,-3.66,c-.14,2.65,1.94,24);
  if(detail&&i%2===0) {
    b.ring(s*14.65,-3.66,c+.33,.49,1.16,.49,8,14);
    for(const h of [-3.53,-2.76])b.ring(s*14.65,h,c+.33,.51,.1,.51,8,27,ink);
    b.ring(s*14.65,-2.51,c+.33,.5,.04,0,8,14);
  }
  if(i%6===1){
    b.beam([s*14.29,h-.28,c-.18],[s*14.29,h-.28,c+.95],.062,14);
    b.panel(s*14.97,h-1.84,c+.64,2.06,1.64,26);
  }
  else lamp(b,s*14.43,h-1.47,c-.17,1.45,i%2?18:19);
}

// Springing piers and wedge-shaped voussoirs. The opening and the intrados
// are real geometry so shadows and views down the side streets agree.
function arcade(b,s,z,detail) {
  const x=s*18.9,X=s*24.1,spring=.29,r=4.91,h=6.5;
  const n=detail?12:8;
  for(let k=0;k<n;k++) {
    const a=Math.PI*k/n, c=Math.PI*(k+1)/n;
    const p=(v,R,j=x)=>[j,spring+R*Math.sin(v),z+R*Math.cos(v)];
    const edge=v=>[x,h,z+5.59*Math.cos(v)];
    b.face(p(a,r),p(c,r),p(c,5.59),p(a,5.59),11,k%2?cream:ash);
    b.face(p(a,5.59),p(c,5.59),edge(c),edge(a),10);
    b.face(p(a,r),p(a,r,X),p(c,r,X),p(c,r),10,[.68,.62,.63]);
  }
  b.slab(s*21.5,-3.67,z+6,5.2,spring+3.67,2.18,10,white,10,10,false);
  b.slab(s*21.67,spring,z+6,5.47,h-spring,.82,10,white,10,10,false);
  for(const y of [-3.65,-.11])b.slab(s*21.47,y,z+6,5.78,.46,2.59,11);
  b.slab(s*21.46,h,z,6.23,.52,12,10,white,10,11);
  b.panel(s*18.39,h+.52,z,12,1.24,31,white,Math.PI/2);
  for (const x of [20.6,22.34])b.slab(s*x,h+.52,z,.14,.1,12,27,ink);
  b.panel(s*24.2,-3.66,z,9.72,9.46,4,ash,Math.PI/2);
  b.slab(s*19,5.14,z,.076,.22,.076,27,ink);
  lamp(b,s*19,3.15,z,2.03,19,[.04,2.6,3.5]);
}

function station(b,s,z) {
  const x=s*18.66;
  for(const k of [-5.82,0,5.82]) {
    b.slab(x,7,z+k,.18,5.98,.18,27,iron);
    for(const dir of [-1,1])b.beam([x,11.24,z+k],[x,12.82,z+k+dir*1.68],.07,27,iron);
    b.beam([x,11.5,z+k],[s*21,13.52,z+k],.085,27,iron);
    b.slab(x,7,z+k,.36,.75,.36,17);
  }
  for(let j=0;j<6;j++) {
    const a=Math.PI*j/6,c=Math.PI*(j+1)/6;
    const p=(u,l)=>[s*(21.68+3.62*Math.cos(u)),12.8+1.54*Math.sin(u),z+l];
    b.face(p(a,-6),p(a,6),p(c,6),p(c,-6),16,j%2?[.22,.54,.61]:[.34,.68,.74]);
    b.beam(p(a,-6),p(a,6),.055,27,iron);
    b.beam(p(a,5.98),p(c,5.98),.1,27,iron);
  }
  b.slab(x,12.76,z,.36,.26,12,27,iron);
  lamp(b,x,11.19,z+2.67,1.62,19,[.03,2,3.2]);
}
export function tram(b,x,y,z) {
  b.slab(x,y,z,2.78,.49,10.66,27,ink);
  b.slab(x,y+.49,z,3.21,3.36,11.25,7,[1.35,.97,.83],12,8);
  b.slab(x,y+.54,z,3.29,.87,11.33,27,[.61,.038,.028]);
  b.slab(x,y+1.35,z,3.32,.093,11.39,27,gold);
  b.slab(x,y+3.67,z,3.28,.16,11.37,27,rose);
  b.panel(x,y+.49,z+5.71,3.17,3.36,8);
  b.hip(x,y+3.85,z,3.42,.48,11.62,2.62,10.7,17);
  b.slab(x,y+4.3,z,2.64,.12,10.7,17);
  for(const u of [-4,4])b.slab(x,y+.25,z+u,3.23,.26,.29,27,gold);
}
function home(b,s,z,depth,front,floors,style,detail) {
  const w=8.4+style%3,x=s*(front+w/2),eave=roof[style%5],timber=style%3===1;
  const stone=style%2?11:10, t=timber?14:stone;
  let y=-3.69;
  const facade=[0,1,2,5,6,0,2,1,5];
  for(let k=0;k<floors;k++) {
    const h=k===0?6.35:4.65+(style%3)*.32;
    const window=k===0?(timber||style%2?3:4):facade[(style+Math.floor(k/2)*3)%9];
    const wall=k===0?stone:window;
    b.slab(x,y,z,w,h,depth,wall,white,-1, k===0?window:(style%2?2:0),false);
    if(k===0)b.panel(s*(front-.06),y,z,depth-.28,h,window,white,Math.PI/2);
    if(k>0&&(k+style)%3===1) {
      const p=s*(front-.72);
      b.slab(p,y,z,1.62,.33,depth+.32,t);
      b.panel(s*(front-1.49),y+.31,z,depth,1.32,31,white,Math.PI/2);
      b.panel(s*(front-1.54),y+.41,z+.36,depth*.65,1.43,22,white,Math.PI/2);
      if(detail)for(const d of [-.36,.36])b.beam([s*front,y-1.43,z+d*depth],[s*(front-1.44),y,z+d*depth],.13,14);
    }
    y+=h;
    if(timber||k===floors-1||k===0) {
      b.slab(x,y-.35,z,w+2.76,.37,depth+.8,14);
      if(k!==floors-1)b.hip(x,y,z,w+2.78,.83,depth+.82,w-.08,depth-.08,eave);
    } else b.slab(x,y-.23,z,w+.52,.23,depth+.18,11,white,11,11,false);
  }
  b.hip(x,y,z,w+2.92,2.7,depth+1.02,.17,depth*.69,eave);
  b.slab(x,y+2.59,z,.5,.35,depth*.78,eave);
  if(style%3===0)b.slab(x+s*2.26,y+.46,z-2,1.35,3.27,1.46,10,white,17);
  if(front<23) {
    if(style%3!==1){
      const X=s*(front-1.03);
      b.slab(X,2.7,z,1.93,.22,depth+.55,14);
      b.face([s*(front-2.19),2.92,z-depth/2],[s*(front-2.19),2.92,z+depth/2],[s*(front-.07),4.01,z+depth/2],[s*(front-.07),4.01,z-depth/2],12);
      for(const a of [-1,1])b.beam([s*front,1.33,z+a*depth*.435],[s*(front-1.89),2.71,z+a*depth*.435],.14,14);
    }
    const edge=s*(front-2.66);
    b.beam([s*front,6,z+depth*.39],[edge,6,z+depth*.39],.1,27,ink);
    b.beam([s*front,4.65,z+depth*.39],[edge,6,z+depth*.39],.08,27,ink);
    if(style%3!==1 && style!==15 && style!==16)lamp(b,edge,3,z+depth*.39,3.05,style%2?18:19);
    else b.panel(edge,3.7,z+depth*.39,1.85,2.28,15);
    if(style%8===2)b.panel(s*(front-1.19),8,z+depth*.44,2.46,2.35,25,white,s===1?Math.PI:0);
  }
}

function dome(b,x,y,z,r,t,detail) {
  const n=detail?12:8;
  for(let j=-4;j<y-.01;j+=5.7) {
    const h=Math.min(5.7,y-j);
    b.ring(x,j,z,r,h,r,n,j<1||h<3?11:(t===17?5:0));
    if(h>3)b.ring(x,j,z,r+.18,.36,r+.18,n,11);
  }
  b.ring(x,y,z,r,.65,r+.54,n,11);
  b.ring(x,y+.65,z,r+.36,4.4,r+.36,n,0);
  b.ring(x,y+5,z,r+.36,.6,r+1.16,n,11);
  b.ring(x,y+5.6,z,r+1.21,1.58,r*.91,n,t);
  b.ring(x,y+7.18,z,r*.91,r*.42,r*.67,n,t);
  b.ring(x,y+7.18+r*.42,z,r*.67,r*.27,.8,n,t);
  const h=y+7.18+r*.69;
  b.ring(x,h,z,.83,2.88,.83,6,4);
  b.ring(x,h+2.88,z,1.23,3,0,6,17);
  b.ring(x,h+5.5,z,.14,2.4,0,4,27,gold);
}
function flags(b,z,h,i) {
  const yarn=u=>[u,h+.009*u*u,z+.16*u];
  for(const side of [-1,1]) {
    const x=18.4*side,Y=yarn(x)[1],Z=yarn(x)[2];
    b.slab(x,12.15,Z,.28,Y-11.66,.28,17);
    b.beam([x,15.54,Z],[side*20.25,15.54,Z],.18,17);
    b.beam([x,13.79,Z],[side*20.25,15.54,Z],.18,17);
    b.slab(x,6.22,Z,.27,5.93,.28,17);
    b.slab(x,-3.66,Z,.3,9.9,.3,17);
    b.panel(x,8.24,Z+.19,1.72,5.46,16,rose);
    b.panel(x,9.61,Z+.23,1.59,1.71,26);
    b.beam([x,8,Z],[side*14.1,8,Z],.13,14);
    b.beam([x,6.12,Z],[side*15.52,8,Z],.11,14);
    lamp(b,side*14.67,4.89,Z,3.18,18);
    b.ring(x,Y+.44,Z,.42,1.33,0,5,27,gold);
    b.panel(x,Y-7,Z,1.69,6.94,16,rose);
  }
  for(let j=-10;j<10;j++) {
    const u=j*1.84,m=u+.92;
    b.beam(yarn(u),yarn(u+1.84),.045,14);
    const p=yarn(m); p[1]-=1.46;
    b.face(yarn(u+.12),yarn(u+1.7),p,p,16,[white,pink,rose,cream,gold][(j+10+i)%5]);
    if(j%4===0) {
      b.beam(yarn(m),p,.036,14);
      lamp(b,m,h+.009*m*m-3.17,p[2],1.82,18);
    }
  }
}
// The exchange has a pair of large carriage lamps. Brackets land on the
// platform rim or on the timber posts behind the first row of counters.
function exchangeLamp(b,s,z,rail) {
  const X=s*18.22, tip=s*15.08, h=9.22;
  b.slab(X,-3.67,z,.37,13.38,.36,14);
  b.slab(X,-3.68,z,.62,1.05,.63,10);
  b.slab(s*16.46,h,z,4.06,.31,.34,14);
  b.beam([X,7.1,z],[s*15.81,h,z],.14,14);
  b.beam([X,8.36,z],[s*16.88,h,z],.085,27,gold);
  b.slab(tip,h-.75,z,.088,.8,.088,27,ink);
  b.ring(X,9.71,z,.32,.84,0,6,17);
  for(const y of [7.32,8.86,9.52])b.slab(X,y,z,.51,.14,.52,17);
  lamp(b,tip,h-4.66,z,3.95,rail?19:18);
}
export function block(b,i,detail) {
  const rng=seeded(i+413);
  street(b);
  const side=i>=8&&i<13?1:-1;
  for(const s of [-1,1]) {
    const rail=s===side;
    const grand=!rail && (i===10||i===2||i===13);
    const garden=!rail && (i===4||i===8||i===12);
    const steps=!rail && (i===0||i===9);
    if(grand){
      b.vertical=true;terminal(b,s,detail,i);b.vertical=false;
    }
    if(garden){
      square(b,s,detail,i);
      for(const z of [-8,8])tree(b,s*17.62,-3.66,z,10,detail);
    }
    if(steps)stairs(b,s,detail);
    if(i===14)exchangeLamp(b,s,-4.68,rail);
    for(let k=0;k<2;k++) {
      const z=k*12-6, j=i*2+k+(s===1?5:0);
      if(rail) {
        arcade(b,s,z,detail);
        if([1,2,5,6,9,12,14].includes(i))station(b,s,z);
      }
      if(grand || steps)continue;
      if(garden){
        home(b,s,z,9.55,26.6,3+(k+i)%2,j,detail);
        continue;
      }
      const plaza=j%7===2;
      const front=(rail?25.95:18.95)+(plaza?3.32:rng.range(.1,1.7));
      const floors=(rail?3:2)+[0,2,0,1,2,0,3][j%7];
      home(b,s,z,plaza?8.23:rng.range(9.3,10.95),front,floors,j,detail);
      const furniture=b.count;
      if(i===1) { stall(b,s,z+Math.sign(z)*1.1,5.14,j,detail); }
      else if(i>=5&&i<=7){
        if(i===6&&k===1)tree(b,s*16.91,-3.66,z,7.17,detail);
        else if(i===5 && k===0){
          stall(b,s,-7.16,5.18,j-1,detail);
          produce(b,s,-3.14,detail);
        } else stall(b,s,z,6.28,j,detail);

        if(i===6&&k===0)produce(b,s,-1.36,detail);
      }
      else if(i===11)stall(b,s,z*.51,4.76,j,detail);
      else if(plaza || j%6===0)tree(b,s*16.74,-3.66,z,plaza?11:8,detail);
      else {
        stall(b,s,z+2.42,rng.range(4.63,5.57),j,detail);
        if(j%4!==3)stall(b,s,z-3.2,4.55,j+3,detail);
        else {
          b.slab(s*15,-3,z-3.4,1,.22,3.2,14);
          for(const p of [-1.1,1.1])b.slab(s*15,-3.66,z-3.4+p,.83,.66,.23,17);
        }
      }
      // The six obstacles repeat every 288 m against a 360 m street.
      // Reserve kerb pockets for bridge feet (z=-6) and span posts (z=0)
      // at the possible alignments, keeping the back edge of each stall fixed.
      if((i%3===0&&k===0)||(i%3===2&&!(i===5||i===11))) {
        const gap=i%3===0?1.85:1.62;
        for(let j=furniture*3;j<b.count*3;j+=3) {
          const offset=Math.max(0,18.43-Math.abs(b.p[j]));
          b.p[j]+=s*gap*offset/4.68;
        }
      }
    }
    if(rail && (i===9||i===4)){
      b.slab(s*22,7.03,-4.6,4.32,7.06,4.28,6);
      crane(b,s,detail,i===9);
    }
    b.vertical=true;
    if(grand||steps||i%3===0||i===7||i===11||i===14) {
      terrace(b,s,i,detail);
      b.vertical=false;
      continue;
    }
    const x=s*(rail?46:40);
    dome(b,x,14+rng()*16,i%2?-4:4,i%3===1?3.48:i%3===2?5.15:7.35,roof[(i+(s+1))%5],detail);
    if(detail||i%2){
      const h=rng.range(17,28),X=s*50,Z=i%2?8:-8;
      b.slab(X,-4,Z,8,h,8,11,white,10,11,false);
      b.slab(X,h-4,Z,8,5.1,8,0,white,10,5,false);
      b.hip(X,h+1.1,Z,9,3.5,9,2.3,2.3,12);
      b.ring(X,h+4.6,Z,1.16,6,.09,6,17);
    }
    b.vertical=false;
  }
  crossing(b,i,detail);
  if(i===3||i===9||i===13)flags(b,1,34.4,i);
}
