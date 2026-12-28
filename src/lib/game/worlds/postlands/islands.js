import * as THREE from 'three';
import { Masonry } from './masonry.js';

const stone = [3,1], stucco = [2,1], iron = [7,6], gilt = [6,6], timber = [2,2], pantile = [0,2],
  rail = [6,5], vine = [4,2,2,2], box = [6,2,2,2], ivory = [1,1,1], shade = [.52,.51,.64];
const tint = [[1,.94,.89],[1,1,1],[1,.91,.73],[.88,1,.92],[1,.80,.74],[1,.98,.92]];
const transform = (x,y,z,angle=0) => new THREE.Matrix4().makeRotationY(angle).setPosition(x,y,z);
function card(k,x,y,z,w,h,t,c=ivory) {
  k.quad([x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z],t,c);
}

// Flared rings cut back in steps. Each spur grows out of the shelf above it.
function ring(k,x,y,z,r,h,end,t,c=ivory,n=8,depth=1) {
  const pt = (i,r,y) => [x+Math.sin(Math.PI*2*i/n)*r,y,z+Math.cos(Math.PI*2*i/n)*r*depth];
  for(let i=0;i<n;i++) k.quad(pt(i,end,y-h),pt(i+1,end,y-h),pt(i+1,r,y),pt(i,r,y),t,c);
}
function shelf(k,r,lean,far) {
  const core=r*(.32+.045*(lean%3)), length=r*(.77+.24*(lean%4));
  ring(k,0,.01,0,.01,.01,r,stone,ivory,10);
  ring(k,0,0,0,r,.43,r,stucco,ivory,10);
  ring(k,0,-.43,0,r,.39,r*.93,timber,shade,10);
  ring(k,0,-.82,0,r*.93,2.9,r*.62,stone,[.63,.63,.76],10);
  ring(k,0,-3.72,0,r*.62,3.2,core,stone,shade,10);
  ring(k,0,-6.92,0,core,length*.58,core*.81,stone,[.65,.62,.67],10);
  ring(k,0,-6.92-length*.58,0,core*.84,.72,core*.61,stucco,shade,10);
  ring(k,0,-7.64-length*.58,0,core*.61,length*.66,.04,stone,[.42,.44,.6],10);
  for(let i=0;i<(far?6:9);i++){
    const a=i*2.4+lean, x=Math.sin(a)*r*.68,z=Math.cos(a)*r*.68;
    const h=r*(.27+.13*((i+lean)%4)),b=r*(.16+.035*(i%3));
    ring(k,x,-.55,z,b,h*.57,b*.71,stone,i%2?shade:[.78,.72,.76],5);
    ring(k,x,-.55-h*.57,z,b*.71,h*.73,.035,stone,shade,5);
    if(!far) ring(k,x,-.55,z,b*1.1,.49,b,stucco,ivory,5);
  }
}
function roof(k,w,d,y,h,hip,far){
  const a=w/2+.38,b=d/2+.36,r=hip?.04:b;
  for(const s of [-1,1]){
    k.quad([s*a,y,s*b],[s*a,y,-s*b],[0,y+h,-s*r],[0,y+h,s*r],pantile,s===1?ivory:[.87,.8,.77]);
    k.quad([-s*a,y,s*b],[s*a,y,s*b],[0,y+h,s*r],[0,y+h,s*r],hip?pantile:stucco);
    k.quad([-s*a,y-.23,s*b],[s*a,y-.23,s*b],[s*a,y,s*b],[-s*a,y,s*b],timber);
    k.quad([s*a,y-.23,s*b],[s*a,y-.23,-s*b],[s*a,y,-s*b],[s*a,y,s*b],timber);
  }
  k.quad([-a,y-.22,-b],[a,y-.22,-b],[a,y-.22,b],[-a,y-.22,b],timber,shade);
  if(!hip && !far) k.box(0,y+h,0,.22,.19,d+1,timber);
}
function balcony(k,w,y,flower){
  k.box(0,y-.14,.51,w+.28,.27,1.16,stone);
  card(k,0,y,1.075,w,1.09,rail);
  for(const s of [-1,1]){
    const x=s*w/2;
    k.quad([x,y,0],[x,y,1.08],[x,y+1.08,1.08],[x,y+1.08,0],rail);
    k.quad([x*.81,y-1.33,0],[x*.81,y-.26,.96],[x*.81,y-.26,0],[x*.81,y-.26,0],stone);
  }
  if(flower) card(k,-w*.21,y+.05,1.12,w*.58,1.42,box);
}
function residence(k,w,d,n,s,far,feature,garden){
  const y=n*3.62, paint=tint[s%6], cap=s%3===0;
  for(let f=0;f<4;f++){
    const span=f%2?d:w;
    k.at(new THREE.Matrix4().makeRotationY(f*Math.PI/2).multiply(transform(0,0,(f%2?w:d)/2)),()=>{
      const columns=span>6.7?2:1;
      for(let j=0;j<n;j++){
        const base=j*3.62, row=(s+(f%3)*2+(j===n-1&&n>2?1:0))%4;
        for(let a=0;a<columns;a++){
          const t=j===0&&f!==2?[(s+f)%2,1]:[row,0];
          // Inset face behind a projecting pair of splayed bay lights.
          if(!far && feature===1 && j===1 && f===0 && columns===1){
            const end=span*.34;
            card(k,0,base,.69,end*2,3.62,t,paint);
            for(let side of [-1,1]) k.quad([side*end,base,.69],[side*span/2,base,0],[side*span/2,base+3.62,0],[side*end,base+3.62,.69],stucco,paint);
            k.box(0,base,.29,span,.25,.97,stone);
            k.box(0,base+3.58,.31,span,.21,.99,timber);
          } else card(k,span*((a+.5)/columns-.5),base,0,span/columns,3.62,t,paint);
        }
      }
      if(far || f===2) return;
      if(f===0 || (s+f)%3===0) balcony(k,span*.86,3.68,!!(s%2));
      if((s+f)%4===1){
        k.quad([-span*.48,2.63,1.49],[span*.48,2.63,1.49],[span*.48,3.48,.01],[-span*.48,3.48,.01],[7,5]);
        card(k,0,2.35,1.48,.96*span,.29,[7,5]);
      }
      if(f===0 && feature===2){
        const sign=s===12?1:s%2?0:1;
        k.box(0,1.81,.17,2.23,2.23,.31,timber);
        card(k,0,.73,.34,2.16,2.16,[sign,3]);
      }
      if(f===3 && feature!==1){
        const x=span*.39;
        k.box(x,2.85,.36,.09,.13,.79,iron);
        k.box(x,2.58,.63,.085,.54,.09,iron);
        k.box(x,2.23,.63,.39,.62,.39,[7,4],[1,.52,.13]);
        k.box(x,2.54,.63,.55,.09,.55,timber);
        k.box(x,1.91,.63,.48,.09,.48,timber);
      }
      if((s+f)%4===0) card(k,-span*.23,-3.8,.09,span*.5,4.36,vine);
      if(f===0 && n>2) card(k,.46*span,0,.03,.17,y,stone);
    });
  }
  k.box(0,.09,0,w+.38,.24,d+.39,stone);
  if(!far && n>2) k.box(0,y-3.68,0,w+.21,.17,d+.21,stucco);
  if(garden){
    k.box(0,y,0,w+.55,.43,d+.55,stone);
    k.box(0,y+.22,0,w+.23,.12,d+.23,timber);
    for(let face=0;face<4;face++) k.at(transform(0,0,0,face*Math.PI/2),()=>{
      const span=face%2?d:w;
      card(k,0,y+.23,(face%2?w:d)/2,span,1.14,rail);
      if(face!==2) card(k,0,y-.73,(face%2?w:d)/2+.32,span*.79,1.72,vine);
    });
    tree(k,-.47,y+.26,.9,s===15?16:13,s===15,far);
  } else roof(k,w,d,y,cap?1.9:1.25,cap,far);
  if(!far && s%2 && !garden){
    k.box(-w*.28,y+.85,d*.21,.71,2.12,.73,stone);
    k.box(-w*.28,y+1.97,d*.21,.91,.22,.92,timber);
  }
}
function tree(k,x,y,z,w,pine,far){
  const t=pine?[6,0,2,2]:[4,0,2,2];
  for(let i=0;i<(far?2:3);i++) k.at(transform(x,y-.12,z,i*Math.PI/(far?2:3)+.2),()=>{
    card(k,0,0,0,w,w*(pine?.88:.93),t);
  });
}
function mast(k,x,y,z){
  for(let j=0;j<3;j++) k.at(transform(x,y,z,j*Math.PI*2/3),()=>{
    for(let i=0;i<5;i++){
      const a=1.51-.25*i,b=a-.25,h=i*2.3;
      k.quad([-a,h,a*.57],[-a+.16,h,a*.57],[-b+.16,h+2.3,b*.57],[-b,h+2.3,b*.57],iron);
      k.quad([-a,h,a*.57],[a,h,a*.57],[a,h+.15,a*.57],[-a,h+.15,a*.57],iron);
      k.quad([-a,h,a*.57],[-a+.14,h,a*.57],[b,h+2.3,b*.57],[b-.14,h+2.3,b*.57],iron);
    }
  });
  k.box(x,y+12,z,.19,2,.19,iron);
  k.box(x,y+13,z,.5,.57,.5,[7,4],[1,.08,.03]);
}
function dome(k,x,y,z){
  ring(k,x,y+1,z,2.43,1.17,2.43,stone);
  for(let i=0;i<5;i++){
    const a=i*Math.PI/10,b=(i+1)*Math.PI/10;
    ring(k,x,y+1+Math.sin(b)*3,z,Math.cos(b)*2.7,(Math.sin(b)-Math.sin(a))*3,Math.cos(a)*2.7,stucco,[.13,.59,.51],12);
  }
  k.box(x,y+4.31,z,.23,1.44,.23,gilt);
}

// Terraced plans are in metres. Each property has its own footprint, height,
// frontage and roof. Keep the orchard terrace free on the approach side.
const plans=[
  [[-3,-2,6,6,4,1],[3.2,-2,6,6,2,0],[1.6,3.6,5.6,5,3,3]],
  [[1,-2.6,7.4,6,5,0],[-3.1,3.4,5.1,5.7,2,2],[3.1,3.5,6.2,5.8,3,1]],
  [[-2.5,-2.2,6,6,3,3],[3.4,-2.4,5.6,6,4,2],[.6,3.4,7.1,5,2,1]],
  [[-1.5,-2.6,8,5.8,3,2],[-3.1,3.2,5.5,5.5,2,3],[3,3.6,5.9,6,4,0]],
  [[2.5,-2,6,6,6,1],[-3.6,-2.1,5.8,6,3,2],[2.6,3.9,5.6,5.5,2,0]],
  [[-2.7,-2,5.5,6,2,0],[3.5,-1.7,6.2,6.5,3,3],[-2.45,3.95,5.5,5.4,4,1]]
];
function island(k,id,far){
  shelf(k,9,id,far);
  const plan=plans[id];
  plan.forEach(([x,z,w,d,n,s],i)=>k.at(transform(x,0,z),()=>residence(k,w,d,n,s+id*4,far,i===2?2:i===0?1:0,(id===3||id===1)&&i===1)));
  if(id===0 || id===4) tree(k,-4.1,0,3.6,id===0?18:15,id===4,far);
  else if(id===5) tree(k,4.8,0,4.3,17,false,far);
  else if(id===2) tree(k,-5.9,0,3.86,16,true,far);
  if(id===1) mast(k,1,18.7,-2.6);
  if(id===2) dome(k,3.4,15.1,-2.4);
  for(let i=0;i<(id===3?7:4);i++){
    const h=id===3?6+(i*7)%9:5.5;
    k.at(transform(0,0,0,(i-1)*.43-.28),()=>card(k,0,-h+.65,8.82,4.85,h,vine));
  }
  if(!far){
    // Linen between the upper levels of two houses.
    const a=plan[0],b=plan[1],y=Math.min(a[4],b[4])*3.62-.72;
    for(const end of [a,b]) k.box(end[0],y,end[1]+end[3]/2+.69,.09,.08,1.4,iron);
    for(let i=0;i<7;i++){
      const x=a[0]+(b[0]-a[0])*i/7,z=a[1]+a[3]/2+1.3+(b[1]-a[1]+(b[3]-a[3])/2)*i/7;
      const X=x+(b[0]-a[0])/7,Z=z+(b[1]-a[1]+(b[3]-a[3])/2)/7,Y=y-.69*Math.sin(i*.449),H=y-.69*Math.sin((i+1)*.449);
      k.quad([x,Y,z],[X,H,Z],[X,H+.052,Z],[x,Y+.052,z],iron);
      if(i%3!==0) k.quad([x,Y-1.21,z+.32],[X-.1,H-1.16,Z+.41],[X-.1,H,Z],[x,Y,z],stucco,[[1,.55,.45],[1,1,1],[.44,.7,1]][i%3]);
    }
  }
}
function link(k,length,red){
  const rise=x=>Math.sin(Math.PI*x/length)*(red?3.8:1.55);
  const soffit=x=>red?rise(x)-.7:rise(x)-1.22-6*(1-Math.sqrt(Math.max(0,1-((x%(length/3))/(length/6)-1)**2)));
  for(let i=0;i<24;i++){
    const x=i*length/24,X=x+length/24,a=rise(x),b=rise(X),t=red?[3,2]:stone;
    k.quad([x,a,1.24],[X,b,1.24],[X,b,-1.24],[x,a,-1.24],stone);
    k.quad([x,soffit(x),-1.24],[X,soffit(X),-1.24],[X,soffit(X),1.24],[x,soffit(x),1.24],t,shade);
    for(const s of [-1,1]){
      const z=1.24*s;
      if(red && i%3===0){
        k.box(x,a+.52,z,.18,1.56,.18,[3,2]);
        k.box(x,a+1.32,z,.24,.12,.24,gilt);
        if(i%6===3){
          k.box(x,a-1,z,.06,.9,.06,iron);
          k.box(x,a-1.57,z,.4,.52,.4,[7,4],[1,.39,.08]);
        }
      }
      k.quad([x,soffit(x),z],[X,soffit(X),z],[X,b,z],[x,a,z],t);
      k.quad([x,a,z],[X,b,z],[X,b+1,z],[x,a+1,z],rail);
      k.quad([x,a+1,z],[X,b+1,z],[X,b+1.17,z],[x,a+1.17,z],t);
    }
  }
  if(!red) for(const x of [length/3,2*length/3]){
    ring(k,x,rise(x)-1,0,1.65,5.9,1.37,stone);
    ring(k,x,rise(x)-6.9,0,1.54,6.1,.08,stone,shade);
  }
}
export function neighbourhood(id,detail,far,linked){
  const k=new Masonry();
  island(k,id,far);
  if(linked){
    const l=id%2?29:43;
    k.at(transform(7.35,-.09,0),()=>link(k,l,id%2));
    k.at(transform(l+14.7,0,0,Math.PI),()=>island(k,(id+3)%6,far || detail<1));
  }
  return k.geometry();
}
export { card, ring, transform, roof };
