import * as THREE from 'three';
import { Masonry } from './masonry.js';
import { card, ring, transform, roof, pilaster, keel } from './islands.js';

const stone=[3,1],plaster=[2,1],walnut=[2,2],iron=[7,6],gold=[6,6],red=[3,2],
  glow=[7,4],flowers=[6,2,2,2],canvas=[7,5],wisteria=[4,2,2,2],rail=[6,5],cream=[1,1,1],
  vermilion=[.92,.082,.038],amber=[1,.49,.094],cool=[.61,.64,.8];

// Work from the deck up. Recess the four walls so the trim and projecting
// balconies, including the approach-side shop window, fit inside the hit box.
function sides(k,w,d,draw){
  for(let i=0;i<4;i++){
    const depth=i%2?w:d;
    k.at(transform(0,0,0,i*Math.PI/2),()=>k.at(transform(0,0,depth/2),()=>draw(i,i%2?d:w)));
  }
}
function ledge(k,w,d,y){
  k.box(0,y,0,w+.43,.24,d+.43,stone);
  k.box(0,y-.17,0,w+.22,.12,d+.22,walnut);
}
function lamp(k,x,y,z){
  k.box(x,y+.48,z/2,.09,.11,z+.08,iron);
  k.box(x,y+.36,z,.09,.27,.09,iron);
  k.box(x,y,z,.4,.57,.37,glow,amber);
  k.box(x,y+.29,z,.51,.1,.46,walnut);
  k.box(x,y-.29,z,.42,.1,.4,walnut);
}
function pier(k,w,d){
  const r=w*.51;
  k.box(0,-.32,0,w+.16,.65,d+.2,stone);
  k.box(0,-.72,0,w-.09,.21,d-.07,walnut);
  // Each landmark hangs on its own rock, like the neighbourhoods around it.
  ring(k,0,-.8,0,r*1.02,1.5,r*1.08,stone,cream,8,d/w);
  keel(k,0,0,-2.1,r*1.12,19,w*.16,false);
  keel(k,-w*.3,d*.22,-1.9,r*.52,10.5,-.7,true);
  keel(k,w*.32,-d*.2,-1.9,r*.48,8,.6,true);
  card(k,-w*.12,-3.6,d*.5+.16,w*.62,4.1,wisteria);
}
function house(k,cherry){
  const w=6.4,d=7.4,n=cherry?4:3,step=cherry?4.79:4.94;
  pier(k,7,8);
  sides(k,w,d,(face,span)=>{
    const shop=face===0 || face===(cherry?3:1);
    for(let i=0;i<n;i++){
      const y=i*step, fronts=cherry?[[0,1],[1,0],[3,0],[0,0]]:[[1,1],[0,0],[2,0]];
      const t=fronts[i];
      if(i===0){
        const split=shop?.56:.43;
        card(k,span*(split-1)*.5,y,0,span*split,step,[shop?0:1,1]);
        card(k,span*split*.5,y,0,span*(1-split),step,[shop?1:0,1]);
      }else if((i+face)%3===0){
        card(k,0,y,0,span,step,[1,0]);
      }else{
        for(const s of [-1,1])card(k,s*span*.25,y,0,span*.5,step,s===1 && i===2 && cherry?[2,0]:t);
      }
      // Slender pale stone quoins and projecting ironwork break the silhouette.
      for(const s of [-1,1]) pilaster(k,s*(span/2-.12),y,.027,.24,step);
      if(i>0 && (i+face)%2===1){
        const x=face%2?-.18*span:0, width=face%2?span*.58:span*.94;
        k.box(x,y+.17,.23,width,.22,.55,stone);
        card(k,x,y+.25,.49,width,1.28,rail);
        k.box(x,y+1.51,.47,width,.068,.1,iron);
        card(k,x+width*.22,y+.39,.53,width*.48,1.48,flowers);
        for(const side of [-1,1]) k.box(x+side*width*.48,y+.88,.47,.078,1.28,.08,iron);
      }
    }
    if(face===1 && !cherry){
      for(const s of [-1,1]){
        const x=s*span*.25;
        k.box(x,step+1.05,.26,2.34,.4,.48,walnut);
        card(k,x,step+.61,.52,2.4,1.65,flowers);
      }
      card(k,-span*.39,step*2-4.06,.55,1.63,4.52,wisteria);
    }
    if(shop){
      const signX=-span*.22;
      k.box(signX,1.96,.09,2.12,2.12,.17,walnut);
      card(k,signX,.95,.19,2.03,2.03,cherry?(face===0?[2,3]:[0,3]):[3,3]);
      lamp(k,span*.078,3.57,.36);
      if(!cherry){
        k.box(span*.34,.9,.23,.83,1.8,.53,plaster,vermilion);
        k.box(span*.34,1.8,.23,.95,.18,.56,red);
        k.box(span*.34,1.43,.51,.63,.14,.05,iron);
        k.box(span*.34,.51,.51,.56,.55,.05,gold);
      }
      k.quad([.13*span,3.2,.53],[.46*span,3.2,.53],[.46*span,4.43,.02],[.13*span,4.43,.02],[7,5]);
    }
    card(k,span*.29,step*2-2.64,.54,2.27,3.45,wisteria);
    if(cherry || face===1) card(k,-span*.29,step*n-4.16,.52,2.75,4.74,wisteria);
  });
  for(let i=0;i<=n;i++) ledge(k,w,d,i*step);
  if(cherry){
    k.box(0,19.25,0,w+.1,.18,d+.1,stone);
    sides(k,w,d,(_,span)=>{
      card(k,0,19.32,.02,span,.89,rail);
      card(k,-span*.17,18.99,.14,span*.57,1.27,flowers);
    });
    // Only the soft flowering crown extends above the garden parapet.
    for(let i=0;i<3;i++) k.at(transform(-.21,19.24,.13,i*Math.PI/3+.18),()=>{
      k.quad([-5.45,0,0],[5.45,0,0],[5.45,5.66,0],[-5.45,5.66,0],[4,0,2,2],cream,{rep:[0,.26,1,1]});
    });
  } else roof(k,6.28,7.24,14.91,1.26,false,false);
}
function carillon(k){
  ring(k,0,.02,0,.01,.02,5.36,[1,2],cream,20);
  ring(k,0,0,0,5.36,.59,5.36,stone,cream,20);
  ring(k,0,-.59,0,5.36,2.44,3.24,stone,cool,20);
  sides(k,5.47,6.48,(_,span)=>{
    card(k,0,0,0,span,4.73,[0,1]);
    card(k,0,4.73,0,span,2.74,[1,0]);
    card(k,0,7.47,0,span,4.51,[0,1],cool);
    for(const side of [-1,1]){
      k.box(side*(span*.5-.35),9.72,.18,.65,4.56,.46,stone);
      lamp(k,side*(span*.5-.47),4.05,.37);
    }
    k.box(0,10.76,.22,.13,1.78,.18,iron);
    ring(k,0,10.64,.25,.45,1.51,1.19,gold,cream,12,.2);
    k.box(0,9.14,.26,2.52,.21,.41,gold);
    k.box(0,8.84,.26,.37,.48,.28,glow,amber);
    card(k,0,7.52,.49,span,1.04,rail);
    card(k,-span*.31,5.67,.48,1.82,2.34,wisteria);
  });
  for(const h of [.16,4.72,7.46,11.92]) ledge(k,5.47,6.48,h);
  roof(k,5.33,6.3,12.03,1.18,true,false);
}
function mill(k){
  pier(k,5,6);
  sides(k,4.62,5.55,(i,span)=>{
    card(k,0,0,0,span,4.05,[0,1]);
    card(k,0,4.05,0,span,5.63,i%2?[2,0]:[2,1]);
    if(i%2) card(k,0,3.89,.31,3.42,1.51,flowers);
  });
  for(const h of [.16,4,9.62]) ledge(k,4.62,5.55,h);
  roof(k,4.33,5.31,9.71,1.46,true,false);
  // Striped canvas on a wooden lattice, so the sails stand off the wall.
  for(let j=0;j<4;j++){
    const m=new THREE.Matrix4().makeRotationZ(.49+j*Math.PI/2).setPosition(0,7.05,3.14);
    k.at(m,()=>{
      k.box(0,1.42,0,.15,2.9,.12,walnut);
      k.quad([.05,.5,.03],[1.02,.5,.03],[1.12,2.72,.03],[.05,2.72,.03],canvas);
      k.box(1.07,1.61,.03,.09,2.3,.08,walnut);
      for(const y of [.5,1.24,1.98,2.74]) k.box(.55,y,.06,1.1,.08,.07,walnut);
    });
  }
  k.box(0,7.05,3.17,.62,.62,.36,gold);k.box(0,7.05,3.37,.3,.3,.12,red);
}
function crossing(k,redBridge){
  const z=redBridge?1.49:.79,n=24;
  const rise=u=>redBridge?.94*Math.sin(u*Math.PI):0;
  const low=u=>redBridge?-1.67+rise(u)*.43:-1.19;
  const deck=u=>redBridge?-.07+.61*rise(u):1.19;
  for(let i=0;i<n;i++){
    const u=i/n,v=(i+1)/n,x=30*u-15,X=30*v-15,a=deck(u),b=deck(v);
    const t=redBridge?plaster:stone,c=redBridge?vermilion:cream;
    k.quad([x,a,z],[X,b,z],[X,b,-z],[x,a,-z],redBridge?walnut:stone);
    k.quad([x,low(u),-z],[X,low(v),-z],[X,low(v),z],[x,low(u),z],redBridge?walnut:stone,cool);
    for(const s of [-1,1]){
      const Z=z*s;
      function band(y,Y,h,tile,color,dz=0){
        k.quad([x,y,Z+s*dz],[X,Y,Z+s*dz],[X,Y+h,Z+s*dz],[x,y+h,Z+s*dz],tile,color);
      }
      k.quad([x,low(u),Z],[X,low(v),Z],[X,b,Z],[x,a,Z],t,c);
      band(low(u),low(v),.17,redBridge?gold:plaster,cream,.025);
      if(redBridge){
        band(a-.35,b-.35,.18,walnut,cream,.027);
        band(a+.41,b+.41,.12,plaster,vermilion);
        band(a+.93,b+.93,.2,plaster,vermilion);
        k.box(x,a+.52,Z,.14,1.26,.15,plaster,vermilion);
        if(i%3===0){
          k.box(x,a+1.12,Z,.22,.17,.23,gold);
          k.box(x,a-.71,Z,.27,.31,.17,glow,amber);
        }
      }else{
        band(.79,.79,.26,plaster,cream,.036);
        if(i%4===1) card(k,x,.34,Z+s*.13,1.82,1.16,flowers);
        if(i%6===2) card(k,x,-1.84,Z+s*.15,1.68,2.65,wisteria);
      }
    }
  }
  for(const s of [-1,1]){
    const x=s*14.56;
    k.box(x,-.25,0,1.32,3.38,2*z+.11,redBridge?red:stone);
    k.box(x,redBridge?1.44:1.23,0,1.68,.24,2*z+.29,gold);
    k.box(x,-1.67,0,1.63,.46,2*z+.29,stone);
    for(let i=0;i<2;i++) k.box(x,-3.94-i*4.6,0,1.31,4.6,2*z,stone);
    k.box(x,-6.24,0,1.63,.37,2*z+.29,plaster);
    k.box(x,-10.6,0,2.5,.7,2*z+1,stone);
    keel(k,x,0,-10.8,2.5,14,-s*1.1,false);
    keel(k,x+s*.9,.7,-10.8,1.25,6.5,s*.4,true);
    card(k,x,-6.3,z+.23,1.8,5.36,wisteria);
    lamp(k,x,.15,z+.08);
  }
}
export function landmark(piece,material){
  const k=new Masonry(),group=new THREE.Group();
  if(piece.kind==='gate') crossing(k,piece.type==='redbridge');
  else k.at(transform(0,-4,0),()=>{
    if(piece.type==='belltower') carillon(k);
    else if(piece.type==='windmill') mill(k);
    else house(k,piece.type==='cherryhouse');
  });
  const mesh=k.mesh(material,{shadow:false});
  mesh.receiveShadow=true;
  group.add(mesh);
  return group;
}
