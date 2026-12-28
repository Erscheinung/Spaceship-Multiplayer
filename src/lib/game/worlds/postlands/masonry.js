import * as THREE from 'three';
import { KitBuilder } from '../kit.js';

// The full course contains over 20,000 quads. Keep the kit's box, transform
// and atlas conventions, but write four indexed corners directly into typed
// buffers. Scratch vectors are shared only during synchronous construction.
const corners=Array.from({length:4},()=>new THREE.Vector3());
const normal=new THREE.Vector3(),edge=new THREE.Vector3();
export class Masonry extends KitBuilder {
  constructor(){
    super({inset:.026});
    this.vertices=0;
    this.p=new Float32Array(3*8192);
    this.n=new Float32Array(3*8192);
    this.c=new Float32Array(3*8192);
    this.u=new Float32Array(2*8192);
  }
  box(x,y,z,w,h,d,t,c){
    const a=x-w/2,b=x+w/2,l=y-h/2,u=y+h/2,f=z+d/2,r=z-d/2;
    const A=[a,l,f],B=[b,l,f],C=[b,u,f],D=[a,u,f];
    const E=[a,l,r],F=[b,l,r],G=[b,u,r],H=[a,u,r];
    this.quad(A,B,C,D,t,c);this.quad(F,E,H,G,t,c);
    this.quad(B,F,G,C,t,c);this.quad(E,A,D,H,t,c);
    this.quad(D,C,G,H,t,c);this.quad(E,F,B,A,t,c);
    return this;
  }
  // Copy the shared quads of a town into a bridge pair. Both bridge heads
  // have the same scale and the second faces back toward the first.
  append(source,offset=0){
    const n=source.vertices, start=this.vertices;
    while((start+n)*3>this.p.length) this.grow();
    this.u.set(source.u.subarray(0,n*2),start*2);
    for(const key of ['p','n','c']) this[key].set(source[key].subarray(0,n*3),start*3);
    this.vertices+=n;
    if(offset) for(let j=start*3;j<this.vertices*3;j+=3){
      this.p[j]=offset-this.p[j]; this.p[j+2]*=-1;
      this.n[j]*=-1; this.n[j+2]*=-1;
    }
  }
  grow(){
    for(const name of ['p','n','c','u']){
      const data=new Float32Array(this[name].length*2);
      data.set(this[name]);this[name]=data;
    }
  }
  quad(a,b,c,d,tile,color,opts){
    const start=this.vertices;
    if(start*3===this.p.length) this.grow();
    const rep=opts?.rep, i=this.inset;
    const width=(tile[2]??1)-2*i,height=(tile[3]??1)-2*i;
    for(let j=0;j<4;j++){
      const src=j===0?a:j===1?b:j===2?c:d, v=corners[j];
      if(src.isVector3) v.copy(src); else v.fromArray(src);
      if(this.matrix) v.applyMatrix4(this.matrix);
      const k=start+j;
      v.toArray(this.p,3*k);
      const s=j===1||j===2, t=j>=2;
      this.u[2*k]=(tile[0]+i+width*(rep?rep[s?2:0]:Number(s)))/8;
      this.u[2*k+1]=1-(tile[1]+i+height*(1-(rep?rep[t?3:1]:Number(t))))/8;
      this.c[3*k]=color?.[0]??1;this.c[3*k+1]=color?.[1]??1;this.c[3*k+2]=color?.[2]??1;
    }
    normal.subVectors(corners[1],corners[0]).cross(edge.subVectors(corners[3],corners[0]));
    if(normal.lengthSq()<1e-10) normal.subVectors(corners[2],corners[0]).cross(edge.subVectors(corners[3],corners[0]));
    normal.normalize();
    for(let j=0;j<4;j++) normal.toArray(this.n,3*(start+j));
    this.vertices+=4;
    return this;
  }
  geometry(){
    const g=new THREE.BufferGeometry(), ix=new Uint16Array(this.vertices/4*6);
    for(let i=0,j=0;i<this.vertices;i+=4){
      ix[j++]=i;ix[j++]=i+1;ix[j++]=i+2;ix[j++]=i;ix[j++]=i+2;ix[j++]=i+3;
    }
    g.setIndex(new THREE.BufferAttribute(ix,1));
    for(const [attr,key,size] of [['position','p',3],['normal','n',3],['color','c',3],['uv','u',2]]){
      g.setAttribute(attr,new THREE.BufferAttribute(this[key].slice(0,size*this.vertices),size));
    }
    return g;
  }
}
