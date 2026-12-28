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
// Staggered, chamfered stone keels. Stepped faces retain the scale of
// the ashlar, even on the long roots below a ridge.
export function keel(k,x,z,y,r,length,lean,far){
  const n=far?5:7;
  const slice=(j,t,w)=>{
    const a=j*2*Math.PI/n+.31;
    return [x+lean*t+Math.sin(a)*r*w,y-length*t,z+Math.cos(a)*r*w*.89];
  };
  const stops=far?[[0,1],[.57,.69],[1,.025]]:[[0,1],[.17,.93],[.25,.71],[.6,.62],[.65,.45],[.84,.34],[1,.025]];
  for(let i=1;i<stops.length;i++){
    const a=stops[i-1],b=stops[i];
    for(let j=0;j<n;j++){
      const c=i===2||i===4?shade:j%3===1?[.69,.63,.69]:[.86,.81,.86];
      k.quad(slice(j,...b),slice(j+1,...b),slice(j+1,...a),slice(j,...a),stone,c);
    }
  }
}
function gallery(k,w,small){
  const count=small?5:9;
  const point=(i,z,top)=>{
    const u=i/count, a=Math.PI*u;
    return [-Math.cos(a)*w/2,top?0:-5.9+Math.sin(a)*4.64,z];
  };
  for(let i=0;i<count;i++){
    const a=point(i,0), b=point(i+1,0);
    k.quad(a,b,point(i+1,0,true),point(i,0,true),stone);
    k.quad(point(i,-1.08),point(i+1,-1.08),b,a,stone,shade);
    if(!small)k.quad([a[0],a[1],.04],[b[0],b[1],.04],[b[0],b[1]+.43,.04],[a[0],a[1]+.43,.04],stucco);
  }
}
function shelf(k,id,far,light){
  const n=10,R=13.35;
  ring(k,0,0,0,.001,.015,R,stone,ivory,n);
  ring(k,0,-.015,0,R,.65,R,stucco,ivory,n);
  ring(k,0,-.665,0,R,.36,12.64,timber,shade,n);
  ring(k,0,-1,0,12.65,2.17,9.6,stone,shade,n);
  ring(k,0,-3.17,0,9.6,4.75,5.42,stone,shade,n);
  keel(k,0,0,-6,6.18,[18,27,22,26,32,19][id],id%2?2.48:-2.7,far);
  if(!far){
    keel(k,-4.6,2.9,-4,2.82,13+id,-1.06,light);
    keel(k,4.4,3.35,-4,2.52,20-id,1.16,light);
  }
  for(let i=0;i<n;i++){
    const angle=(i+.5)*2*Math.PI/n;
    const length=7+((i*7+id*5)%14);
    const detailed=!far && i>=6;
    if(!far || i%2===0)
      keel(k,Math.sin(angle)*8.61,Math.cos(angle)*8.61,-1.1,2.93,length,-Math.sin(angle)*2.9,!detailed||light);
    if(far && i%3) continue;
    k.at(transform(0,-.46,0,angle),()=>k.at(transform(0,0,12.58),()=>{
      if(!far){
        gallery(k,7.72,light);
        keel(k,3.83,-.64,-.47,1.03,5.94+(i*3+id)%7,-.57,true);
        if(!light)k.box(3.83,-4.98,-.57,1.59,.44,1.64,stucco);
      }
      if((i+id)%3!==0 || id===3){
        const h=3.5+(i*5+id)%6+(id===3?4:0);
        card(k,2.85,.55-h,.36,4.46,h,vine,i%2?ivory:[.72,1,.75]);
        if(!far)card(k,2.64,.13,.43,3.64,1.76,box);
      }
    }));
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
export function pilaster(k,x,y,z,w,h){
  const courses=Math.ceil(h/1.18);
  for(let i=0;i<courses;i++){
    const base=y+h*i/courses;
    k.quad([x-w/2,base,z],[x+w/2,base,z],[x+w/2,base+h/courses,z],[x-w/2,base+h/courses,z],
      stone,ivory,{rep:[.17,.02,.17+w*.83,.98]});
  }
}
function residence(k,w,d,n,s,far,feature,garden,reverse=false){
  const y=n*3.62, paint=tint[s%6], cap=s%3===0;
  for(let f=0;f<4;f++){
    const span=f%2?d:w;
    k.at(new THREE.Matrix4().makeRotationY(f*Math.PI/2).multiply(transform(0,0,(f%2?w:d)/2)),()=>{
      const columns=span>6.7&&!far?2:1;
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
      if(n>2 && (s+f)%2) balcony(k,span*.65,y-3.52,true);
      if(f===0 || (s+f)%3===0) balcony(k,span*.86,3.68,!!(s%2));
      if((s+f)%4===1){
        k.quad([-span*.48,2.63,1.49],[span*.48,2.63,1.49],[span*.48,3.48,.01],[-span*.48,3.48,.01],[7,5]);
        card(k,0,2.35,1.48,.96*span,.29,[7,5]);
      }
      if(f===0 && feature===2){
        const sign=s%4;
        k.box(0,1.81,.17,2.75,2.75,.31,timber);
        card(k,0,.47,.34,2.68,2.68,sign===3?[7,7]:[sign,3]);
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
      if(f===0 && n>2) pilaster(k,.46*span,0,.03,.23,y);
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
  } else if(reverse) k.at(transform(0,0,0,Math.PI/2),()=>roof(k,d,w,y,1.56,cap,far));
  else roof(k,w,d,y,cap?1.9:1.25,cap,far);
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

// From the quay to the skyline: two shop plots, a side stair, the
// shoulders of the hill and three ridge plots. Each row records the
// storeys of one skyline. Zero denotes an open belvedere.
const profiles=[
  [2,3,2,4,3,5,2,3,2], // orchard rising to the left
  [3,2,3,2,4,3,5,2,3], // radio station
  [2,2,3,3,2,2,3,4,3], // copper observatory
  [2,3,2,3,5,2,3,4,2], // hanging gardens
  [3,2,4,2,3,6,2,2,3], // campanile
  [2,2,2,4,2,3,4,2,4]  // twin market towers
];
const plots=[
  [-4.9,8.1,5.2,4.82,0], [2.5,8.45,6.94,5.42,1],
  [-8.8,1.94,4.81,5.54,1], [-2.86,1.65,5.61,6.36,3],
  [3.65,1.69,6.18,6.37,4], [-5.62,-5.47,5.85,6.24,5],
  [.63,-6.29,5.81,7.28,6], [6.78,-5.12,5.39,5.16,4],
  [9.32,2.71,4.16,5.49,2]
];
function clothes(k,x,y,z,X,Y,Z){
  const at=(i,h=0,d=0)=>{
    const t=i/10;
    return [x+(X-x)*t,y+(Y-y)*t-4*t*(1-t)*1.26-h,z+(Z-z)*t+d];
  };
  for(let i=0;i<10;i++){
    k.quad(at(i),at(i+1),at(i+1,-.075),at(i,-.075),iron);
    if(i>0&&i<9&&i!==5){
      const h=i%3===0?1.1:1.84;
      k.quad(at(i,h,.52),at(i+.89,h-.11,.39),at(i+.89),at(i),stucco,
        [[.51,.73,1],[1,.53,.61],[1,.91,.66],[1,1,1]][i%4]);
    }
  }
}
function stairs(k){
  for(let j=0;j<14;j++){
    const y=j*.224,z=3.6-j*.43;
    k.quad([-.82,y,z],[.82,y,z],[.82,y+.224,z],[-.82,y+.224,z],stone);
    k.quad([-.82,y+.224,z],[.82,y+.224,z],[.82,y+.224,z-.43],[-.82,y+.224,z-.43],stucco);
  }
  for(const x of [-.82,.82]){
    k.quad([x,0,3.6],[x,0,-2.42],[x,3.13,-2.42],[x,.21,3.6],stone);
    k.quad([x,.2,3.6],[x,3.13,-2.42],[x,4.1,-2.42],[x,1.17,3.6],rail);
  }
}
function island(k,id,far,light){
  shelf(k,id,far,light);
  const heights=profiles[id];
  for(let i=0;i<plots.length;i++){
    const [x,z,w,d,level]=plots[i];
    const h=heights[i], y=level*(id===4?1.43:id===1?1.92:1.67);
    const rich=!far && (i===0||i===1||i===2||(!light && (i===4||i===5)));
    const garden=i===(id===3||id===0||id===5?2:0);
    const style=i===1?[0,2,1,3,0,1][id]:(id*3+i*5)%12;
    k.at(transform(x,0,z),()=>{
      if(y>0){
        k.box(0,y*.5,0,w+.08,y,d+.08,stone,shade);
        if(!far && y>3.5)card(k,0,.11,d*.5+.056,w,Math.min(y,4.44),[0,1]);
      }
      k.at(transform(0,y,0),()=>residence(k,w,d,h,style,!rich,i===1?2:i===2?1:0,garden,(i+id)%2===0));
      if(id===1&&i===6)mast(k,0,y+h*3.62+.55,0);
      if(id===2&&i===7)dome(k,0,y+h*3.62+.56,0);
    });
  }
  if(!far){
    k.at(transform(-1.89,0,8.14).scale(new THREE.Vector3(.75,1,1)),stairs);
    k.box(-7.51,6.86,10.56,.12,.5,.52,iron);
    k.box(5.94,6.8,11.18,.12,.54,.53,iron);
    clothes(k,-7.52,6.98,10.66,5.94,6.8,11.28);
    if(!light) clothes(k,-11.3,6.8,4.61,-8.64,11.42,-5.45);
    for(const s of [-1,1]){
      k.box(s*6.32,1.07,10.61,.16,2.22,.16,iron);
      card(k,s*6.32,.28,10.75,2.61,1.91,box);
    }
  }
  if(id===3||id===4||id===1)tree(k,-9.5,0,-3.19,16.72,id!==4,far);
  if(!far && (id===0 || id===5)){
    const h=heights[2]*3.62+1.67;
    // A lateral bough extends from the terrace tree above the flight lane.
    k.at(transform(-9.05,h+4.2,2.8,.18),()=>{
      k.quad([-9.25,1,0],[0,0,0],[0,7,0],[-9.25,8,0],[4,0,2,2],ivory,{rep:[0,.28,.58,1]});
    });
  }
}
function link(k,length,red){
  const rise=x=>Math.sin(Math.PI*x/length)*(red?6.18:1.55);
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
// A continuous 72 m inhabited quay. Local +Z faces the passing pilot.
function promenade(k,light){
  const heights=[2,4,3,2,3,5,3,2,4,3];
  for(let i=0;i<10;i++){
    const x=i*7.2;
    k.at(transform(x,0,0),()=>{
      k.box(0,-.42,0,7.2,.84,12.8,stone);
      k.at(transform(0,-.59,6.35),()=>gallery(k,7.2,light));
      keel(k,3.6,-.9,-.64,5.38,19+(i%3)*5,-2,light);
      keel(k,3.6,5.47,-.61,1.49,9+i%4,0,true);
      card(k,0,0,6.34,7.2,1.1,rail);
      card(k,2.9,-4.28,6.48,3.82,5.41,vine);
      if(i===2||i===7){
        tree(k,0,0,2.8,22,i===7,false);
        k.at(transform(0,0,-4),()=>residence(k,5.6,4,2,i,true,0,false));
      }else{
        k.at(transform(0,0,i%2?-1.39:-.3),()=>residence(k,6.22,7.53,heights[i],i,light&&i%3!==0,i===3||i===8?2:0,false,i%2));
      }
    });
  }
  // Finish the first arch and return the parapet around both landings.
  keel(k,-3.6,5.47,-.61,1.49,12,0,true);
  keel(k,-2.08,-.62,-.64,4.57,15,1.73,light);
  for(const x of [-3.54,68.34]){
    k.quad([x,0,6.34],[x,0,-6.34],[x,1.1,-6.34],[x,1.1,6.34],rail);
    k.box(x,.6,6.31,.17,1.2,.18,iron);
    k.box(x,1.36,6.31,.31,.44,.31,[7,4],[1,.47,.08]);
  }
  clothes(k,10.17,8.62,3.42,19.45,6.6,3.56);
  clothes(k,45.41,9.33,4.18,54.65,7.36,3.58);
}
export function neighbourhood(id,detail,far,linked,cache){
  function town(variant,distant){
    const key=variant+(distant?6:0);
    if(!cache[key]){
      const shell=new Masonry();
      island(shell,variant,distant,detail<1);
      cache[key]=shell;
    }
    return cache[key];
  }
  const k=new Masonry();
  if(id===6){promenade(k,detail<1);return k.geometry();}
  if(!linked) return town(id,far).geometry();
  k.append(town(id,far));
  if(linked){
    const l=id%2?29:43;
    const landing=id%2?6.53:-.09;
    k.at(transform(12.46,landing,0),()=>link(k,l,id%2));
    if(id%2)for(const x of [12.34,l+12.58]){
      k.box(x,3.21,0,1.47,6.42,2.45,stone);
      k.box(x,6.32,0,2.2,.4,3.35,stucco);
      card(k,x,.15,1.27,1.43,4.9,[0,1]);
      card(k,x,4.79,1.72,2.62,2.3,vine);
    }
    k.append(town((id+3)%6,true),l+24.92);
  }
  return k.geometry();
}
export { card, ring, transform, roof };
