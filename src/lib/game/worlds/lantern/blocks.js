import * as THREE from 'three';
import { courseFrame } from '../../course.js';
import { KitBuilder } from '../kit.js';

export const white = [1,1,1];
export const tiles = Array.from({length:36},(_,i)=>[i%6,Math.floor(i/6)]);
export const period = 1800, span = 24, slots = 15;
const slip = courseFrame(period).z;
const path = Array.from({length:period+1},(_,i)=>courseFrame(i));

// Indexed quads use the kit's tile convention. Keep the unbent local positions
// and interpolate the cached course frame at each vertex on a slot change.
const capacity=20480;
const levelData=new Float32Array(capacity);
const positionData=new Float32Array(capacity*3),normalData=new Float32Array(capacity*3);
const colorData=new Float32Array(capacity*3),uvData=new Float32Array(capacity*2);
const indexData=new Uint16Array(capacity*1.5);
for(let i=0;i<capacity;i+=4)indexData.set([i,i+1,i+2,i,i+2,i+3],i*1.5);

export class Block extends KitBuilder {
  constructor() {
    super({grid:6,inset:.024});
    // One scratch arena, reused for each block. Geometry takes only the live prefix.
    this.count=0;
    this.p=positionData;this.n=normalData;this.c=colorData;this.u=uvData;
  }
  face(a,b,c,d,id,tint=white,u=0,v=0,U=1,V=1) {
    const base=this.count, tile=tiles[id], k=.952;
    const dx=b[0]-a[0], dy=b[1]-a[1], dz=b[2]-a[2];
    const sx=d[0]-a[0], sy=d[1]-a[1], sz=d[2]-a[2];
    const x=dy*sz-dz*sy, y=dz*sx-dx*sz, z=dx*sy-dy*sx, f=1/(Math.hypot(x,y,z)||1);
    if(base>=capacity)throw new Error('Lantern block exceeds staging buffer');
    for (let j=0;j<4;j++) {
      const p=j===0?a:j===1?b:j===2?c:d;
      const i=(base+j)*3;
      levelData[base+j]=this.vertical?Math.max(0,p[1]+3.66):0;
      this.p[i]=p[0];this.p[i+1]=p[1];this.p[i+2]=p[2];
      this.n[i]=x*f;this.n[i+1]=y*f;this.n[i+2]=z*f;
      this.c[i]=tint[0];this.c[i+1]=tint[1];this.c[i+2]=tint[2];
    }
    const l=(tile[0]+.024+u*k)/6,r=(tile[0]+.024+U*k)/6;
    const bottom=1-(tile[1]+.976-v*k)/6,top=1-(tile[1]+.976-V*k)/6;
    this.u.set([l,bottom,r,bottom,r,top,l,top],base*2);
    this.count+=4;
  }
  geometry() {
    const g=new THREE.BufferGeometry();
    for(const [key,storage,size] of [['position',this.p,3],['normal',this.n,3],['color',this.c,3],['uv',this.u,2]])
      g.setAttribute(key,new THREE.BufferAttribute(storage.slice(0,this.count*size),size));
    g.setIndex(new THREE.BufferAttribute(indexData.slice(0,this.count*1.5),1));
    return g;
  }
  // Signs, fruit and foliage are painted front-on. A second angled face
  // preserves volume on approach without camera-facing sprites.
  panel(x,y,z,w,h,tile,col=white,angle=0) {
    const a=Math.cos(angle)*w/2, b=Math.sin(angle)*w/2;
    this.face([x-a,y,z-b],[x+a,y,z+b],[x+a,y+h,z+b],[x-a,y+h,z-b],tile,col);
  }
  slab(x,y,z,w,h,d,t,col=white,top=t,ends=t,bottom=true) {
    const a=x-w/2,b=x+w/2,l=z-d/2,r=z+d/2,j=y+h;
    this.face([a,y,r],[b,y,r],[b,j,r],[a,j,r],ends,col);
    this.face([b,y,l],[a,y,l],[a,j,l],[b,j,l],ends,col);
    this.face([b,y,r],[b,y,l],[b,j,l],[b,j,r],t,col);
    this.face([a,y,l],[a,y,r],[a,j,r],[a,j,l],t,col);
    if(top>=0)this.face([a,j,r],[b,j,r],[b,j,l],[a,j,l],top,col);
    if(bottom)this.face([a,y,l],[b,y,l],[b,y,r],[a,y,r],t,col);
  }
  hip(x,y,z,w,h,d,tw,td,t,col=white) {
    const corner=(i,k)=>[x+[1,-1,-1,1][i]*(k?tw:w)/2,y+k*h,z+[-1,-1,1,1][i]*(k?td:d)/2];
    for(let i=0;i<4;i++)this.face(corner(i,0),corner((i+1)%4,0),corner((i+1)%4,1),corner(i,1),t,col);
  }
  ring(x,y,z,r,h,R,n,t,col=white,rot=0) {
    const p=(i,k)=>[x+Math.sin(i*2*Math.PI/n+rot)*(k?R:r),y+k*h,z+Math.cos(i*2*Math.PI/n+rot)*(k?R:r)];
    for(let i=0;i<n;i++)this.face(p(i,0),p(i+1,0),p(i+1,1),p(i,1),t,col);
  }
  beam(a,b,r,t,col=white) {
    const u=new THREE.Vector3(...a),v=new THREE.Vector3(...b),axis=v.clone().sub(u).normalize();
    const across=new THREE.Vector3(0,0,1);
    if(Math.abs(axis.z)>.9)across.set(0,1,0);
    across.cross(axis).normalize().multiplyScalar(r);
    const up=axis.clone().cross(across), p=(o,i)=>o.clone().addScaledVector(across,i&1?1:-1).addScaledVector(up,i&2?1:-1).toArray();
    for(const [i,j] of [[0,1],[1,3],[3,2],[2,0]])this.face(p(u,i),p(u,j),p(v,j),p(v,i),t,col);
  }
}

// This course is translationally periodic. Cache full frames once, including
// bank, instead of sampling and constructing vectors while the pilot flies.
function bend(slot,distance,pos,norm,start,end) {
  const {p,n,level}=slot;
  for(let i=start;i<end;i+=3) {
    const s=distance-p[i+2], cycle=Math.floor(s/period), u=s-period*cycle;
    const j=Math.floor(u), a=path[j], b=path[j+1], t=u-j, k=1-t, x=p[i];
    const lift=level[i/3],y=p[i+1]-lift;
    const l=a.right,r=b.right,f=a.up,g=b.up;
    const rx=l.x*k+r.x*t,ry=l.y*k+r.y*t,rz=l.z*k+r.z*t;
    const ux=f.x*k+g.x*t,uy=f.y*k+g.y*t,uz=f.z*k+g.z*t;
    pos[i]=a.x*k+b.x*t+x*rx+y*ux;
    pos[i+1]=a.y*k+b.y*t+x*ry+y*uy+lift;
    pos[i+2]=a.z*k+b.z*t+cycle*slip+x*rz+y*uz;
    norm[i]=n[i]*rx+n[i+1]*ux-n[i+2]*a.forward.x;
    norm[i+1]=n[i]*ry+n[i+1]*uy-n[i+2]*a.forward.y;
    norm[i+2]=n[i]*rz+n[i+1]*uz-n[i+2]*a.forward.z;
  }
}
function publish(slot,distance) {
  const mesh=slot.mesh,{position,normal}=mesh.geometry.attributes;
  position.needsUpdate=normal.needsUpdate=true;
  const cycle=Math.floor(distance/period), a=path[distance-cycle*period];
  mesh.geometry.boundingSphere.center.set(a.x,a.y+12,a.z+cycle*slip);
}
export function districts(scene,material,build) {
  const blocks=Array.from({length:slots},(_,i)=>{
    const b=new Block(); build(b,i);
    const mesh=b.mesh(material), geo=mesh.geometry;
    // Approximate the local bounce of shop lights and the cool glass arcade.
    // Bake in undeformed coordinates, so it travels exactly with the buildings.
    const light=new Float32Array(b.count*2);
    for(let j=0;j<b.count;j++) {
      const X=b.p[j*3], x=Math.abs(X),y=b.p[j*3+1],z=b.p[j*3+2];
      const arcade=(i>=8&&i<13?X:-X)>0;
      const amber=1/(1+.14*(x-16)**2+.17*(y-.6)**2);
      const blue=1/(1+.36*(x-19)**2+.35*(y-4)**2+.17*(Math.abs(z)-6)**2);
      light[j*2]=amber*(.68+.32*Math.cos(z*.92));
      light[j*2+1]=arcade?blue:0;
    }
    geo.setAttribute('bounce',new THREE.BufferAttribute(light,2));
    geo.boundingSphere=new THREE.Sphere(new THREE.Vector3(),85);
    geo.attributes.position.setUsage(THREE.DynamicDrawUsage);
    geo.attributes.normal.setUsage(THREE.DynamicDrawUsage);
    scene.add(mesh);
    return {mesh,level:levelData.slice(0,b.count),p:geo.attributes.position.array.slice(),n:geo.attributes.normal.array.slice(),section:NaN};
  });
  // Most of a slot is out of view by the time it is recycled. Prepare the
  // next bend in a single scratch pair while the old geometry is still live.
  // A jump or a reverse scrub can always fall back to a synchronous fill.
  const nextPos=new Float32Array(capacity*3),nextNorm=new Float32Array(capacity*3);
  let last=NaN, target=NaN, written=0;
  return {
    update(d) {
      const first=Math.floor((d+12)/span)-2;
      if(first!==last) {
        last=first;
        for(let s=first;s<first+slots;s++) {
          const slot=blocks[(s%slots+slots)%slots];
          slot.mesh.castShadow=s-first<=6;
          if(slot.section===s)continue;
          const {position,normal}=slot.mesh.geometry.attributes;
          const pos=position.array,norm=normal.array;
          const done=target===s?written:0;
          for(let j=0;j<done;j++){pos[j]=nextPos[j];norm[j]=nextNorm[j];}
          if(done<pos.length)bend(slot,s*span,pos,norm,done,pos.length);
          publish(slot,s*span);
          slot.section=s;
        }
        target=first+slots;
        written=0;
      }
      const next=blocks[(target%slots+slots)%slots];
      if(written<next.p.length) {
        const end=Math.min(written+3*512,next.p.length);
        bend(next,target*span,nextPos,nextNorm,written,end);
        written=end;
      }
    },
    dispose(){for(const {mesh} of blocks){mesh.removeFromParent();mesh.geometry.dispose();}}
  };
}

const right=new THREE.Vector3(), up=new THREE.Vector3(), back=new THREE.Vector3(), basis=new THREE.Matrix4();
export function pose(mesh,d,x,y) {
  const cycle=Math.floor(d/period), u=d-cycle*period, j=Math.floor(u);
  const a=path[j],b=path[j+1],t=u-j;
  right.lerpVectors(a.right,b.right,t).normalize();
  up.lerpVectors(a.up,b.up,t).normalize();
  back.crossVectors(right,up).normalize();
  mesh.position.lerpVectors(a,b,t).addScaledVector(right,x).addScaledVector(up,y);
  mesh.position.z+=cycle*slip;
  mesh.quaternion.setFromRotationMatrix(basis.makeBasis(right,up,back));
}
